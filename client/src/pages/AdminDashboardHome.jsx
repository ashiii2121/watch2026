import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Package, TrendingUp, Layers, DollarSign, FileText, ShoppingCart, Users, Truck, Clock, CheckCircle } from 'lucide-react';
import './AdminDashboardHome.css';

const StatCard = ({ icon: Icon, title, value, suffix = '' }) => (
    <div className="admin-card">
        <div className="admin-card-icon"><Icon size={28} /></div>
        <div className="admin-card-content">
            <h3 className="admin-card-title">{title}</h3>
            <p className="admin-card-value">{value}{suffix}</p>
        </div>
    </div>
);

const ReportCard = ({ icon: Icon, title, description, stats }) => (
    <div className="report-card">
        <div className="report-header">
            <div className="report-icon">
                <Icon size={20} />
            </div>
            <div className="report-info">
                <h4>{title}</h4>
                <p>{description}</p>
            </div>
        </div>
        <div className="report-stats">
            {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                    <div className="stat-label">{stat.label}</div>
                    <div className="stat-value">{stat.value}</div>
                </div>
            ))}
        </div>
    </div>
);

const DeliveryItem = ({ product, customer, date, status }) => {
    const statusConfig = {
        pending: { icon: Clock, class: 'pending', label: 'Pending' },
        'in-transit': { icon: Truck, class: 'in-transit', label: 'In Transit' },
        delivered: { icon: CheckCircle, class: 'delivered', label: 'Delivered' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const StatusIcon = config.icon;

    return (
        <div className="delivery-item">
            <div className={`delivery-icon ${config.class}`}>
                <StatusIcon size={24} />
            </div>
            <div className="delivery-details">
                <div className="delivery-product">{product}</div>
                <div className="delivery-customer">{customer}</div>
            </div>
            <div className="delivery-meta">
                <div className="delivery-date">{date}</div>
                <span className={`delivery-status ${config.class}`}>{config.label}</span>
            </div>
        </div>
    );
};

const AdminDashboardHome = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        trendingProducts: 0,
        categories: 0,
        totalValue: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Mock delivery data - replace with real API call
    const deliveries = [
        {
            product: 'Rolex Submariner Date',
            customer: 'John Smith',
            date: 'Dec 2, 2025',
            status: 'in-transit'
        },
        {
            product: 'Patek Philippe Nautilus',
            customer: 'Sarah Johnson',
            date: 'Dec 1, 2025',
            status: 'delivered'
        },
        {
            product: 'Richard Mille RM 011',
            customer: 'Michael Chen',
            date: 'Dec 2, 2025',
            status: 'pending'
        },
        {
            product: 'Audemars Piguet Royal Oak',
            customer: 'Emma Williams',
            date: 'Nov 30, 2025',
            status: 'delivered'
        }
    ];

    useEffect(() => {
        async function fetchStats() {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                const products = res.data;
                const trending = products.filter(p => p.isTrending).length;
                const categories = new Set(products.map(p => p.category)).size;
                const value = products.reduce((acc, curr) => acc + Number(curr.price), 0);

                setStats({
                    totalProducts: products.length,
                    trendingProducts: trending,
                    categories,
                    totalValue: value
                });
            } catch (err) {
                console.error(err);
                setError('Failed to load stats');
            } finally {
                setLoading(false);
            }
        }
        fetchStats();
    }, []);

    if (loading) return <div style={{ padding: '2rem', color: 'var(--text-muted)' }}>Loading dashboard...</div>;
    if (error) return <div style={{ padding: '2rem', color: '#ff4444' }}>Error: {error}</div>;

    // Calculate report stats
    const salesStats = [
        { label: 'This Month', value: 'AED ' + (stats.totalValue * 0.3).toLocaleString(undefined, { maximumFractionDigits: 0 }) },
        { label: 'Growth', value: '+12%' }
    ];

    const inventoryStats = [
        { label: 'In Stock', value: stats.totalProducts },
        { label: 'Low Stock', value: '3' }
    ];

    const customerStats = [
        { label: 'Total', value: '247' },
        { label: 'New', value: '+18' }
    ];

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Admin Dashboard</h2>
                <p className="dashboard-subtitle">Welcome back, Admin! Here's your overview.</p>
            </header>

            <div className="stats-grid">
                <StatCard icon={Package} title="Total Products" value={stats.totalProducts} />
                <StatCard icon={TrendingUp} title="Trending Items" value={stats.trendingProducts} />
                <StatCard icon={Layers} title="Active Categories" value={stats.categories} />
                <StatCard icon={DollarSign} title="Inventory Value" value={'AED ' + stats.totalValue.toLocaleString()} />
            </div>

            {/* Reports Section */}
            <section className="reports-section">
                <div className="section-header">
                    <h3 className="section-title">Reports & Analytics</h3>
                </div>
                <div className="reports-grid">
                    <ReportCard
                        icon={ShoppingCart}
                        title="Sales Report"
                        description="Monthly sales performance"
                        stats={salesStats}
                    />
                    <ReportCard
                        icon={Package}
                        title="Inventory Report"
                        description="Stock levels and alerts"
                        stats={inventoryStats}
                    />
                    <ReportCard
                        icon={Users}
                        title="Customer Insights"
                        description="Customer base analytics"
                        stats={customerStats}
                    />
                </div>
            </section>

            {/* Delivery Tracking Section */}
            <section className="delivery-section">
                <div className="section-header">
                    <h3 className="section-title">Recent Deliveries</h3>
                </div>
                <div className="delivery-list">
                    {deliveries.length > 0 ? (
                        deliveries.map((delivery, index) => (
                            <DeliveryItem key={index} {...delivery} />
                        ))
                    ) : (
                        <div className="empty-state">
                            <div className="empty-state-icon">
                                <Truck size={48} />
                            </div>
                            <p>No deliveries to track</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default AdminDashboardHome;
