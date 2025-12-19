# 🔒 CRITICAL SECURITY FIXES REQUIRED

## ⚠️ URGENT: DO NOT DEPLOY WITHOUT FIXING THESE ISSUES

---

## 1. 🔴 Hardcoded Admin Credentials

**File:** `client/src/pages/AdminLogin.jsx` (Line 12)

**Current Code:**
```javascript
if (username === 'admin' && password === 'admin123') {
    localStorage.setItem('isAdmin', 'true');
    navigate('/admin/dashboard');
}
```

**Issues:**
- Credentials visible in source code
- Anyone can access admin panel
- localStorage is not secure
- No backend validation

**Required Fix:**
```javascript
// Backend: Create auth route
POST /api/auth/login
{
  "username": "admin",
  "password": "hashed_password"
}

// Response:
{
  "token": "JWT_TOKEN",
  "user": { "id": "...", "role": "admin" }
}

// Frontend: Store JWT in httpOnly cookie or secure storage
```

---

## 2. 🔴 Unprotected Admin API Routes

**File:** `server/routes/products.js`

**Current Code:**
```javascript
router.post('/', async (req, res) => { /* Anyone can create */ });
router.put('/:id', async (req, res) => { /* Anyone can update */ });
router.delete('/:id', async (req, res) => { /* Anyone can delete */ });
```

**Issues:**
- No authentication check
- Anyone with API knowledge can modify database
- No authorization/role checking

**Required Fix:**
```javascript
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');

router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  // Only authenticated admins can create
});
```

---

## 3. 🔴 No Input Validation

**File:** `server/routes/products.js` (Line 36-51)

**Current Code:**
```javascript
router.post('/', async (req, res) => {
    const product = new Product({
        name: req.body.name,  // No validation
        price: req.body.price, // Could be negative
        // ... direct assignment from request
    });
});
```

**Issues:**
- No sanitization (XSS vulnerability)
- No type checking
- No min/max validation
- SQL/NoSQL injection possible

**Required Fix:**
```javascript
const { body, validationResult } = require('express-validator');

router.post('/', [
  body('name').trim().isLength({ min: 3, max: 100 }).escape(),
  body('price').isFloat({ min: 0.01 }),
  body('category').isIn(['Richard Mille', 'Patek Philippe', 'Rolex']),
  body('image').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // ... safe to proceed
});
```

---

## 4. 🔴 Sensitive Data in Client Code

**File:** `client/src/config/whatsapp.js`

**Current Code:**
```javascript
phoneNumber: '1234567890', // Hardcoded in frontend
```

**Issues:**
- Phone number exposed in client bundle
- Can be easily scraped/abused

**Required Fix:**
```javascript
// Move to environment variable
// .env.local
VITE_WHATSAPP_NUMBER=971501234567

// whatsapp.js
phoneNumber: import.meta.env.VITE_WHATSAPP_NUMBER,
```

---

## 5. 🔴 No Rate Limiting

**File:** `server/index.js`

**Current Code:**
```javascript
// No rate limiting middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
```

**Issues:**
- API can be spammed
- DDoS vulnerability
- Brute force attacks possible

**Required Fix:**
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.'
});

app.use('/api/', limiter);
```

---

## 6. 🔴 CORS Configuration Too Permissive

**File:** `server/index.js` (Line 13)

**Current Code:**
```javascript
app.use(cors()); // Allows ALL origins
```

**Issues:**
- Any website can access your API
- CSRF vulnerability

**Required Fix:**
```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

---

## 7. 🔴 No HTTPS/SSL

**Current State:**
- Running on HTTP (port 5000)
- Credentials sent in plain text

**Required Fix:**
```javascript
// Use HTTPS in production
const https = require('https');
const fs = require('fs');

if (process.env.NODE_ENV === 'production') {
  const options = {
    key: fs.readFileSync('path/to/private.key'),
    cert: fs.readFileSync('path/to/certificate.crt')
  };
  https.createServer(options, app).listen(443);
}
```

---

## 8. 🔴 Database Connection String Exposed

**File:** `server/.env`

**Current Code:**
```env
MONGODB_URI=mongodb://127.0.0.1:27017/watchstore
```

**Issues:**
- No authentication
- Accessible to anyone on network

**Required Fix:**
```env
# Use MongoDB Atlas or secure connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/watchstore?retryWrites=true&w=majority

# Or local with auth
MONGODB_URI=mongodb://admin:securePassword@127.0.0.1:27017/watchstore?authSource=admin
```

---

## 📋 IMPLEMENTATION CHECKLIST

### Immediate (This Week)
- [ ] Remove hardcoded credentials from `AdminLogin.jsx`
- [ ] Create backend authentication system
- [ ] Add JWT token generation and validation
- [ ] Protect all admin routes with auth middleware
- [ ] Add input validation to all POST/PUT routes
- [ ] Configure CORS properly
- [ ] Add rate limiting

### Short Term (Next 2 Weeks)
- [ ] Implement bcrypt password hashing
- [ ] Create User model with roles
- [ ] Add refresh token mechanism
- [ ] Set up HTTPS/SSL certificates
- [ ] Move sensitive config to environment variables
- [ ] Add request logging
- [ ] Implement CSRF protection

### Medium Term (Next Month)
- [ ] Security audit
- [ ] Penetration testing
- [ ] Add helmet.js for security headers
- [ ] Implement API key authentication for mobile apps
- [ ] Add two-factor authentication (2FA)
- [ ] Set up Web Application Firewall (WAF)

---

## 🚨 RISK ASSESSMENT

| Vulnerability | Severity | Exploitability | Impact |
|---------------|----------|----------------|--------|
| Hardcoded Credentials | **CRITICAL** | Very Easy | Full Admin Access |
| No API Auth | **CRITICAL** | Easy | Data Manipulation |
| No Input Validation | **HIGH** | Easy | XSS, Injection |
| No Rate Limiting | **HIGH** | Very Easy | DDoS, Brute Force |
| Open CORS | **MEDIUM** | Easy | CSRF Attacks |
| No HTTPS | **HIGH** | Medium | Man-in-the-Middle |

**Overall Risk Level: 🔴 CRITICAL - DO NOT DEPLOY**

---

## 📚 RESOURCES

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [JWT Authentication Guide](https://jwt.io/introduction)
- [Node.js Security Checklist](https://github.com/goldbergyoni/nodebestpractices#6-security-best-practices)

---

**⚠️ WARNING:** This application is currently vulnerable to multiple security threats. Do not deploy to production or expose to the internet without implementing these fixes.

**Last Updated:** December 18, 2025
