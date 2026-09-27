import { useState } from 'react';
import PageLayout from '../../components/PageLayout';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Select from '../../components/Select';
import { 
  FiPlus, FiPackage, FiEdit, FiTrash, FiEye, 
  FiUser, FiDollarSign, FiFileText 
} from 'react-icons/fi';
import './Pedidos.css';

const initialOrders = [
  { id: '#2041', cliente: 'Maria Silva', itens: '50x Produto A', status: 'Em trânsito', data: '25/03/2026', valor: 'R$ 1.250,00' },
  { id: '#2040', cliente: 'João Santos', itens: '20x Produto B', status: 'Preparando', data: '26/03/2026', valor: 'R$ 890,00' },
  { id: '#2039', cliente: 'Ana Costa', itens: '100x Produto C', status: 'Entregue', data: '24/03/2026', valor: 'R$ 2.100,00' },
  { id: '#2038', cliente: 'Carlos Oliveira', itens: '10x Produto D', status: 'Aguardando pagamento', data: '26/03/2026', valor: 'R$ 560,00' },
  { id: '#2037', cliente: 'Fernanda Lima', itens: '30x Produto A + 15x Produto B', status: 'Entregue', data: '23/03/2026', valor: 'R$ 3.450,00' },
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

export default function Pedidos() {
  const [showForm, setShowForm] = useState(false);
  const [orders] = useState(initialOrders);

  return (
    <PageLayout title="Pedidos">
      <div className="pedidos">
        <Card variant="primary" className="pedidos-header">
          <p>{orders.length} pedidos registrados</p>
          <Button 
            variant="primary" 
            icon=<FiPlus /> 
            onClick={() => setShowForm(!showForm)}
          >
            Novo Pedido
          </Button>
        </Card>

        {showForm && (
          <Card className="new-order-form">
            <h3><FiPackage /> Novo Pedido</h3>
            <div className="form-grid">
              <Input
                label="Cliente"
                placeholder="Nome do cliente"
                icon=<FiUser />
              />
              <Input
                label="Itens (quantidade x produto)"
                placeholder="Ex: 50x Açaí Premium 10L"
                icon=<FiPackage />
              />
              <Input
                label="Valor"
                placeholder="R$ 0,00"
                icon=<FiDollarSign />
              />
              <Input
                label="Observações"
                placeholder="Notas sobre o pedido..."
                as="textarea"
                rows={3}
                icon=<FiFileText />
              />
            </div>
            <div className="form-actions">
              <Button 
                variant="secondary" 
                onClick={() => setShowForm(false)}
              >
                Cancelar
              </Button>
              <Button 
                variant="primary" 
                onClick={() => setShowForm(false)}
              >
                Salvar Pedido
              </Button>
            </div>
          </Card>
        )}

        <Card title="Lista de Pedidos" icon=<FiPackage />>
          <div className="table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Pedido</th>
                  <th>Cliente</th>
                  <th>Itens</th>
                  <th>Status</th>
                  <th>Data</th>
                  <th>Valor</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td><strong>{o.id}</strong></td>
                    <td>{o.cliente}</td>
                    <td>{o.itens}</td>
                    <td><span className={`badge ${statusBadge(o.status)}`}>{o.status}</span></td>
                    <td>{o.data}</td>
                    <td><strong>{o.valor}</strong></td>
                    <td>
                      <div className="order-actions">
                        <Button variant="ghost" size="small" icon=<FiEye /> />
                        <Button variant="ghost" size="small" icon=<FiEdit /> />
                        <Button variant="ghost" size="small" icon=<FiTrash /> />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
}
