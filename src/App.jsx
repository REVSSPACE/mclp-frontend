import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { useState, useEffect, createContext, useContext } from 'react';
import { authService } from './services/authService';

// Import mobile components
import BottomNav from './components/BottomNav';
import MobileHeader from './components/MobileHeader';

// Import mobile CSS
import './assets/styles/mobile.css';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewProjects from './pages/NewProjects';
import HandlingProjects from './pages/HandlingProjects';
import TempHold from './pages/TempHold';
import Completed from './pages/Completed';
import Accounts from './pages/Accounts';
import Documents from './pages/Documents';
import Profile from './pages/Profile';

// Create Auth Context
const AuthContext = createContext(null);

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Auth Provider Component
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = authService.getUser();
    setUser(savedUser);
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

  const value = {
    user,
    loading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Private Route Component
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Sidebar Component
const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const NavLink = ({ to, icon, children }) => {
    const isActive = location.pathname === to;
    
    return (
      <Link
        to={to}
        className={`nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="icon">{icon}</span>
        <span>{children}</span>
      </Link>
    );
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>MCLP</h2>
        <p className="tagline">Land Management System</p>
      </div>
      <div className="user-info">
        <div className="user-avatar">
          {user?.username?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="user-details">
          <div className="name">{user?.username || 'User'}</div>
          <div className="role">Administrator</div>
        </div>
      </div>
      <nav className="nav">
        <div className="nav-section-title">Main</div>
        <NavLink to="/" icon="📊">Dashboard</NavLink>

        <div className="nav-section-title">Projects</div>
        <NavLink to="/new-projects" icon="🆕">New Projects</NavLink>
        <NavLink to="/handling-projects" icon="⚡">Handling Projects</NavLink>
        <NavLink to="/temp-hold" icon="⏸️">Temp. Hold</NavLink>
        <NavLink to="/completed" icon="✅">Completed</NavLink>

        <div className="nav-section-title">Management</div>
        <NavLink to="/accounts" icon="💰">Accounts</NavLink>
        <NavLink to="/documents" icon="📄">Documents</NavLink>
      </nav>
      <button className="btn logout-btn" onClick={logout}>
        Sign Out
      </button>
    </aside>
  );
};

// Layout Component
const Layout = ({ children }) => {
  const location = useLocation();
  
  const pageInfo = {
    '/': { title: 'Dashboard', subtitle: 'Welcome to MCLP Management System' },
    '/new-projects': { title: 'New Projects', subtitle: 'Create and manage new land projects' },
    '/handling-projects': { title: 'Handling Projects', subtitle: 'Active projects with status tracking' },
    '/temp-hold': { title: 'Temporarily Hold', subtitle: 'Projects on hold' },
    '/completed': { title: 'Completed Projects', subtitle: 'Successfully delivered projects' },
    '/accounts': { title: 'Accounts', subtitle: 'Financial records and transactions' },
    '/documents': { title: 'Important Documents', subtitle: 'Document repository' },
    '/profile': { title: 'Profile', subtitle: 'Manage your account' }
  };
  
  const currentPage = pageInfo[location.pathname] || pageInfo['/'];
  
  return (
    <>
      {/* Desktop Layout */}
      <div className="dashboard">
        <Sidebar />
        <main className="main-content">
          <div className="header">
            <div className="header-top">
              <div>
                <h1>{currentPage.title}</h1>
                <div className="header-subtitle">{currentPage.subtitle}</div>
              </div>
            </div>
          </div>
          <div className="content">
            {children}
          </div>
        </main>
      </div>
      
      {/* Mobile Layout */}
      <MobileHeader title={currentPage.title} />
      <BottomNav />
    </>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route 
            path="/login" 
            element={
              localStorage.getItem('token') ? 
                <Navigate to="/" replace /> : 
                <Login />
            } 
          />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout><Dashboard /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/new-projects"
            element={
              <PrivateRoute>
                <Layout><NewProjects /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/handling-projects"
            element={
              <PrivateRoute>
                <Layout><HandlingProjects /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/temp-hold"
            element={
              <PrivateRoute>
                <Layout><TempHold /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/completed"
            element={
              <PrivateRoute>
                <Layout><Completed /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/accounts"
            element={
              <PrivateRoute>
                <Layout><Accounts /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/documents"
            element={
              <PrivateRoute>
                <Layout><Documents /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Layout><Profile /></Layout>
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;