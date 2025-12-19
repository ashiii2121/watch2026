# 🔐 Login Credentials

## Admin Access

### Login URL
**Admin Dashboard**: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)

### Credentials
- **Username**: `admin`
- **Password**: `admin123`

---

## Application URLs

### Frontend
- **Homepage**: [http://localhost:5173/](http://localhost:5173/)
- **About**: [http://localhost:5173/about](http://localhost:5173/about)
- **Collection**: [http://localhost:5173/collection](http://localhost:5173/collection)
- **Contact**: [http://localhost:5173/contact](http://localhost:5173/contact)
- **Admin Login**: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
- **Admin Dashboard**: [http://localhost:5173/admin/dashboard](http://localhost:5173/admin/dashboard)

### Backend API
- **Base URL**: [http://localhost:5000](http://localhost:5000)
- **Auth Endpoints**: 
  - POST `/api/auth/register` - Register new user
  - POST `/api/auth/login` - Login user
- **Product Endpoints**:
  - GET `/api/products` - Get all products
  - GET `/api/products/trending` - Get trending products
  - POST `/api/products` - Add product (admin only)
  - PUT `/api/products/:id` - Update product (admin only)
  - DELETE `/api/products/:id` - Delete product (admin only)

---

## Running the Project

### Start Backend Server
```bash
cd server
npm run dev
```
Server will run on: `http://localhost:5000`

### Start Frontend Server
```bash
cd client
npm run dev
```
Frontend will run on: `http://localhost:5173`

---

## Admin Dashboard Features

Once logged in, you can:
- ✅ View total products and inventory value
- ✅ Add new luxury watches
- ✅ Edit existing products
- ✅ Delete products
- ✅ View sales and inventory reports
- ✅ Manage customer insights

---

## Security Notes

⚠️ **Important**: These are development credentials. For production:
1. Change the admin password to a strong, unique password
2. Update the `JWT_SECRET` in `server/.env` to a secure random string
3. Enable HTTPS
4. Implement rate limiting
5. Add additional security measures as needed

---

## Support

For any issues or questions, refer to:
- `SETUP.md` - Setup instructions
- `FIXES_IMPLEMENTED.md` - List of implemented fixes
- `TODO.md` - Future improvements and features
