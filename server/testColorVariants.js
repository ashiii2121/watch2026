require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const addProductWithColors = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Sample product with multiple color variants
        const product = new Product({
            name: 'Rolex Submariner Date - Color Test',
            price: 45000,
            image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500',
            category: 'Rolex',
            gender: 'Male',
            description: 'Luxury diving watch with multiple color options. This is a test product to demonstrate the color variants feature.',
            isTrending: true,
            colorVariants: [
                {
                    color: 'Rose Gold',
                    colorCode: '#B76E79',
                    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500'
                },
                {
                    color: 'Black Dial',
                    colorCode: '#000000',
                    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500'
                },
                {
                    color: 'Blue Ceramic',
                    colorCode: '#1E3A8A',
                    image: 'https://images.unsplash.com/photo-1606390291994-282c4e0ced18?w=500'
                },
                {
                    color: 'Green Dial',
                    colorCode: '#065F46',
                    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500'
                }
            ]
        });

        const savedProduct = await product.save();
        console.log('\n✅ Product created successfully!');
        console.log('Product ID:', savedProduct._id);
        console.log('Product Name:', savedProduct.name);
        console.log('Number of color variants:', savedProduct.colorVariants.length);
        console.log('\nColor variants:');
        savedProduct.colorVariants.forEach((variant, index) => {
            console.log(`  ${index + 1}. ${variant.color} (${variant.colorCode})`);
        });
        console.log('\n🌐 View this product at:');
        console.log(`http://localhost:5173/product/${savedProduct._id}`);
        console.log('\n✨ You should see 4 color options on the product page!');

        process.exit(0);
    } catch (err) {
        console.error('Error:', err.message);
        process.exit(1);
    }
};

addProductWithColors();
