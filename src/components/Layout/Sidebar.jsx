import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
// import "./Sidebar.css";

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