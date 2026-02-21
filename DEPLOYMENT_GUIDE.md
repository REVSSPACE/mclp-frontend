# MCLP Land Management System - Complete Deployment Guide

**Developed by Vethraa Ventures Pvt. Ltd.**  
*Business Solutions, Beyond Boundaries*

---

## 📁 Complete Project Structure

```
mclp-project/
├── mclp-backend/              # Node.js + Express + MongoDB
│   ├── models/
│   │   ├── User.js
│   │   ├── File.js
│   │   ├── Account.js
│   │   └── Document.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── files.js
│   │   ├── accounts.js
│   │   └── documents.js
│   ├── middleware/
│   │   └── auth.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── mclp-frontend/             # React + Vite
    ├── public/
    ├── src/
    │   ├── assets/
    │   │   └── styles/
    │   │       └── index.css
    │   ├── components/
    │   │   ├── Layout/
    │   │   │   ├── Sidebar.jsx
    │   │   │   ├── Header.jsx
    │   │   │   └── Layout.jsx
    │   │   ├── Auth/
    │   │   │   └── Login.jsx
    │   │   ├── Files/
    │   │   │   ├── FileCard.jsx
    │   │   │   ├── FileForm.jsx
    │   │   │   └── FileList.jsx
    │   │   ├── Accounts/
    │   │   │   ├── AccountForm.jsx
    │   │   │   └── AccountsTable.jsx
    │   │   └── Common/
    │   │       ├── Button.jsx
    │   │       ├── Modal.jsx
    │   │       └── Loading.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── NewProjects.jsx
    │   │   ├── HandlingProjects.jsx
    │   │   ├── TempHold.jsx
    │   │   ├── Completed.jsx
    │   │   ├── Accounts.jsx
    │   │   └── Documents.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── authService.js
    │   │   ├── fileService.js
    │   │   ├── accountService.js
    │   │   └── documentService.js
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── utils/
    │   │   └── helpers.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── .env
```

---

## 🚀 Step-by-Step Deployment

### STEP 1: Setup Backend

```bash
# 1. Navigate to backend folder
cd mclp-backend

# 2. Install dependencies
npm install

# 3. Setup MongoDB
# - Install MongoDB Community Edition
# - Start MongoDB service
mongod

# 4. Configure .env file
# Edit .env and set:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mclp-land-management
JWT_SECRET=your-strong-secret-key-here
FRONTEND_URL=http://localhost:3000

# 5. Start backend server
npm run dev

# Server will run on http://localhost:5000
```

---

### STEP 2: Setup Frontend

```bash
# 1. Navigate to frontend folder
cd mclp-frontend

# 2. Install dependencies
npm install

# 3. Configure .env file
# Edit .env and set:
VITE_API_URL=http://localhost:5000/api

# 4. Start development server
npm run dev

# Frontend will run on http://localhost:3000
```

---

### STEP 3: Create First User

```bash
# Use Postman or curl to create first admin user:

curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@mclp.com",
    "password": "admin123",
    "fullName": "Admin User"
  }'
```

---

## 📦 Frontend React Components to Create

### 1. `src/App.jsx`
```jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewProjects from './pages/NewProjects';
import HandlingProjects from './pages/HandlingProjects';
import TempHold from './pages/TempHold';
import Completed from './pages/Completed';
import Accounts from './pages/Accounts';
import Documents from './pages/Documents';
import Layout from './components/Layout/Layout';
import { authService } from './services/authService';

function PrivateRoute({ children }) {
  return authService.isAuthenticated() ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="new-projects" element={<NewProjects />} />
            <Route path="handling-projects" element={<HandlingProjects />} />
            <Route path="temp-hold" element={<TempHold />} />
            <Route path="completed" element={<Completed />} />
            <Route path="accounts" element={<Accounts />} />
            <Route path="documents" element={<Documents />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
```

### 2. `src/context/AuthContext.jsx`
```jsx
import { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = authService.getUser();
    setUser(user);
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const data = await authService.login(username, password);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
```

### 3. `src/pages/Login.jsx`
```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(username, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="company-logo">
          <h1>MCLP</h1>
          <p className="tagline">Maincity Land Promoters</p>
          <p className="subline">Premium Land Development & Property Solutions</p>
        </div>
        <div className="designed-by">
          <p>Designed & Developed by</p>
          <h3>Vethraa Ventures Pvt. Ltd.</h3>
          <p className="tagline-small">Business Solutions, Beyond Boundaries</p>
        </div>
      </div>
      <div className="login-right">
        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to access your dashboard</p>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Enter your username"
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
```

### 4. `src/components/Layout/Layout.jsx`
```jsx
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

function Layout() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="main-content">
        <Header />
        <div className="content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
```

### 5. `src/components/Layout/Sidebar.jsx`
```jsx
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>MCLP</h2>
        <p className="tagline">Land Management System</p>
      </div>
      <div className="user-info">
        <div className="user-avatar">{user?.username?.charAt(0).toUpperCase()}</div>
        <div className="user-details">
          <div className="name">{user?.username}</div>
          <div className="role">Administrator</div>
        </div>
      </div>
      <nav className="nav">
        <div className="nav-section-title">Main</div>
        <NavLink to="/" className="nav-item" end>
          <span className="icon">📊</span>
          <span>Dashboard</span>
        </NavLink>

        <div className="nav-section-title">Projects</div>
        <NavLink to="/new-projects" className="nav-item">
          <span className="icon">🆕</span>
          <span>New Projects</span>
        </NavLink>
        <NavLink to="/handling-projects" className="nav-item">
          <span className="icon">⚡</span>
          <span>Handling Projects</span>
        </NavLink>
        <NavLink to="/temp-hold" className="nav-item">
          <span className="icon">⏸️</span>
          <span>Temp. Hold</span>
        </NavLink>
        <NavLink to="/completed" className="nav-item">
          <span className="icon">✅</span>
          <span>Completed</span>
        </NavLink>

        <div className="nav-section-title">Management</div>
        <NavLink to="/accounts" className="nav-item">
          <span className="icon">💰</span>
          <span>Accounts</span>
        </NavLink>
        <NavLink to="/documents" className="nav-item">
          <span className="icon">📄</span>
          <span>Documents</span>
        </NavLink>
      </nav>
      <button className="btn logout-btn" onClick={logout}>
        Sign Out
      </button>
    </aside>
  );
}

export default Sidebar;
```

---

## 🌐 Production Deployment Options

### Option 1: Heroku (Backend) + Vercel (Frontend)

**Backend on Heroku:**
```bash
# 1. Install Heroku CLI
# 2. Login to Heroku
heroku login

# 3. Create Heroku app
heroku create mclp-backend

# 4. Add MongoDB addon
heroku addons:create mongolab:sandbox

# 5. Set environment variables
heroku config:set JWT_SECRET=your-production-secret
heroku config:set NODE_ENV=production

# 6. Deploy
git push heroku main
```

**Frontend on Vercel:**
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
cd mclp-frontend
vercel

# 3. Set environment variables in Vercel dashboard
VITE_API_URL=https://mclp-backend.herokuapp.com/api
```

---

### Option 2: Using Supabase (Alternative to MongoDB)

**Backend Setup with Supabase:**

```bash
# 1. Create Supabase project at supabase.com
# 2. Get your Supabase URL and anon key
# 3. Update .env:
SUPABASE_URL=your-project-url
SUPABASE_KEY=your-anon-key

# 4. Replace MongoDB code with Supabase client
npm install @supabase/supabase-js
```

**Supabase Tables to Create:**
- users (id, username, email, password_hash, full_name, role, created_at)
- files (id, user_id, survey_number, district, taluk, village, extent, project_status, file_status, etc.)
- accounts (id, user_id, date, item_name, category, type, credit, debit, created_at)
- documents (id, user_id, file_name, file_path, category, uploaded_at)

---

## 📝 Environment Variables Checklist

### Backend `.env`
```
PORT=5000
NODE_ENV=production
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-very-strong-secret-key
JWT_EXPIRE=30d
FRONTEND_URL=https://yourdomain.com
MAX_FILE_SIZE=10485760
```

### Frontend `.env`
```
VITE_API_URL=https://your-backend-url.com/api
```

---

## ✅ Testing Checklist

- [ ] Backend health check: `curl http://localhost:5000/api/health`
- [ ] Register user: POST `/api/auth/register`
- [ ] Login user: POST `/api/auth/login`
- [ ] Create file: POST `/api/files`
- [ ] Get files: GET `/api/files`
- [ ] Frontend loads without errors
- [ ] Login works
- [ ] Dashboard displays stats
- [ ] Can create new project
- [ ] Can move project to handling
- [ ] Can update handling status
- [ ] Can create account entry
- [ ] Documents upload works

---

## 🔧 Troubleshooting

**MongoDB Connection Error:**
```bash
# Make sure MongoDB is running
mongod
# Or check if service is active
sudo service mongod status
```

**CORS Error:**
```javascript
// In backend server.js, make sure CORS is configured:
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
```

**API Not Found:**
- Check backend is running on port 5000
- Check frontend proxy in vite.config.js
- Verify VITE_API_URL in frontend .env

---

## 📞 Support

**Developed by Vethraa Ventures Pvt. Ltd.**  
For deployment assistance: [contact@vethraaventures.com]

---

## 📄 License

Copyright © 2026 Vethraa Ventures Pvt. Ltd.  
All rights reserved.
