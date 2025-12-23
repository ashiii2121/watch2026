import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle } from 'lucide-react';
import { sendWhatsAppEnquiry } from '../config/whatsapp';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const [isWishlisted, setIsWishlisted] = useState(false);

    // Check if product is in wishlist on component mount
    useEffect(() => {
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        const isInWishlist = wishlist.some(item => item._id === product._id);
        setIsWishlisted(isInWishlist);
    }, [product._id]);

    // Toggle wishlist
    const toggleWishlist = (e) => {
        e.stopPropagation(); // Prevent card click event

        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

        if (isWishlisted) {
            // Remove from wishlist
            const updatedWishlist = wishlist.filter(item => item._id !== product._id);
            localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
            setIsWishlisted(false);
        } else {
            // Add to wishlist
            wishlist.push(product);
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            setIsWishlisted(true);
        }

        // Dispatch custom event to update navbar counter
        window.dispatchEvent(new Event('wishlistUpdated'));
    };

    // WhatsApp Enquiry
    const handleWhatsAppEnquiry = (e) => {
        e.stopPropagation(); // Prevent card click event
        sendWhatsAppEnquiry(product);
    };

    // Navigate to product detail page
    const handleCardClick = () => {
        navigate(`/product/${product._id}`);
    };

    return (
        <div className="product-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-info">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 className="product-name">{product.name}</h3>
                    <button
                        onClick={toggleWishlist}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'transform 0.2s ease',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                        <Heart
                            size={22}
                            color="var(--accent-gold)"
                            fill={isWishlisted ? 'var(--accent-gold)' : 'none'}
                            style={{ transition: 'all 0.3s ease' }}
                        />
                    </button>
                </div>
                <p className="product-price">AED {product.price.toLocaleString()}</p>
                <button
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '1rem' }}
                    onClick={handleWhatsAppEnquiry}
                >
                    <MessageCircle size={18} />
                    Shop Now
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
