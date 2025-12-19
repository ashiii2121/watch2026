import React, { useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: '',
        category: 'Richard Mille',
        description: '',
        isTrending: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/products', formData);
            alert('Product added successfully!');
            setFormData({
                name: '',
                price: '',
                image: '',
                category: 'Richard Mille',
                description: '',
                isTrending: false
            });
        } catch (err) {
            console.error(err);
            alert('Error adding product');
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <h2 className="section-title">Admin Dashboard</h2>
            <div className="admin-form">
                <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Add New Product</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Price</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Image URL</label>
                        <input type="text" name="image" value={formData.image} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Category</label>
                        <select name="category" value={formData.category} onChange={handleChange}>
                            <option value="Richard Mille">Richard Mille</option>
                            <option value="Patek Philippe">Patek Philippe</option>
                            <option value="Rolex">Rolex</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="4"></textarea>
                    </div>
                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input type="checkbox" name="isTrending" checked={formData.isTrending} onChange={handleChange} style={{ width: 'auto' }} />
                        <label style={{ margin: 0 }}>Mark as Trending</label>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Product</button>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;
