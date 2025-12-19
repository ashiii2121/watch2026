const mongoose = require('mongoose');
require('dotenv').config();

async function cleanupProducts() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/watchstore');
        console.log('✅ MongoDB Connected');

        // Define Product schema
        const productSchema = new mongoose.Schema({
            name: String,
            price: Number,
            category: String,
            description: String,
            image: String,
            isTrending: Boolean
        });

        const Product = mongoose.model('Product', productSchema);

        // Find products with placeholder images
        const placeholderProducts = await Product.find({
            image: { $regex: /via\.placeholder\.com/i }
        });

        console.log(`\nFound ${placeholderProducts.length} product(s) with placeholder images:`);
        placeholderProducts.forEach(p => {
            console.log(`  - ${p.name} (ID: ${p._id})`);
        });

        if (placeholderProducts.length > 0) {
            // Delete products with placeholder images
            const result = await Product.deleteMany({
                image: { $regex: /via\.placeholder\.com/i }
            });
            console.log(`\n✅ Deleted ${result.deletedCount} product(s) with placeholder images`);
        }

        // Show remaining products
        const remainingProducts = await Product.find({});
        console.log(`\n📦 Remaining products in database: ${remainingProducts.length}`);
        remainingProducts.forEach(p => {
            console.log(`  - ${p.name} (${p.category}) - AED ${p.price}`);
        });

        await mongoose.connection.close();
        console.log('\n✅ Cleanup complete!');
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

cleanupProducts();
