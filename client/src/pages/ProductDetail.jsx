import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, ArrowLeft, ShoppingCart } from 'lucide-react';
import axios from 'axios';
import { sendWhatsAppEnquiry } from '../config/whatsapp';
import '../styles/ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [selectedColor, setSelectedColor] = useState(null);
    const [currentImage, setCurrentImage] = useState(null);

    useEffect(() => {
        fetchProduct();
        window.scrollTo(0, 0);
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`http://localhost:5000/api/products/${id}`);
            setProduct(response.data);

            // Set initial image and color
            setCurrentImage(response.data.image);
            if (response.data.colorVariants && response.data.colorVariants.length > 0) {
                setSelectedColor(response.data.colorVariants[0].color);
                setCurrentImage(response.data.colorVariants[0].image);
            }

            // Check if product is in wishlist
            const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
            const isInWishlist = wishlist.some(item => item._id === response.data._id);
            setIsWishlisted(isInWishlist);

            // Fetch related products (same category)
            if (response.data.category) {
                const relatedResponse = await axios.get(`http://localhost:5000/api/products/category/${response.data.category}`);
                const filtered = relatedResponse.data.filter(p => p._id !== id).slice(0, 4);
                setRelatedProducts(filtered);
            }

            setLoading(false);
        } catch (err) {
            console.error('Error fetching product:', err);
            setError('Failed to load product details');
            setLoading(false);
        }
    };

    const toggleWishlist = () => {
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

        if (isWishlisted) {
            const updatedWishlist = wishlist.filter(item => item._id !== product._id);
            localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
            setIsWishlisted(false);
        } else {
            wishlist.push(product);
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            setIsWishlisted(true);
        }

        window.dispatchEvent(new Event('wishlistUpdated'));
    };

    const handleColorSelect = (color, image) => {
        setSelectedColor(color);
        setCurrentImage(image);
    };

    const handleWhatsAppEnquiry = () => {
        sendWhatsAppEnquiry(product, selectedColor);
    };

    if (loading) {
        return (
            <div className="product-detail-container">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading product details...</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="product-detail-container">
                <div className="error-message">
                    <h2>Product Not Found</h2>
                    <p>{error || 'The product you are looking for does not exist.'}</p>
                    <button className="btn btn-primary" onClick={() => navigate('/')}>
                        <ArrowLeft size={18} />
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="product-detail-container">
            {/* Breadcrumb */}
            <div className="breadcrumb">
                <button onClick={() => navigate('/')} className="breadcrumb-link">Home</button>
                <span className="breadcrumb-separator">/</span>
                <button onClick={() => navigate(`/category/${product.category}`)} className="breadcrumb-link">
                    {product.category}
                </button>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">{product.name}</span>
            </div>

            {/* Product Details Section */}
            <div className="product-detail-content">
                {/* Product Image */}
                <div className="product-detail-image-container">
                    <img src={currentImage || product.image} alt={product.name} className="product-detail-image" />
                    <button
                        className={`wishlist-btn-detail ${isWishlisted ? 'wishlisted' : ''}`}
                        onClick={toggleWishlist}
                        title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                        <Heart
                            size={24}
                            fill={isWishlisted ? 'var(--accent-gold)' : 'none'}
                            color="var(--accent-gold)"
                        />
                    </button>
                </div>

                {/* Product Info */}
                <div className="product-detail-info">
                    <div className="product-category-badge">{product.category}</div>
                    <h1 className="product-detail-title">{product.name}</h1>
                    <div className="product-detail-price">AED {product.price.toLocaleString()}</div>

                    {/* Color Selector */}
                    {product.colorVariants && product.colorVariants.length > 0 && (
                        <div className="color-selector">
                            <h3>Available Colors:</h3>
                            <div className="color-options">
                                {product.colorVariants.map((variant, index) => (
                                    <button
                                        key={index}
                                        className={`color-option ${selectedColor === variant.color ? 'selected' : ''}`}
                                        onClick={() => handleColorSelect(variant.color, variant.image)}
                                        title={variant.color}
                                    >
                                        <img
                                            src={variant.image}
                                            alt={variant.color}
                                            className="color-option-image"
                                        />
                                        <span className="color-name">{variant.color}</span>
                                        {variant.colorCode && (
                                            <span
                                                className="color-dot"
                                                style={{ backgroundColor: variant.colorCode }}
                                            ></span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {product.description && (
                        <div className="product-description">
                            <h3>Description</h3>
                            <p>{product.description}</p>
                        </div>
                    )}

                    {/* Features */}
                    <div className="product-features">
                        <h3>Features</h3>
                        <ul>
                            <li>✓ Authentic luxury timepiece</li>
                            <li>✓ Premium craftsmanship</li>
                            <li>✓ International warranty</li>
                            <li>✓ Certificate of authenticity</li>
                            <li>✓ Secure payment options</li>
                        </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="product-actions">
                        <button
                            className="btn btn-primary btn-large"
                            onClick={handleWhatsAppEnquiry}
                        >
                            <MessageCircle size={20} />
                            Shop Now on WhatsApp
                        </button>
                        <button
                            className="btn btn-secondary btn-large"
                            onClick={toggleWishlist}
                        >
                            <Heart
                                size={20}
                                fill={isWishlisted ? 'currentColor' : 'none'}
                            />
                            {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                        </button>
                    </div>

                    {/* Additional Info */}
                    <div className="product-additional-info">
                        <div className="info-item">
                            <strong>Category:</strong> {product.category}
                        </div>
                        {product.isTrending && (
                            <div className="info-item trending-badge">
                                🔥 Trending Now
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div className="related-products-section">
                    <h2>Related Products</h2>
                    <div className="related-products-grid">
                        {relatedProducts.map(relatedProduct => (
                            <div
                                key={relatedProduct._id}
                                className="related-product-card"
                                onClick={() => navigate(`/product/${relatedProduct._id}`)}
                            >
                                <img src={relatedProduct.image} alt={relatedProduct.name} />
                                <h4>{relatedProduct.name}</h4>
                                <p className="price">AED {relatedProduct.price.toLocaleString()}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetail;
