<div align="center">

# 💎 MILLIONAIRE WATCH

### *Premium Luxury Watch E-commerce Platform*

[![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-5+-000000?logo=express&logoColor=white)](https://expressjs.com/)

*Experience the epitome of luxury with our curated collection of Richard Mille, Patek Philippe, and Rolex timepieces*

[🚀 Live Demo](#-installation) • [📖 Documentation](#-documentation) • [✨ Features](#-features) • [🛠️ Tech Stack](#️-tech-stack)

---

</div>

## 🌟 Overview

**Millionaire Watch** is a full-stack luxury e-commerce platform designed for high-end watch enthusiasts. Built with modern web technologies, it features a stunning dark luxury aesthetic with glassmorphism effects, smooth animations, and an intuitive user experience.

<div align="center">

### 🎯 Perfect For

| Luxury Retailers | Watch Collectors | E-commerce Startups |
|:---:|:---:|:---:|
| 🏪 | ⌚ | 🚀 |

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 👥 **Customer Experience**

- 🏠 **Stunning Homepage**
  - Hero section with luxury imagery
  - Smooth scroll animations
  - Premium dark theme

- 🔍 **Smart Browsing**
  - Category filtering
  - Search functionality
  - Trending products showcase

- ❤️ **Wishlist System**
  - Save favorite watches
  - Persistent storage
  - Real-time count updates

- 💬 **WhatsApp Integration**
  - Direct enquiries
  - Quick customer support
  - Business integration ready

</td>
<td width="50%">

### 🔐 **Admin Dashboard**

- 📊 **Analytics Overview**
  - Total products count
  - Inventory value tracking
  - Sales insights

- ➕ **Product Management**
  - Add/Edit/Delete products
  - Image upload (Base64)
  - Category organization

- 🏷️ **Advanced Features**
  - Trending toggle
  - Price management
  - Description editor

- 🔒 **Security**
  - JWT authentication
  - Protected routes
  - Role-based access

</td>
</tr>
</table>

---

## 🛠️ Tech Stack

<div align="center">

### Frontend
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.9.6-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1.13.2-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

### Backend
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.2.1-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-9.0.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-9.0.3-000000?style=for-the-badge&logo=json-web-tokens&logoColor=white)

</div>

---

## 🚀 Installation

### Prerequisites

```bash
✓ Node.js (v18 or higher)
✓ MongoDB (local or remote)
✓ npm or yarn
```

### Quick Start

<details>
<summary><b>📦 Step 1: Clone Repository</b></summary>

```bash
git clone https://github.com/ashiii2121/millenium.git
cd millenium
```

</details>

<details>
<summary><b>⚙️ Step 2: Backend Setup</b></summary>

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create environment file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/watchstore
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
EOF

# Create admin user
node createAdmin.js

# Start backend server
npm run dev
```

✅ Backend running on `http://localhost:5000`

</details>

<details>
<summary><b>🎨 Step 3: Frontend Setup</b></summary>

```bash
# Navigate to client directory
cd ../client

# Install dependencies
npm install

# (Optional) Update WhatsApp number
# Edit src/config/whatsapp.js

# Start frontend server
npm run dev
```

✅ Frontend running on `http://localhost:5173`

</details>

---

## 🎯 Usage

<div align="center">

### 🔗 Access Points

| Service | URL | Description |
|---------|-----|-------------|
| 🌐 **Frontend** | `http://localhost:5173` | Main application |
| 🔌 **Backend API** | `http://localhost:5000` | REST API |
| 🔐 **Admin Panel** | `http://localhost:5173/admin/login` | Dashboard access |

### 👤 Default Credentials

```
Username: admin
Password: admin123
```

⚠️ **Security Notice**: Change these credentials in production!

</div>

---

## 📁 Project Structure

```
millenium/
│
├── 📱 client/                    # React Frontend
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.jsx       # Navigation bar
│   │   │   ├── ProductCard.jsx  # Product display card
│   │   │   └── Footer.jsx       # Footer component
│   │   │
│   │   ├── pages/               # Page components
│   │   │   ├── Home.jsx         # Landing page
│   │   │   ├── Category.jsx     # Category view
│   │   │   ├── Wishlist.jsx     # Wishlist page
│   │   │   ├── AdminLogin.jsx   # Admin authentication
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminProductList.jsx
│   │   │   ├── AdminAddProduct.jsx
│   │   │   └── AdminEditProduct.jsx
│   │   │
│   │   ├── config/              # Configuration
│   │   │   ├── api.js           # Axios instance
│   │   │   └── whatsapp.js      # WhatsApp config
│   │   │
│   │   ├── App.jsx              # Main app component
│   │   └── main.jsx             # Entry point
│   │
│   ├── public/                  # Static assets
│   ├── index.html
│   └── package.json
│
├── 🔧 server/                    # Node.js Backend
│   ├── models/                  # MongoDB models
│   │   ├── Product.js           # Product schema
│   │   └── User.js              # User schema
│   │
│   ├── routes/                  # API routes
│   │   ├── products.js          # Product endpoints
│   │   └── auth.js              # Auth endpoints
│   │
│   ├── middleware/              # Custom middleware
│   │   └── auth.js              # JWT verification
│   │
│   ├── index.js                 # Server entry point
│   ├── createAdmin.js           # Admin creation script
│   ├── cleanupProducts.js       # DB cleanup utility
│   ├── addDummyProducts.js      # Sample data script
│   └── package.json
│
├── 📄 Documentation
│   ├── README.md                # This file
│   ├── SETUP.md                 # Setup guide
│   ├── LOGIN_CREDENTIALS.md     # Access info
│   ├── ERRORS_FIXED.md          # Bug fixes log
│   └── TODO.md                  # Future features
│
└── .gitignore
```

---

## 🔌 API Documentation

### 🔐 Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/register` | Register new user | ❌ |
| `POST` | `/api/auth/login` | User login | ❌ |

### 📦 Product Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/api/products` | Get all products | ❌ |
| `GET` | `/api/products/:id` | Get single product | ❌ |
| `GET` | `/api/products/category/:category` | Get by category | ❌ |
| `GET` | `/api/products/trending` | Get trending products | ❌ |
| `POST` | `/api/products` | Add new product | ✅ Admin |
| `PUT` | `/api/products/:id` | Update product | ✅ Admin |
| `DELETE` | `/api/products/:id` | Delete product | ✅ Admin |

---

## 🎨 Design Philosophy

<div align="center">

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| 🖤 **Primary Black** | `#0a0a0a` | Background |
| ⚫ **Secondary Black** | `#1a1a1a` | Cards & Containers |
| 🟡 **Accent Gold** | `#d4af37` | Highlights & CTAs |
| ⚪ **Text Light** | `#e0e0e0` | Primary Text |
| 🔘 **Text Muted** | `#888888` | Secondary Text |

### Design Features

- ✨ **Glassmorphism** - Frosted glass effects
- 🌊 **Smooth Animations** - 60fps transitions
- 📱 **Mobile-First** - Responsive on all devices
- 🎭 **Dark Theme** - Premium luxury aesthetic
- 🎨 **Gold Gradients** - Vibrant accent colors

</div>

---

## 🔒 Security Features

- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Password Hashing** - bcryptjs encryption
- ✅ **Input Validation** - Express-validator
- ✅ **Protected Routes** - Middleware guards
- ✅ **CORS Enabled** - Cross-origin support
- ✅ **Environment Variables** - Sensitive data protection
- ✅ **Role-Based Access** - Admin/User separation

---

## 📜 Available Scripts

### 🖥️ Server Commands

```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
```

### 🎨 Client Commands

```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### 🛠️ Utility Scripts

```bash
node createAdmin.js        # Create admin user
node cleanupProducts.js    # Remove placeholder images
node addDummyProducts.js   # Add sample products
```

---

## 📸 Screenshots

<div align="center">

### 🏠 Homepage
*Stunning hero section with luxury watch imagery*

### 📊 Admin Dashboard
*Comprehensive product management interface*

### ❤️ Wishlist
*Save and manage favorite timepieces*

</div>

---

## 🗺️ Roadmap

- [x] ✅ Authentication system
- [x] ✅ Product CRUD operations
- [x] ✅ Wishlist functionality
- [x] ✅ Admin dashboard
- [x] ✅ WhatsApp integration
- [ ] 🔄 Shopping cart
- [ ] 🔄 Payment gateway integration
- [ ] 🔄 Order management
- [ ] 🔄 Email notifications
- [ ] 🔄 Advanced analytics
- [ ] 🔄 Multi-language support
- [ ] 🔄 Dark/Light theme toggle

---

## 🤝 Contributing

Contributions are always welcome! Here's how you can help:

1. 🍴 Fork the repository
2. 🌿 Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. 💾 Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. 📤 Push to the branch (`git push origin feature/AmazingFeature`)
5. 🔀 Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Ashiii2121**

- GitHub: [@ashiii2121](https://github.com/ashiii2121)
- Repository: [millenium](https://github.com/ashiii2121/millenium)

---

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the robust database
- Express.js for the lightweight backend
- Lucide React for beautiful icons
- All contributors and supporters

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Built with ❤️ for luxury watch enthusiasts**

[![GitHub stars](https://img.shields.io/github/stars/ashiii2121/millenium?style=social)](https://github.com/ashiii2121/millenium/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/ashiii2121/millenium?style=social)](https://github.com/ashiii2121/millenium/network/members)

---

*© 2025 Millionaire Watch. All rights reserved.*

</div>
