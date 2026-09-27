import { FiBell, FiUser } from 'react-icons/fi';
import './Header.css';

export default function Header({ title }) {
  return (
    <header className="header">
      <h1 className="header-title">{title}</h1>
      <div className="header-actions">
        <button className="header-btn">
          <FiBell />
          <span className="notification-dot" />
        </button>
        <button className="header-btn header-user">
          <FiUser />
          <span>Admin</span>
        </button>
      </div>
    </header>
  );
}
