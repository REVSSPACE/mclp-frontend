import { useAuth } from '../App';

function MobileHeader({ title }) {
    const { user } = useAuth();
    
    return (
        <div className="mobile-header">
            <div>
                <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>MCLP</div>
                <div className="mobile-header-title">{title}</div>
            </div>
            <div className="mobile-header-user">
                {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
        </div>
    );
}

export default MobileHeader;