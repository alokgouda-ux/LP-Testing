import { Home, QrCode, History } from 'lucide-react';
import './BottomNav.css';
import { useLocation, useNavigate } from 'react-router-dom';

const navItems = [
  { id: 'home', label: 'Home', icon: Home, path: '/' },
  { id: 'scan', label: 'Scan QR', icon: QrCode, path: '/scan', primary: true },
  { id: 'history', label: 'History', icon: History, path: '/history' },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav__inner">
        {navItems.map(({ id, label, icon: Icon, path, primary }) => (
          <button
            key={id}
            type="button"
            className={`bottom-nav__item ${primary ? 'bottom-nav__item--primary' : ''} ${location.pathname === path ? 'bottom-nav__item--active' : ''}`}
            onClick={() => navigate(path)}
            aria-current={location.pathname === path ? 'page' : undefined}
          >
            {primary ? (
              <span className="bottom-nav__scan-btn">
                <Icon size={28} strokeWidth={2} />
              </span>
            ) : (
              <Icon size={24} strokeWidth={2} />
            )}
            <span className="bottom-nav__label">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
