import React, { useState, useEffect } from 'react';
import { Heart, Trash2, MessageCircle, X } from 'lucide-react';
import { sendWhatsAppEnquiry } from '../config/whatsapp';

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [showClearModal, setShowClearModal] = useState(false);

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

    const handleClearWishlist = () => {
        console.log('Clear wishlist confirmed');
        localStorage.setItem('wishlist', JSON.stringify([]));
        setWishlist([]);
        window.dispatchEvent(new Event('wishlistUpdated'));
        setShowClearModal(false);
        console.log('Wishlist cleared successfully');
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
                                type="button"
                                onClick={() => setShowClearModal(true)}
                                className="btn"
                                style={{
                                    background: 'rgba(255, 68, 68, 0.1)',
                                    color: '#ff4444',
                                    cursor: 'pointer',
                                    pointerEvents: 'auto'
                                }}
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
                                            Shop Now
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

                {/* Custom Clear Confirmation Modal */}
                {showClearModal && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        backdropFilter: 'blur(8px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        animation: 'fadeIn 0.2s ease'
                    }}>
                        <div style={{
                            backgroundColor: 'var(--secondary-bg)',
                            borderRadius: '16px',
                            padding: '2.5rem',
                            maxWidth: '500px',
                            width: '90%',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
                            position: 'relative',
                            animation: 'slideUp 0.3s ease'
                        }}>
                            <button
                                onClick={() => setShowClearModal(false)}
                                style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-muted)',
                                    cursor: 'pointer',
                                    padding: '0.5rem',
                                    borderRadius: '8px',
                                    transition: 'all 0.2s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                                    e.currentTarget.style.color = 'var(--text-light)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                    e.currentTarget.style.color = 'var(--text-muted)';
                                }}
                            >
                                <X size={24} />
                            </button>

                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    backgroundColor: 'rgba(255, 68, 68, 0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1.5rem'
                                }}>
                                    <Trash2 size={40} color="#ff4444" />
                                </div>
                                <h2 style={{
                                    fontSize: '1.8rem',
                                    marginBottom: '1rem',
                                    color: 'var(--text-light)'
                                }}>
                                    Clear Wishlist?
                                </h2>
                                <p style={{
                                    color: 'var(--text-muted)',
                                    fontSize: '1rem',
                                    lineHeight: '1.6'
                                }}>
                                    Are you sure you want to remove all {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} from your wishlist? This action cannot be undone.
                                </p>
                            </div>

                            <div style={{
                                display: 'flex',
                                gap: '1rem',
                                justifyContent: 'center'
                            }}>
                                <button
                                    onClick={() => setShowClearModal(false)}
                                    className="btn"
                                    style={{
                                        background: 'var(--tertiary-bg)',
                                        color: 'var(--text-light)',
                                        padding: '12px 32px',
                                        flex: 1,
                                        maxWidth: '200px'
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleClearWishlist}
                                    className="btn"
                                    style={{
                                        background: 'linear-gradient(135deg, #ff4444, #cc0000)',
                                        color: '#fff',
                                        padding: '12px 32px',
                                        flex: 1,
                                        maxWidth: '200px',
                                        boxShadow: '0 4px 15px rgba(255, 68, 68, 0.3)'
                                    }}
                                >
                                    Clear All
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
