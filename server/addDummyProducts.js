// Script to add dummy products to Watch2026
const axios = require('axios');

// Small base64 encoded placeholder image (1x1 pixel gold square)
const dummyImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==';

// Dummy products to add
const dummyProducts = [
    {
        name: 'Rolex Submariner Date',
        price: 45000,
        category: 'Rolex',
        gender: 'Male',
        description: 'Iconic luxury diving watch with date function. Water-resistant to 300 meters with a unidirectional rotatable bezel.',
        image: dummyImage,
        isTrending: true
    },
    {
        name: 'Patek Philippe Nautilus',
        price: 85000,
        category: 'Patek Philippe',
        gender: 'Female',
        description: 'Legendary sports watch with elegant design. Features automatic movement and date display.',
        image: dummyImage,
        isTrending: true
    },
    {
        name: 'Richard Mille RM 011',
        price: 150000,
        category: 'Richard Mille',
        gender: 'Male',
        description: 'High-tech automatic flyback chronograph. Ultra-lightweight with exceptional precision.',
        image: dummyImage,
        isTrending: false
    },
    {
        name: 'Rolex Daytona',
        price: 38000,
        category: 'Rolex',
        gender: 'Male',
        description: 'Professional chronograph designed for racing drivers. Tachymetric scale on the bezel.',
        image: dummyImage,
        isTrending: true
    },
    {
        name: 'Patek Philippe Calatrava',
        price: 32000,
        category: 'Patek Philippe',
        gender: 'Female',
        description: 'Classic dress watch with timeless elegance. Manual winding movement with small seconds.',
        image: dummyImage,
        isTrending: false
    },
    {
        name: 'Richard Mille RM 055',
        price: 175000,
        category: 'Richard Mille',
        gender: 'Female',
        description: 'Elegant ladies automatic watch with sapphire crystal. Combines luxury with cutting-edge technology.',
        image: dummyImage,
        isTrending: true
    },
    {
        name: 'Rolex Lady-Datejust',
        price: 28000,
        category: 'Rolex',
        gender: 'Female',
        description: 'Classic ladies watch with date display. Features 18ct gold and diamond hour markers.',
        image: dummyImage,
        isTrending: false
    },
    {
        name: 'Patek Philippe Aquanaut',
        price: 52000,
        category: 'Patek Philippe',
        gender: 'Male',
        description: 'Modern sports watch with embossed dial. Water-resistant with elegant rubber strap.',
        image: dummyImage,
        isTrending: true
    }
];

async function addDummyProducts() {
    try {
        // First, create an admin user
        console.log('Creating admin user...');
        try {
            const registerResponse = await axios.post('http://localhost:5000/api/auth/register', {
                username: 'admin',
                password: 'admin123',
                role: 'admin'
            });
            console.log('✅ Admin user created successfully');
            console.log('Token:', registerResponse.data.token);

            // Use the token for adding products
            const token = registerResponse.data.token;

            // Add each dummy product
            console.log('\nAdding dummy products...');
            for (const product of dummyProducts) {
                try {
                    const response = await axios.post(
                        'http://localhost:5000/api/products',
                        product,
                        {
                            headers: {
                                'Authorization': `Bearer ${token}`
                            }
                        }
                    );
                    console.log(`✅ Added: ${product.name}`);
                } catch (err) {
                    console.error(`❌ Failed to add ${product.name}:`, err.response?.data || err.message);
                }
            }

            console.log('\n✅ All dummy products added successfully!');
            console.log('\nAdmin credentials:');
            console.log('Username: admin');
            console.log('Password: admin123');

        } catch (err) {
            if (err.response?.data?.message === 'User already exists') {
                console.log('ℹ️  Admin user already exists, attempting to login...');

                // Login with existing credentials
                const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
                    username: 'admin',
                    password: 'admin123'
                });
                console.log('✅ Logged in successfully');

                const token = loginResponse.data.token;

                // Add each dummy product
                console.log('\nAdding dummy products...');
                for (const product of dummyProducts) {
                    try {
                        const response = await axios.post(
                            'http://localhost:5000/api/products',
                            product,
                            {
                                headers: {
                                    'Authorization': `Bearer ${token}`
                                }
                            }
                        );
                        console.log(`✅ Added: ${product.name}`);
                    } catch (err) {
                        console.error(`❌ Failed to add ${product.name}:`, err.response?.data || err.message);
                    }
                }

                console.log('\n✅ All dummy products added successfully!');
            } else {
                throw err;
            }
        }

    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
}

// Run the script
addDummyProducts();
