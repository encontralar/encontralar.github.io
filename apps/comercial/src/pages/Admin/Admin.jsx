import PageLayout from '../../components/PageLayout';
import { FiSettings, FiMessageSquare, FiSmartphone, FiZap, FiDatabase, FiShield } from 'react-icons/fi';
import './Admin.css';

export default function Admin() {
  return (
    <PageLayout title="Painel Administrativo">
      <div className="admin">
        <div className="admin-grid">
          <div className="admin-card">
            <div className="admin-card-icon blue"><FiMessageSquare /></div>
            <h3>Automação de Chat</h3>
            <p>Configurar bot de atendimento e secretária eletrônica para WhatsApp.</p>
            <div className="admin-card-status">
              <span className="badge badge-success">Ativo</span>
              <span>WhatsApp conectado</span>
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon green"><FiSmartphone /></div>
            <h3>WhatsApp Business</h3>
            <p>Integração com WhatsApp para automação de atendimento ao cliente.</p>
            <div className="admin-card-status">
              <span className="badge badge-success">Conectado</span>
              <span>(92) 99000-0000</span>
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon orange"><FiZap /></div>
            <h3>Secretária Eletrônica</h3>
            <p>Respostas automáticas fora do horário comercial e mensagens de boas-vindas.</p>
            <div className="admin-card-status">
              <span className="badge badge-success">Ativo</span>
              <span>Seg-Sáb 8h-18h</span>
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon purple"><FiDatabase /></div>
            <h3>QR Code — Produtos</h3>
            <p>Gerar QR codes com informações detalhadas dos produtos para o catálogo.</p>
            <button className="btn-primary" style={{ marginTop: '0.75rem' }}>Gerar QR Codes</button>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon red"><FiShield /></div>
            <h3>Google Catálogo</h3>
            <p>Sincronizar catálogo de produtos com o Google para visibilidade online.</p>
            <div className="admin-card-status">
              <span className="badge badge-warning">Pendente</span>
              <span>Configurar API</span>
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon gray"><FiSettings /></div>
            <h3>Configurações Gerais</h3>
            <p>Gerenciar usuários, permissões, prazos de entrega e regras de negócio.</p>
            <button className="btn-secondary" style={{ marginTop: '0.75rem' }}>Configurar</button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
