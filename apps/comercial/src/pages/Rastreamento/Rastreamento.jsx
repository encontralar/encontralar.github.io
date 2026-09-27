import { useState } from 'react';
import PageLayout from '../../components/PageLayout';
import { FiSearch, FiMapPin, FiPackage, FiCheckCircle, FiTruck, FiClock } from 'react-icons/fi';
import './Rastreamento.css';

const mockTracking = {
  '#2041': {
    cliente: 'Maria Silva',
    produto: '50x Caixas — Produto A',
    status: 'Em trânsito',
    steps: [
      { label: 'Pedido recebido', done: true, time: '25/03 — 10:00' },
      { label: 'Pagamento confirmado', done: true, time: '25/03 — 10:30' },
      { label: 'Em separação', done: true, time: '25/03 — 14:00' },
      { label: 'Saiu para entrega', done: true, time: '26/03 — 08:00' },
      { label: 'Entregue', done: false, time: 'Previsão: 27/03' },
    ],
  },
  '#2040': {
    cliente: 'João Santos',
    produto: '20x Caixas — Produto B',
    status: 'Preparando',
    steps: [
      { label: 'Pedido recebido', done: true, time: '26/03 — 09:00' },
      { label: 'Pagamento confirmado', done: true, time: '26/03 — 09:15' },
      { label: 'Em separação', done: false, time: 'Previsão: 26/03' },
      { label: 'Saiu para entrega', done: false, time: '—' },
      { label: 'Entregue', done: false, time: '—' },
    ],
  },
};

export default function Rastreamento() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    const key = code.startsWith('#') ? code : `#${code}`;
    setResult(mockTracking[key] || 'not_found');
  };

  return (
    <PageLayout title="Rastreamento de Produto">
      <div className="tracking-page">
        <div className="tracking-search">
          <FiSearch />
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Digite o código do pedido (ex: #2041)"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>Rastrear</button>
        </div>

        {result === 'not_found' && (
          <div className="tracking-empty">
            <FiPackage size={48} />
            <p>Pedido não encontrado. Verifique o código e tente novamente.</p>
          </div>
        )}

        {result && result !== 'not_found' && (
          <div className="tracking-result">
            <div className="tracking-header">
              <div>
                <h3>{code.startsWith('#') ? code : `#${code}`}</h3>
                <p>{result.cliente} — {result.produto}</p>
              </div>
              <span className={`badge ${result.status === 'Entregue' ? 'badge-success' : 'badge-info'}`}>
                {result.status}
              </span>
            </div>

            <div className="tracking-timeline">
              {result.steps.map((step, i) => (
                <div key={i} className={`timeline-step ${step.done ? 'done' : ''}`}>
                  <div className="step-dot">
                    {step.done ? <FiCheckCircle /> : <FiClock />}
                  </div>
                  <div className="step-content">
                    <strong>{step.label}</strong>
                    <span>{step.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!result && (
          <div className="tracking-empty">
            <FiMapPin size={48} />
            <h3>Rastreie seu pedido</h3>
            <p>Digite o código do pedido para acompanhar a entrega em tempo real.</p>
            <p className="tracking-hint">Prazo padrão: 48h + tempo de operação (exceto domingos)</p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
