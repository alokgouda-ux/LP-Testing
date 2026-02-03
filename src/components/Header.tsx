import { Bell, User } from 'lucide-react';
import './Header.css';

export function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <span className="header__logo-mark">S</span>
        <span className="header__logo-text">OWANT</span>
        <span className="header__logo-suffix">ishtey</span>
      </div>
      <div className="header__actions">
        <button type="button" className="header__icon-btn" aria-label="Notifications">
          <Bell size={24} strokeWidth={2} />
        </button>
        <button type="button" className="header__avatar" aria-label="Profile">
          <User size={24} strokeWidth={2} />
        </button>
      </div>
    </header>
  );
}
