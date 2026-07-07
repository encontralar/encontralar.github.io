import PageLayout from '../../components/PageLayout';
import { FiTruck, FiCheckCircle, FiClock, FiAlertTriangle } from 'react-icons/fi';
import './Entregas.css';

const deliveries = [
  { id: 'ENT-001', pedido: '#2041', motorista: 'Pedro Souza', destino: 'Manaus Centro', status: 'Em rota', saida: '26/03 08:00', previsao: '27/03 14:00' },
  { id: 'ENT-002', pedido: '#2040', motorista: 'Rafael Lima', destino: 'Manaus Zona Norte', status: 'Aguardando', saida: '—', previsao: '28/03' },
  { id: 'ENT-003', pedido: '#2039', motorista: 'Pedro Souza', destino: 'Manaus Zona Sul', status: 'Entregue', saida: '24/03 07:00', previsao: '—' },
  { id: 'ENT-004', pedido: '#2037', motorista: 'Marcos Ferreira', destino: 'Manaus Compensa', status: 'Entregue', saida: '23/03 09:00', previsao: '—' },
];

function statusIcon(status) {
  switch (status) {
    case 'Em rota': return <FiTruck />;
    case 'Entregue': return <FiCheckCircle />;
    case 'Aguardando': return <FiClock />;
    default: return <FiAlertTriangle />;
  }
}

function statusBadge(status) {
  switch (status) {
    case 'Em rota': return 'badge-info';
    case 'Entregue': return 'badge-success';
    case 'Aguardando': return 'badge-warning';
    default: return 'badge-danger';
  }
}

export default function Entregas() {
  return (
    <PageLayout title="Sistema de Entrega">
      <div className="entregas">
        <div className="delivery-stats">
          <div className="delivery-stat">
            <FiTruck className="stat-icon-inline blue" />
            <div>
              <strong>2</strong>
              <span>Em rota</span>
            </div>
          </div>
          <div className="delivery-stat">
            <FiClock className="stat-icon-inline orange" />
            <div>
              <strong>1</strong>
              <span>Aguardando</span>
            </div>
          </div>
          <div className="delivery-stat">
            <FiCheckCircle className="stat-icon-inline green" />
            <div>
              <strong>2</strong>
              <span>Entregues hoje</span>
            </div>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Entrega</th>
                <th>Pedido</th>
                <th>Motorista</th>
                <th>Destino</th>
                <th>Status</th>
                <th>Saída</th>
                <th>Previsão</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.map((d) => (
                <tr key={d.id}>
                  <td><strong>{d.id}</strong></td>
                  <td>{d.pedido}</td>
                  <td>{d.motorista}</td>
                  <td>{d.destino}</td>
                  <td>
                    <span className={`badge ${statusBadge(d.status)}`}>
                      {statusIcon(d.status)} {d.status}
                    </span>
                  </td>
                  <td>{d.saida}</td>
                  <td>{d.previsao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="delivery-info">
          <FiAlertTriangle />
          <p><strong>Prazo padrão:</strong> 48h + tempo de operação. Entregas não são realizadas aos domingos.</p>
        </div>
      </div>
    </PageLayout>
  );
}
