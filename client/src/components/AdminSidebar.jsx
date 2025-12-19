import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, PlusCircle, LogOut, Watch } from 'lucide-react';

const AdminSidebar = ({ isOpen = false, onClose = () => { } }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        navigate('/admin/login');
    };

    const isActive = (path) => location.pathname === path;

    const handleLinkClick = () => {
        // Close sidebar on mobile when a link is clicked
        if (window.innerWidth <= 768) {
            onClose();
        }
    };

    return (
        <div className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
            <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Watch size={28} color="var(--accent-gold)" />
                <div>
                    <h2 style={{ color: 'var(--text-light)', margin: 0, fontSize: '1.1rem' }}>MILLIONAIRE ADMIN</h2>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Management</span>
                </div>
            </div>

            <nav style={{ flex: 1 }}>
                <Link
                    to="/admin/dashboard"
                    className={`admin-nav-item ${isActive('/admin/dashboard') ? 'active' : ''}`}
                    onClick={handleLinkClick}
                >
                    <LayoutDashboard size={18} style={{ marginRight: '10px' }} />
                    Overview
                </Link>

                <Link
                    to="/admin/products"
                    className={`admin-nav-item ${isActive('/admin/products') ? 'active' : ''}`}
                    onClick={handleLinkClick}
                >
                    <Package size={18} style={{ marginRight: '10px' }} />
                    Products
                </Link>

                <Link
                    to="/admin/products/add"
                    className={`admin-nav-item ${isActive('/admin/products/add') ? 'active' : ''}`}
                    onClick={handleLinkClick}
                >
                    <PlusCircle size={18} style={{ marginRight: '10px' }} />
                    Add Product
                </Link>
            </nav>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
                <button
                    onClick={handleLogout}
                    className="admin-nav-item"
                    style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', color: '#ff4444' }}
                >
                    <LogOut size={18} style={{ marginRight: '10px' }} />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default AdminSidebar;
