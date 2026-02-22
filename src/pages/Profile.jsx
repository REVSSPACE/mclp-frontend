import { useAuth } from '../App'; // ← Import from App.jsx
import { useNavigate } from 'react-router-dom';

function Profile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    
    const handleLogout = () => {
        logout();
        navigate('/login');
    };
    
    return (
        <div style={{ padding: '1rem' }}>
            <div style={{
                background: 'var(--surface)',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
                marginBottom: '1rem'
            }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    margin: '0 auto 1rem'
                }}>
                    {user?.username?.charAt(0).toUpperCase()}
                </div>
                <h2>{user?.fullName || user?.username}</h2>
                <p style={{ color: 'var(--text-light)' }}>{user?.email}</p>
            </div>
            
            <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '2rem' }}
                onClick={handleLogout}
            >
                Sign Out
            </button>
        </div>
    );
}

export default Profile;