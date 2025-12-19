import React from 'react';
import { Link } from 'react-router-dom';
import { Watch, Award, Shield, Truck } from 'lucide-react';

const About = () => {
    return (
        <div style={{ minHeight: '70vh' }}>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, var(--secondary-bg) 0%, var(--primary-bg) 100%)',
                padding: '5rem 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 className="section-title" style={{ marginBottom: '1.5rem' }}>About Millionaire Watch</h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
                        Your premier destination for the world's most prestigious luxury timepieces.
                        We bring you the finest collection of Richard Mille, Patek Philippe, and Rolex watches.
                    </p>
                </div>
            </section>

            {/* Features Section */}
            <section className="container" style={{ padding: '5rem 0' }}>
                <div className="grid-3">
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            margin: '0 auto 1.5rem',
                            background: 'var(--accent-gold-dim)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Award size={40} color="var(--accent-gold)" />
                        </div>
                        <h3 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Authentic Luxury</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Every timepiece is 100% authentic and comes with official certification and warranty.
                        </p>
                    </div>

                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            margin: '0 auto 1.5rem',
                            background: 'var(--accent-gold-dim)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Shield size={40} color="var(--accent-gold)" />
                        </div>
                        <h3 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Secure Transactions</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Your purchase is protected with our secure payment system and buyer protection guarantee.
                        </p>
                    </div>

                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            margin: '0 auto 1.5rem',
                            background: 'var(--accent-gold-dim)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Truck size={40} color="var(--accent-gold)" />
                        </div>
                        <h3 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Worldwide Delivery</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Insured shipping to your doorstep anywhere in the world with full tracking.
                        </p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section style={{ background: 'var(--secondary-bg)', padding: '5rem 0' }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                        <Watch size={60} color="var(--accent-gold)" style={{ marginBottom: '2rem' }} />
                        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--text-light)' }}>
                            Our Story
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                            Founded with a passion for horology and a commitment to excellence, Millionaire Watch has become
                            the trusted name in luxury timepieces. We curate only the finest watches from the world's most
                            prestigious manufacturers.
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem' }}>
                            Our expert team ensures every watch meets the highest standards of authenticity and quality.
                            Whether you're a seasoned collector or acquiring your first luxury timepiece, we're here to
                            guide you through every step of your journey.
                        </p>
                        <Link to="/category/all" className="btn btn-primary">
                            Explore Our Collection
                        </Link>
                    </div>
                </div>
            </section>

            {/* Brands Section */}
            <section className="container" style={{ padding: '5rem 0' }}>
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    Featured Brands
                </h2>
                <div className="grid-3">
                    {['Richard Mille', 'Patek Philippe', 'Rolex'].map(brand => (
                        <Link
                            to={`/category/${brand}`}
                            key={brand}
                            className="product-card"
                            style={{ textDecoration: 'none', display: 'block', position: 'relative' }}
                        >
                            <div style={{
                                height: '200px',
                                background: 'linear-gradient(135deg, var(--tertiary-bg), var(--secondary-bg))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.5rem' }}>{brand}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;
