import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const CategoryPage = () => {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                let url = 'http://localhost:5000/api/products';

                // Check if it's a gender filter (Male or Female)
                if (categoryName === 'Male' || categoryName === 'Female') {
                    url = `http://localhost:5000/api/products/gender/${categoryName}`;
                } else if (categoryName && categoryName !== 'all') {
                    // It's a brand category
                    url = `http://localhost:5000/api/products/category/${categoryName}`;
                }

                const res = await axios.get(url);
                setProducts(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchProducts();
    }, [categoryName]);

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <h2 className="section-title">
                {categoryName === 'all'
                    ? 'All Collections'
                    : categoryName === 'Male'
                        ? "Men's Watches"
                        : categoryName === 'Female'
                            ? "Women's Watches"
                            : categoryName}
            </h2>
            <div className="grid-3">
                {products.length > 0 ? (
                    products.map(product => (
                        <ProductCard key={product._id} product={product} />
                    ))
                ) : (
                    <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>No products found in this category.</p>
                )}
            </div>
        </div>
    );
};

export default CategoryPage;
