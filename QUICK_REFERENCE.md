# 🚀 Quick Reference Guide

## 📌 Essential Links

- **Repository:** https://github.com/ashiii2121/millenium
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Admin Panel:** http://localhost:5173/admin/login

---

## 🔑 Default Credentials

```
Username: admin
Password: admin123
```

⚠️ **Important:** Change these in production!

---

## ⚡ Quick Commands

### Start Everything (Run in separate terminals)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### First Time Setup

**Backend:**
```bash
cd server
npm install
# Create .env file (see below)
node createAdmin.js
npm run dev
```

**Frontend:**
```bash
cd client
npm install
npm run dev
```

---

## 📝 Environment Variables

### server/.env
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/watchstore
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
```

---

## 🛠️ Useful Scripts

### Backend Scripts
```bash
npm run dev          # Start development server with nodemon
npm start            # Start production server
node createAdmin.js  # Create admin user
node addDummyProducts.js  # Add sample products
node cleanupProducts.js   # Clean placeholder images
```

### Frontend Scripts
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/:category` - Get by category
- `GET /api/products/trending` - Get trending products
- `POST /api/products` - Add product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

---

## 🎨 Watch Categories

- Richard Mille
- Patek Philippe
- Rolex

---

## 🔧 Common Issues & Solutions

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
# Windows: Check Services
# Mac/Linux: sudo systemctl start mongod
```

### Port Already in Use
```bash
# Change PORT in server/.env
# Or kill the process using the port
```

### CORS Error
```bash
# Check that backend is running on port 5000
# Check CORS configuration in server/index.js
```

---

## 📂 Important Files

### Configuration
- `server/.env` - Backend environment variables
- `client/vite.config.js` - Vite configuration
- `client/src/config/api.js` - API configuration
- `client/src/config/whatsapp.js` - WhatsApp configuration

### Entry Points
- `server/index.js` - Backend server
- `client/src/main.jsx` - Frontend entry
- `client/src/App.jsx` - Main React component

---

## 🎯 Development Workflow

1. **Start MongoDB** (if using local)
2. **Start Backend** (`cd server && npm run dev`)
3. **Start Frontend** (`cd client && npm run dev`)
4. **Access Application** (http://localhost:5173)
5. **Make Changes** (Hot reload enabled)
6. **Test Changes**
7. **Commit & Push**

---

## 📦 Tech Stack Summary

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React | 19.2.0 |
| Build Tool | Vite | 7.2.4 |
| Routing | React Router | 7.9.6 |
| HTTP Client | Axios | 1.13.2 |
| Backend | Express | 4.18.2 |
| Database | MongoDB | 9.0.0 |
| ODM | Mongoose | 9.0.0 |
| Auth | JWT | 9.0.3 |
| Encryption | bcryptjs | 2.4.3 |

---

## 🎨 Color Palette

```css
--primary-black: #0a0a0a
--secondary-black: #1a1a1a
--accent-gold: #d4af37
--text-light: #e0e0e0
--text-muted: #888888
```

---

## 📱 WhatsApp Configuration

Edit `client/src/config/whatsapp.js`:
```javascript
export const WHATSAPP_CONFIG = {
  phoneNumber: '1234567890',  // Your number
  defaultMessage: 'Hi, I am interested in...'
};
```

---

## 🔒 Security Checklist

- [ ] Change default admin password
- [ ] Update JWT_SECRET in .env
- [ ] Configure proper CORS origins
- [ ] Enable HTTPS in production
- [ ] Set secure cookie flags
- [ ] Implement rate limiting
- [ ] Add input sanitization
- [ ] Enable helmet.js
- [ ] Set up monitoring

---

## 📊 Project Statistics

- **Total Files:** 50+
- **Lines of Code:** 5000+
- **Components:** 15+
- **API Endpoints:** 8
- **Documentation Pages:** 10+

---

## 🚀 Deployment Checklist

### Backend (e.g., Heroku, Railway, Render)
- [ ] Set environment variables
- [ ] Configure MongoDB Atlas
- [ ] Update CORS origins
- [ ] Set up logging
- [ ] Configure SSL

### Frontend (e.g., Vercel, Netlify)
- [ ] Update API base URL
- [ ] Build production bundle
- [ ] Configure redirects
- [ ] Set up custom domain
- [ ] Enable HTTPS

---

## 📞 Support

- **Issues:** https://github.com/ashiii2121/millenium/issues
- **Discussions:** https://github.com/ashiii2121/millenium/discussions
- **Email:** (Add your email if you want)

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com)
- [Vite Guide](https://vitejs.dev)

---

<div align="center">

**Quick Reference for Millionaire Watch**

*Keep this handy for development!*

</div>
