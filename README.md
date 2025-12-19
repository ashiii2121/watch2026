# 💎 Millionaire Watch - Luxury Watch E-commerce Platform

A premium full-stack e-commerce platform for luxury watches featuring brands like Richard Mille, Patek Philippe, and Rolex. Built with modern web technologies and a sleek, dark luxury aesthetic.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?logo=mongodb&logoColor=white)

## ✨ Features

### Customer Features
- 🏠 **Elegant Homepage** - Stunning hero section with luxury watch imagery
- 🔍 **Product Browsing** - Browse watches by category (Richard Mille, Patek Philippe, Rolex)
- ⭐ **Trending Products** - Showcase of trending luxury timepieces
- ❤️ **Wishlist** - Save favorite watches for later
- 💬 **WhatsApp Integration** - Direct enquiry via WhatsApp
- 📱 **Responsive Design** - Optimized for all devices

### Admin Features
- 🔐 **Secure Authentication** - JWT-based admin login
- 📊 **Dashboard** - Overview of products and inventory value
- ➕ **Product Management** - Add, edit, and delete products
- 🖼️ **Image Upload** - Base64 image handling (up to 5MB)
- 🏷️ **Category Management** - Organize products by luxury brands
- 🔥 **Trending Toggle** - Mark products as trending

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons
- **Vite** - Lightning-fast build tool

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (running locally or remote connection)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/ashiii2121/millenium.git
cd millenium
```

### 2. Backend Setup
```bash
cd server
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://127.0.0.1:27017/watchstore" >> .env
echo "JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars" >> .env

# Create admin user
node createAdmin.js

# Start backend server
npm run dev
```

### 3. Frontend Setup
```bash
cd ../client
npm install

# Update WhatsApp number (optional)
# Edit src/config/whatsapp.js with your WhatsApp Business number

# Start frontend server
npm run dev
```

## 🚀 Usage

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Admin Login**: http://localhost:5173/admin/login

### Default Admin Credentials
```
Username: admin
Password: admin123
```

⚠️ **Important**: Change these credentials in production!

## 📁 Project Structure

```
millenium/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── config/        # Configuration files
│   │   └── App.jsx        # Main app component
│   ├── public/            # Static assets
│   └── package.json
│
├── server/                # Backend Node.js application
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── index.js          # Server entry point
│   └── package.json
│
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/trending` - Get trending products
- `POST /api/products` - Add product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

## 🎨 Design Features

- **Dark Luxury Theme** - Premium black and gold color scheme
- **Glassmorphism Effects** - Modern frosted glass UI elements
- **Smooth Animations** - Micro-interactions for better UX
- **Gradient Accents** - Vibrant gold gradients
- **Responsive Layout** - Mobile-first design approach

## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Input validation with express-validator
- ✅ Protected admin routes
- ✅ CORS enabled
- ✅ Environment variables for sensitive data

## 📝 Scripts

### Server Scripts
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
```

### Client Scripts
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Utility Scripts
```bash
node createAdmin.js        # Create admin user
node cleanupProducts.js    # Clean up placeholder images
node addDummyProducts.js   # Add sample products
```

## 🌟 Key Features Implemented

1. ✅ **Complete Authentication System**
2. ✅ **Product CRUD Operations**
3. ✅ **Image Upload & Management**
4. ✅ **Wishlist Functionality**
5. ✅ **Category Filtering**
6. ✅ **Trending Products**
7. ✅ **WhatsApp Integration**
8. ✅ **Admin Dashboard**
9. ✅ **Responsive Design**
10. ✅ **Error Handling**

## 📄 Documentation

- `SETUP.md` - Detailed setup instructions
- `LOGIN_CREDENTIALS.md` - Access credentials and URLs
- `ERRORS_FIXED.md` - List of resolved issues
- `FIXES_IMPLEMENTED.md` - Implemented features
- `TODO.md` - Future improvements

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For any inquiries, please use the WhatsApp integration feature in the application.

## 📜 License

This project is licensed under the MIT License.

---

**Built with ❤️ for luxury watch enthusiasts**
