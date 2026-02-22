import { useLocation, Link } from 'react-router-dom';
import { 
    MdDashboard, 
    MdFolder, 
    MdAccountBalance, 
    MdPerson 
} from 'react-icons/md';

function BottomNav() {
    const location = useLocation();
    
    const navItems = [
        { path: '/', icon: MdDashboard, label: 'Home' },
        { path: '/new-projects', icon: MdFolder, label: 'Projects' },
        { path: '/accounts', icon: MdAccountBalance, label: 'Accounts' },
        { path: '/profile', icon: MdPerson, label: 'Profile' }
    ];
    
    return (
        <nav className="bottom-nav">
            {navItems.map(item => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                    >
                        <Icon className="bottom-nav-icon" />
                        <span className="bottom-nav-label">{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}

export default BottomNav;