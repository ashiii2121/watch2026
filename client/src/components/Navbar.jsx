import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Github } from 'lucide-react';

const Navbar = () => {
    const [wishlistCount, setWishlistCount] = useState(0);

    useEffect(() => {
        // Update wishlist count on mount and when localStorage changes
        const updateCount = () => {
            const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
            setWishlistCount(wishlist.length);
        };

        updateCount();

        // Listen for storage changes
        window.addEventListener('storage', updateCount);

        // Custom event for same-tab updates
        window.addEventListener('wishlistUpdated', updateCount);

        return () => {
            window.removeEventListener('storage', updateCount);
            window.removeEventListener('wishlistUpdated', updateCount);
        };
    }, []);

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="nav-logo">MILLIONAIRE WATCH</Link>
                <div className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/category/Male" className="nav-link">Men's</Link>
                    <Link to="/category/Female" className="nav-link">Women's</Link>
                    <Link to="/category/all" className="nav-link">Collection</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </div>
                <div className="nav-icons">
                    <a
                        href="https://github.com/ashiii2121/millenium"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'inline-block', marginRight: '15px' }}
                    >
                        <Github className="nav-link" size={24} />
                    </a>
                    <Link to="/wishlist" style={{ position: 'relative', display: 'inline-block' }}>
                        <Heart className="nav-link" size={24} />
                        {wishlistCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--accent-gold)',
                                color: '#000',
                                borderRadius: '50%',
                                width: '20px',
                                height: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.7rem',
                                fontWeight: 'bold'
                            }}>
                                {wishlistCount}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
