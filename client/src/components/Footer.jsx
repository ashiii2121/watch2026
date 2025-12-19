import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--secondary-bg)', padding: '2rem 0', marginTop: '4rem' }}>
            <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <p>&copy; 2025 Millionaire Watch. All rights reserved.</p>
                <div style={{ marginTop: '1rem' }}>
                    <a href="#" style={{ margin: '0 10px' }}>Privacy Policy</a>
                    <a href="#" style={{ margin: '0 10px' }}>Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
