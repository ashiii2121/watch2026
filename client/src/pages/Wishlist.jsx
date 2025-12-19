import React, { useState, useEffect } from 'react';
import { Heart, Trash2, MessageCircle } from 'lucide-react';
import { sendWhatsAppEnquiry } from '../config/whatsapp';

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        loadWishlist();
    }, []);

    const loadWishlist = () => {
        const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setWishlist(savedWishlist);
    };

    const removeFromWishlist = (productId) => {
        const updatedWishlist = wishlist.filter(item => item._id !== productId);
        localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
        setWishlist(updatedWishlist);
        window.dispatchEvent(new Event('wishlistUpdated'));
    };

    const clearWishlist = () => {
        if (window.confirm('Are you sure you want to clear your entire wishlist?')) {
            localStorage.setItem('wishlist', JSON.stringify([]));
            setWishlist([]);
            window.dispatchEvent(new Event('wishlistUpdated'));
        }
    };

    // WhatsApp Enquiry
    const handleWhatsAppEnquiry = (product) => {
        sendWhatsAppEnquiry(product);
    };

    return (
        <div style={{ minHeight: '70vh', padding: '4rem 0' }}>
            <div className="container">
                <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                    <h1 className="section-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                        <Heart size={36} color="var(--accent-gold)" fill="var(--accent-gold)" />
                        My Wishlist
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                        {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
                    </p>
                </div>

                {wishlist.length > 0 ? (
                    <>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
                            <button
                                onClick={clearWishlist}
                                className="btn"
                                style={{ background: 'rgba(255, 68, 68, 0.1)', color: '#ff4444' }}
                            >
                                <Trash2 size={18} />
                                Clear All
                            </button>
                        </div>

                        <div className="grid-3">
                            {wishlist.map((product) => (
                                <div key={product._id} className="product-card">
                                    <img src={product.image} alt={product.name} className="product-image" />
                                    <div className="product-info">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <h3 className="product-name">{product.name}</h3>
                                            <button
                                                onClick={() => removeFromWishlist(product._id)}
                                                style={{
                                                    background: 'none',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    padding: '4px',
                                                    color: '#ff4444',
                                                    transition: 'transform 0.2s ease'
                                                }}
                                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                                title="Remove from wishlist"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.5rem 0' }}>
                                            {product.category}
                                        </p>
                                        <p className="product-price">AED {product.price.toLocaleString()}</p>
                                        <button
                                            className="btn btn-primary"
                                            style={{ width: '100%', marginTop: '1rem' }}
                                            onClick={() => handleWhatsAppEnquiry(product)}
                                        >
                                            <MessageCircle size={18} />
                                            Enquiry Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                        <Heart size={80} color="var(--text-muted)" style={{ opacity: 0.3, marginBottom: '2rem' }} />
                        <h2 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Your wishlist is empty</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                            Start adding your favorite luxury watches to your wishlist
                        </p>
                        <a href="/" className="btn btn-primary">
                            Browse Collection
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
