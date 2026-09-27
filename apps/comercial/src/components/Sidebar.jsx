import { NavLink } from 'react-router-dom';
import {
  FiMessageSquare,
  FiMapPin,
  FiShoppingBag,
  FiCreditCard,
  FiUsers,
  FiTruck,
  FiSettings,
  FiPackage,
  FiHome,
} from 'react-icons/fi';
import './Sidebar.css';

const links = [
  { to: '/', icon: <FiHome />, label: 'Painel' },
  { to: '/chat', icon: <FiMessageSquare />, label: 'Chat' },
  { to: '/rastreamento', icon: <FiMapPin />, label: 'Rastreamento' },
  { to: '/catalogo', icon: <FiShoppingBag />, label: 'Catálogo' },
  { to: '/pedidos', icon: <FiPackage />, label: 'Pedidos' },
  { to: '/pagamento', icon: <FiCreditCard />, label: 'Pagamento' },
  { to: '/fornecedores', icon: <FiUsers />, label: 'Fornecedores' },
  { to: '/entregas', icon: <FiTruck />, label: 'Entregas' },
  { to: '/admin', icon: <FiSettings />, label: 'Administrativo' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <FiPackage size={28} />
        <span>Nova Canaã</span>
        <small>AgroFlow · CAD Brasília</small>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            end={link.to === '/'}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
