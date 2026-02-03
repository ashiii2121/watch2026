import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';
import api from '../config/api';

const AdminAddProduct = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: '',
        category: 'Richard Mille',
        gender: 'Male',
        description: '',
        isTrending: false,
        colorVariants: []
    });
    const [imagePreview, setImagePreview] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [newVariant, setNewVariant] = useState({ color: '', colorCode: '', image: '' });
    const [variantPreview, setVariantPreview] = useState(null);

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
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file');
                return;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size should be less than 5MB');
                return;
            }

            setUploading(true);

            // Convert image to base64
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

    const handleVariantImageUpload = (e) => {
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

            const reader = new FileReader();
            reader.onloadend = () => {
                setNewVariant(prev => ({ ...prev, image: reader.result }));
                setVariantPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const addColorVariant = () => {
        if (!newVariant.color || !newVariant.image) {
            alert('Please provide color name and image');
            return;
        }
        setFormData(prev => ({
            ...prev,
            colorVariants: [...prev.colorVariants, { ...newVariant }]
        }));
        setNewVariant({ color: '', colorCode: '', image: '' });
        setVariantPreview(null);
    };

    const removeColorVariant = (index) => {
        setFormData(prev => ({
            ...prev,
            colorVariants: prev.colorVariants.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.image) {
            alert('Please upload a product image');
            return;
        }

        try {
            await api.post('/products', formData);
            navigate('/admin/products');
        } catch (err) {
            console.error(err);
            const errorMsg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Error adding product';
            alert(errorMsg);
        }
    };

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
                    <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Add New Product</h2>
                    <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>Fill in the details to create a new product listing.</p>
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
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    e.currentTarget.style.borderColor = 'var(--accent-gold)';
                                    e.currentTarget.style.background = 'rgba(212, 175, 55, 0.05)';
                                }}
                                onDragLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                                }}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                                    const file = e.dataTransfer.files[0];
                                    if (file) {
                                        const fakeEvent = { target: { files: [file] } };
                                        handleImageUpload(fakeEvent);
                                    }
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
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = '#ff4444';
                                        e.currentTarget.style.transform = 'scale(1.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'rgba(255, 68, 68, 0.9)';
                                        e.currentTarget.style.transform = 'scale(1)';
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

                    {/* Color Variants Section */}
                    <div className="form-group" style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
                        <h3 style={{ color: 'var(--accent-gold)', marginBottom: '1rem', fontSize: '1.1rem' }}>Color Variants (Optional)</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Add different color options for this product</p>

                        {/* Existing Variants */}
                        {formData.colorVariants.length > 0 && (
                            <div style={{ marginBottom: '1.5rem' }}>
                                <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-light)' }}>Added Colors:</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
                                    {formData.colorVariants.map((variant, index) => (
                                        <div key={index} style={{ position: 'relative', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '0.75rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                                            <img src={variant.image} alt={variant.color} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '6px', marginBottom: '0.5rem' }} />
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                                {variant.colorCode && (
                                                    <div style={{ width: '20px', height: '20px', borderRadius: '4px', backgroundColor: variant.colorCode, border: '1px solid rgba(255,255,255,0.3)' }}></div>
                                                )}
                                                <span style={{ fontSize: '0.85rem', color: 'var(--text-light)', fontWeight: '600' }}>{variant.color}</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeColorVariant(index)}
                                                style={{ position: 'absolute', top: '5px', right: '5px', background: 'rgba(255, 68, 68, 0.9)', border: 'none', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Add New Variant */}
                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '8px' }}>
                            <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-light)' }}>Add New Color:</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Color Name *</label>
                                    <input
                                        type="text"
                                        value={newVariant.color}
                                        onChange={(e) => setNewVariant(prev => ({ ...prev, color: e.target.value }))}
                                        placeholder="e.g. Rose Gold"
                                        style={{ width: '100%', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'var(--text-light)' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Color Code (Optional)</label>
                                    <input
                                        type="color"
                                        value={newVariant.colorCode || '#cccccc'}
                                        onChange={(e) => setNewVariant(prev => ({ ...prev, colorCode: e.target.value }))}
                                        style={{ width: '100%', height: '42px', padding: '0.25rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', cursor: 'pointer' }}
                                    />
                                </div>
                            </div>

                            {/* Variant Image Upload */}
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Color Image *</label>
                                {!variantPreview ? (
                                    <div style={{ border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '8px', padding: '2rem', textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)' }}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleVariantImageUpload}
                                            style={{ display: 'none' }}
                                            id="variant-image-upload"
                                        />
                                        <label htmlFor="variant-image-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                            <Upload size={32} color="var(--accent-gold)" />
                                            <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>Upload color image</p>
                                        </label>
                                    </div>
                                ) : (
                                    <div style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden' }}>
                                        <img src={variantPreview} alt="Variant preview" style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                                        <button
                                            type="button"
                                            onClick={() => { setNewVariant(prev => ({ ...prev, image: '' })); setVariantPreview(null); }}
                                            style={{ position: 'absolute', top: '5px', right: '5px', background: 'rgba(255, 68, 68, 0.9)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={addColorVariant}
                                className="btn"
                                style={{ width: '100%', background: 'var(--accent-gold)', color: 'var(--bg-dark)', fontWeight: '600' }}
                            >
                                Add Color Variant
                            </button>
                        </div>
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
                            {uploading ? 'Uploading...' : 'Save Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminAddProduct;
