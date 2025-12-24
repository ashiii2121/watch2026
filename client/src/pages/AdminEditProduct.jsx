import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';
import api from '../config/api';

const AdminEditProduct = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: '',
        category: 'Richard Mille',
        gender: 'Male',
        description: '',
        isTrending: false
    });
    const [imagePreview, setImagePreview] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const res = await api.get(`/products/${id}`);
            const product = res.data;
            setFormData({
                name: product.name,
                price: product.price,
                image: product.image,
                category: product.category,
                gender: product.gender || 'Male',
                description: product.description || '',
                isTrending: product.isTrending
            });
            setImagePreview(product.image);
            setLoading(false);
        } catch (err) {
            console.error('Error loading product:', err.message);
            const errorMsg = err.response?.status === 404
                ? 'Product not found'
                : 'Error loading product';
            alert(errorMsg);
            setLoading(false);
            navigate('/admin/products');
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file');
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                alert('Image size should be less than 5MB');
                return;
            }

            setUploading(true);

            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                setFormData(prev => ({ ...prev, image: base64String }));
                setImagePreview(base64String);
                setUploading(false);
            };
            reader.onerror = () => {
                alert('Error reading file');
                setUploading(false);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setFormData(prev => ({ ...prev, image: '' }));
        setImagePreview(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.image) {
            alert('Please upload a product image');
            return;
        }

        try {
            await api.put(`/products/${id}`, formData);
            navigate('/admin/products');
        } catch (err) {
            console.error(err);
            const errorMsg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Error updating product';
            alert(errorMsg);
        }
    };

    if (loading) {
        return <div style={{ padding: '2rem' }}>Loading product...</div>;
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <button
                onClick={() => navigate('/admin/products')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '1rem' }}
            >
                <ArrowLeft size={18} />
                Back to Products
            </button>

            <div className="admin-form">
                <div style={{ marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
                    <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Edit Product</h2>
                    <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>Update product details.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Rolex Submariner Date"
                            required
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                        <div className="form-group">
                            <label>Price (AED)</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="0.00"
                                required
                            />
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
                            <label>Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="Male">Men's</option>
                                <option value="Female">Women's</option>
                            </select>
                        </div>
                    </div>

                    {/* Image Upload Section */}
                    <div className="form-group">
                        <label>Product Image</label>
                        {!imagePreview ? (
                            <div
                                style={{
                                    border: '2px dashed rgba(255,255,255,0.2)',
                                    borderRadius: '12px',
                                    padding: '3rem 2rem',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    background: 'rgba(255,255,255,0.02)',
                                    position: 'relative'
                                }}
                            >
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    style={{ display: 'none' }}
                                    id="image-upload"
                                />
                                <label
                                    htmlFor="image-upload"
                                    style={{
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '1rem'
                                    }}
                                >
                                    <Upload size={48} color="var(--accent-gold)" />
                                    <div>
                                        <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '1rem', fontWeight: '600' }}>
                                            {uploading ? 'Uploading...' : 'Click to upload or drag and drop'}
                                        </p>
                                        <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                            PNG, JPG, WEBP up to 5MB
                                        </p>
                                    </div>
                                </label>
                            </div>
                        ) : (
                            <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    style={{
                                        width: '100%',
                                        maxHeight: '400px',
                                        objectFit: 'contain',
                                        background: 'rgba(0,0,0,0.3)'
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={removeImage}
                                    style={{
                                        position: 'absolute',
                                        top: '10px',
                                        right: '10px',
                                        background: 'rgba(255, 68, 68, 0.9)',
                                        border: 'none',
                                        borderRadius: '50%',
                                        width: '36px',
                                        height: '36px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        color: '#fff',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Enter detailed product description..."
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                name="isTrending"
                                checked={formData.isTrending}
                                onChange={handleChange}
                                style={{ width: 'auto' }}
                            />
                            <span style={{ color: 'var(--text-light)' }}>Mark as Trending Product</span>
                        </label>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                        <button
                            type="button"
                            onClick={() => navigate('/admin/products')}
                            className="btn"
                            style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-light)' }}
                        >
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={uploading}>
                            <Save size={18} />
                            {uploading ? 'Uploading...' : 'Update Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminEditProduct;
