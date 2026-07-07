import { useState } from 'react';
import PageLayout from '../../components/PageLayout';
import { FiFileText, FiCopy, FiCheck } from 'react-icons/fi';
import './Pagamento.css';

const invoices = [
  { id: 'BOL-001', cliente: 'Maria Silva', pedido: '#2041', valor: 'R$ 1.250,00', vencimento: '29/03/2026', status: 'Pendente' },
  { id: 'BOL-002', cliente: 'João Santos', pedido: '#2040', valor: 'R$ 890,00', vencimento: '30/03/2026', status: 'Pendente' },
  { id: 'BOL-003', cliente: 'Ana Costa', pedido: '#2039', valor: 'R$ 2.100,00', vencimento: '26/03/2026', status: 'Pago' },
  { id: 'BOL-004', cliente: 'Carlos Oliveira', pedido: '#2038', valor: 'R$ 560,00', vencimento: '28/03/2026', status: 'Atrasado' },
];

export default function Pagamento() {
  const [showGenerate, setShowGenerate] = useState(false);

  return (
    <PageLayout title="Pagamento — Boletos">
      <div className="pagamento">
        <div className="pagamento-header">
          <div>
            <p className="pagamento-subtitle">Geração e controle de boletos com prazo</p>
          </div>
          <button className="btn-primary" onClick={() => setShowGenerate(!showGenerate)}>
            <FiFileText /> Gerar Boleto
          </button>
        </div>

        {showGenerate && (
          <div className="generate-form">
            <h3>Gerar Novo Boleto</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Cliente</label>
                <select>
                  <option>Selecione o cliente</option>
                  <option>Maria Silva</option>
                  <option>João Santos</option>
                  <option>Carlos Oliveira</option>
                </select>
              </div>
              <div className="form-group">
                <label>Pedido</label>
                <select>
                  <option>Selecione o pedido</option>
                  <option>#2041</option>
                  <option>#2040</option>
                  <option>#2038</option>
                </select>
              </div>
              <div className="form-group">
                <label>Valor</label>
                <input placeholder="R$ 0,00" />
              </div>
              <div className="form-group">
                <label>Prazo (dias)</label>
                <input type="number" defaultValue={7} />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn-secondary" onClick={() => setShowGenerate(false)}>Cancelar</button>
              <button className="btn-primary" onClick={() => setShowGenerate(false)}>Gerar Boleto</button>
            </div>
          </div>
        )}

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Boleto</th>
                <th>Cliente</th>
                <th>Pedido</th>
                <th>Valor</th>
                <th>Vencimento</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td><strong>{inv.id}</strong></td>
                  <td>{inv.cliente}</td>
                  <td>{inv.pedido}</td>
                  <td>{inv.valor}</td>
                  <td>{inv.vencimento}</td>
                  <td>
                    <span className={`badge ${
                      inv.status === 'Pago' ? 'badge-success' :
                      inv.status === 'Atrasado' ? 'badge-danger' : 'badge-warning'
                    }`}>{inv.status}</span>
                  </td>
                  <td>
                    <CopyButton code={`23793.38128 60000.000003 00000.000405 1 ${inv.valor}`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageLayout>
  );
}

function CopyButton({ code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button className="copy-btn" onClick={handleCopy} title="Copiar código do boleto">
      {copied ? <FiCheck /> : <FiCopy />}
    </button>
  );
}
