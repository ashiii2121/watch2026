# 🔧 Setup Instructions

## Backend Setup

1. **Install Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Create Admin User**
   
   After starting the server, you need to create an admin user. You can do this by making a POST request to `/api/auth/register`:

   ```bash
   # Using curl
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","password":"YourSecurePassword123","role":"admin"}'

   # Or using Postman/Thunder Client
   POST http://localhost:5000/api/auth/register
   Body: {
     "username": "admin",
     "password": "YourSecurePassword123",
     "role": "admin"
   }
   ```

3. **Update Environment Variables**
   
   Edit `server/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/watchstore
   JWT_SECRET=change-this-to-a-long-random-string-min-32-characters
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   mongod
   ```

5. **Start Server**
   ```bash
   npm run dev
   ```

## Frontend Setup

1. **Install Dependencies**
   ```bash
   cd client
   npm install
   ```

2. **Update WhatsApp Number**
   
   Edit `client/src/config/whatsapp.js`:
   ```javascript
   phoneNumber: '971501234567', // Your actual WhatsApp Business number
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## Login Credentials

After creating your admin user (step 2 above), use those credentials to login at:
`http://localhost:5173/admin/login`

## ✅ What's Been Fixed

1. ✅ **Security Issues**
   - Removed hardcoded credentials
   - Implemented JWT authentication
   - Added input validation
   - Protected admin routes

2. ✅ **Missing Features**
   - Edit Product functionality now works
   - About page created
   - API authentication integrated

3. ✅ **Configuration**
   - WhatsApp number has clear TODO comment
   - JWT secret added to .env

## 🔄 Next Steps

1. Install new backend dependencies:
   ```bash
   cd server
   npm install bcryptjs jsonwebtoken express-validator
   ```

2. Create your first admin user (see step 2 above)

3. Update the JWT_SECRET in `.env` to a secure random string

4. Update WhatsApp number in `client/src/config/whatsapp.js`

5. Test the login with your new admin credentials

## 📝 Notes

- The trending route order has been maintained correctly
- All admin routes now require authentication
- Input validation is active on all product operations
- Tokens expire after 7 days (configurable in `server/routes/auth.js`)
