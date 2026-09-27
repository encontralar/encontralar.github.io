import PageLayout from '../../components/PageLayout';
import {
  FiMessageSquare,
  FiMapPin,
  FiShoppingBag,
  FiTruck,
  FiPackage,
  FiUsers,
} from 'react-icons/fi';
import './Dashboard.css';

const stats = [
  { icon: <FiMessageSquare />, label: 'Chats Ativos', value: '12', color: 'blue' },
  { icon: <FiPackage />, label: 'Pedidos Hoje', value: '34', color: 'green' },
  { icon: <FiTruck />, label: 'Entregas em Rota', value: '8', color: 'orange' },
  { icon: <FiUsers />, label: 'Fornecedores', value: '15', color: 'purple' },
];

const recentOrders = [
  { id: '#2041', cliente: 'Maria Silva', status: 'Em trânsito', prazo: '48h', valor: 'R$ 1.250,00' },
  { id: '#2040', cliente: 'João Santos', status: 'Preparando', prazo: '48h', valor: 'R$ 890,00' },
  { id: '#2039', cliente: 'Ana Costa', status: 'Entregue', prazo: '—', valor: 'R$ 2.100,00' },
  { id: '#2038', cliente: 'Carlos Oliveira', status: 'Aguardando pagamento', prazo: '48h', valor: 'R$ 560,00' },
];

function statusBadge(status) {
  const map = {
    'Em trânsito': 'badge-info',
    'Preparando': 'badge-warning',
    'Entregue': 'badge-success',
    'Aguardando pagamento': 'badge-danger',
  };
  return map[status] || 'badge-info';
}

export default function Dashboard() {
  return (
    <PageLayout title="Painel Geral">
      <div className="dashboard">
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className={`stat-card stat-${s.color}`}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-content">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-section">
          <h2>Pedidos Recentes</h2>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Pedido</th>
                  <th>Cliente</th>
                  <th>Status</th>
                  <th>Prazo</th>
                  <th>Valor</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td><strong>{o.id}</strong></td>
                    <td>{o.cliente}</td>
                    <td><span className={`badge ${statusBadge(o.status)}`}>{o.status}</span></td>
                    <td>{o.prazo}</td>
                    <td>{o.valor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-info">
          <div className="info-card">
            <FiMapPin />
            <div>
              <strong>Localização</strong>
              <p>Manaus — AM</p>
            </div>
          </div>
          <div className="info-card">
            <FiShoppingBag />
            <div>
              <strong>Prazo de Entrega</strong>
              <p>48h + Tempo de operação (exceto domingos)</p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
