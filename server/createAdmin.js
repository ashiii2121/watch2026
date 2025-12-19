const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function createAdmin() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/watchstore');
        console.log('✅ MongoDB Connected');

        // Define User schema inline to avoid pre-save hook issues
        const userSchema = new mongoose.Schema({
            username: String,
            password: String,
            role: String,
            createdAt: { type: Date, default: Date.now }
        });

        const User = mongoose.model('User', userSchema);

        // Check if admin already exists
        const existingAdmin = await User.findOne({ username: 'admin' });
        if (existingAdmin) {
            console.log('ℹ️  Admin user already exists!');
            console.log('\nLogin credentials:');
            console.log('Username: admin');
            console.log('Password: admin123');
            await mongoose.connection.close();
            return;
        }

        // Hash password manually
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        // Create admin user with hashed password
        const admin = new User({
            username: 'admin',
            password: hashedPassword,
            role: 'admin'
        });

        await admin.save();
        console.log('✅ Admin user created successfully!');
        console.log('\nLogin credentials:');
        console.log('Username: admin');
        console.log('Password: admin123');
        console.log('\nYou can now login at: http://localhost:5173/admin/login');

        await mongoose.connection.close();
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error(error);
        process.exit(1);
    }
}

createAdmin();
