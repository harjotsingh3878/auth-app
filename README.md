# Full-Stack Authentication App

A modern full-stack authentication application built with React, Node.js, Express, MongoDB, and JWT. Features secure user registration, login, and protected routes with a beautiful, responsive UI.

## 🚀 Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for secure password storage
- **Protected Routes**: Client-side route protection with React Router
- **User Management**: Register, login, update profile, and change password
- **Modern UI**: Beautiful gradient design with responsive layout
- **Error Handling**: Comprehensive error handling on both client and server
- **Input Validation**: Server-side validation with express-validator
- **Latest Dependencies**: Using the most recent stable versions

## 📋 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Token generation and verification
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

## 📦 Project Structure

```
auth-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   └── PrivateRoute.js
│   │   ├── context/       # Auth context
│   │   │   └── AuthContext.js
│   │   ├── pages/         # Page components
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── services/      # API services
│   │   │   └── authService.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── server/                # Node.js backend
    ├── src/
    │   ├── controllers/   # Route controllers
    │   │   └── authController.js
    │   ├── middleware/    # Custom middleware
    │   │   └── auth.js
    │   ├── models/        # Mongoose models
    │   │   └── User.js
    │   ├── routes/        # API routes
    │   │   └── auth.js
    │   └── index.js       # Server entry point
    ├── .env.example
    └── package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas account)
- npm or yarn

### 1. Clone & Install

```bash
cd auth-app

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd server
cp .env.example .env
```

Update the `.env` file with your values:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/auth-app
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important**: Change `JWT_SECRET` to a secure random string in production!

### 3. Start MongoDB

Make sure MongoDB is running:

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas cloud database
```

### 4. Run the Application

**Terminal 1 - Start the server:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5001
```

**Terminal 2 - Start the client:**
```bash
cd client
npm start
# Client runs on http://localhost:3000
```

## 🔑 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |
| PUT | `/api/auth/updatedetails` | Update user details | Yes |
| PUT | `/api/auth/updatepassword` | Update password | Yes |

### Example Requests

**Register:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login:**
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "jwt_token_here"
  }
}
```

## 🎨 Application Pages

1. **Home** (`/`) - Landing page with feature overview
2. **Login** (`/login`) - User login form
3. **Register** (`/register`) - User registration form
4. **Dashboard** (`/dashboard`) - Protected user dashboard (requires authentication)

## 🔐 Security Features

- **Password Hashing**: Passwords are hashed using bcrypt with salt rounds
- **JWT Tokens**: Secure token-based authentication with expiration
- **Protected Routes**: Client and server-side route protection
- **Input Validation**: Server-side validation for all inputs
- **CORS**: Configured for secure cross-origin requests
- **Environment Variables**: Sensitive data stored in environment variables

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🚀 Deployment

### Server Deployment (Heroku, Railway, Render)

1. Set environment variables in your hosting platform
2. Update `MONGODB_URI` to your production database
3. Set `NODE_ENV=production`
4. Deploy the `server` directory

### Client Deployment (Vercel, Netlify)

1. Build the React app: `npm run build`
2. Update API URL in client (environment variable)
3. Deploy the `client` directory

## 🧪 Testing

**Manual Testing Steps:**

1. **Registration:**
   - Navigate to `/register`
   - Create a new account
   - Verify successful registration and redirect

2. **Login:**
   - Navigate to `/login`
   - Login with credentials
   - Verify token storage and dashboard access

3. **Protected Routes:**
   - Try accessing `/dashboard` without login
   - Verify redirect to login page

4. **Logout:**
   - Click logout button
   - Verify token removal and redirect

## 📝 Available Scripts

### Server
```bash
npm start      # Start production server
npm run dev    # Start development server with nodemon
```

### Client
```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Harjot Singh**
- Full Stack Developer
- Email: harjotsingh538@gmail.com

## 🙏 Acknowledgments

- React team for the amazing library
- Express.js for the web framework
- MongoDB team for the database
- JWT for authentication standard

---

**Note**: This is a learning/demonstration project. For production use, consider adding:
- Email verification
- Password reset functionality
- Rate limiting
- Refresh tokens
- 2FA (Two-Factor Authentication)
- Role-based access control (RBAC)
- Logging and monitoring
- Automated testing
