import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const heroImages = [
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
];

const Home = () => {
    const [latestProducts, setLatestProducts] = useState([]);
    const [trendingProducts, setTrendingProducts] = useState([]);
    const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const latestRes = await axios.get('http://localhost:5000/api/products');
                setLatestProducts(latestRes.data.slice(0, 4)); // Get first 4 as latest

                const trendingRes = await axios.get('http://localhost:5000/api/products/trending');
                setTrendingProducts(trendingRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchProducts();

        const interval = setInterval(() => {
            setCurrentHeroIndex(prev => (prev + 1) % heroImages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="hero" style={{ backgroundImage: `url(${heroImages[currentHeroIndex]})`, transition: 'background-image 1s ease-in-out' }}>
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1 className="hero-title">Timeless Elegance</h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Discover the world's most prestigious watch collections.</p>
                    <Link to="/category/all" className="btn btn-primary">Discover Collection</Link>
                </div>
            </section>

            {/* Categories Section */}
            <section className="container" style={{ padding: '5rem 0' }}>
                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    <h2 className="section-title">Our Collections</h2>
                </div>

                {/* Gender Categories */}
                <div className="grid-3" style={{ marginBottom: '3rem' }}>
                    <Link to="/category/Male" className="product-card" style={{ textDecoration: 'none', display: 'block', position: 'relative' }}>
                        <div style={{ height: '200px', background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                            <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.5rem' }}>Men's Watches</h3>
                        </div>
                    </Link>
                    <Link to="/category/Female" className="product-card" style={{ textDecoration: 'none', display: 'block', position: 'relative' }}>
                        <div style={{ height: '200px', background: 'linear-gradient(135deg, #2d1a1a 0%, #3d2d2d 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                            <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.5rem' }}>Women's Watches</h3>
                        </div>
                    </Link>
                    <Link to="/category/all" className="product-card" style={{ textDecoration: 'none', display: 'block', position: 'relative' }}>
                        <div style={{ height: '200px', background: 'linear-gradient(135deg, #1a1a2d 0%, #2d2d3d 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                            <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.5rem' }}>All Collections</h3>
                        </div>
                    </Link>
                </div>

                {/* Brand Categories */}
                <div style={{ textAlign: 'center', marginBottom: '1rem', marginTop: '3rem' }}>
                    <h3 style={{ color: 'var(--text-light)', fontSize: '1.2rem' }}>Shop by Brand</h3>
                </div>
                <div className="grid-3">
                    {['Richard Mille', 'Patek Philippe', 'Rolex'].map(brand => (
                        <Link to={`/category/${brand}`} key={brand} className="product-card" style={{ textDecoration: 'none', display: 'block', position: 'relative' }}>
                            <div style={{ height: '200px', background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.5rem' }}>{brand}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Latest Products */}
            <section className="container" style={{ padding: '5rem 0' }}>
                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    <h2 className="section-title">Latest Arrivals</h2>
                </div>
                <div className="grid-3">
                    {latestProducts.map(product => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </section>

            {/* Trending Products */}
            <section className="container" style={{ padding: '5rem 0', background: 'var(--secondary-bg)', borderRadius: '8px' }}>
                <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    <h2 className="section-title">Trending Now</h2>
                </div>
                <div className="grid-3">
                    {trendingProducts.map(product => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
