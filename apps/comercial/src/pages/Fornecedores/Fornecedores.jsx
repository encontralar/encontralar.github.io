import { useState } from 'react';
import PageLayout from '../../components/PageLayout';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import './Fornecedores.css';

const initialSuppliers = [
  { id: 1, nome: 'Amazônia Polpas LTDA', cnpj: '12.345.678/0001-90', contato: '(92) 99123-4567', cidade: 'Manaus', produtos: 'Açaí, Cupuaçu' },
  { id: 2, nome: 'Norte Castanhas ME', cnpj: '98.765.432/0001-10', contato: '(92) 98234-5678', cidade: 'Manaus', produtos: 'Castanha do Pará' },
  { id: 3, nome: 'Rio Negro Alimentos', cnpj: '11.222.333/0001-44', contato: '(92) 97345-6789', cidade: 'Iranduba', produtos: 'Farinha, Tapioca' },
  { id: 4, nome: 'Tropical Guaraná SA', cnpj: '55.666.777/0001-88', contato: '(92) 96456-7890', cidade: 'Maués', produtos: 'Guaraná' },
];

export default function Fornecedores() {
  const [showForm, setShowForm] = useState(false);
  const [suppliers] = useState(initialSuppliers);

  return (
    <PageLayout title="Cadastro de Fornecedores">
      <div className="fornecedores">
        <div className="fornecedores-header">
          <p>{suppliers.length} fornecedores cadastrados</p>
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            <FiPlus /> Novo Fornecedor
          </button>
        </div>

        {showForm && (
          <div className="new-order-form">
            <h3>Cadastrar Fornecedor</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Razão Social</label>
                <input placeholder="Nome da empresa" />
              </div>
              <div className="form-group">
                <label>CNPJ</label>
                <input placeholder="00.000.000/0001-00" />
              </div>
              <div className="form-group">
                <label>Contato</label>
                <input placeholder="(92) 00000-0000" />
              </div>
              <div className="form-group">
                <label>Cidade</label>
                <input placeholder="Manaus" />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Produtos fornecidos</label>
                <input placeholder="Ex: Açaí, Cupuaçu, Castanha" />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
              <button className="btn-primary" onClick={() => setShowForm(false)}>Cadastrar</button>
            </div>
          </div>
        )}

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Razão Social</th>
                <th>CNPJ</th>
                <th>Contato</th>
                <th>Cidade</th>
                <th>Produtos</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.nome}</strong></td>
                  <td>{s.cnpj}</td>
                  <td>{s.contato}</td>
                  <td>{s.cidade}</td>
                  <td>{s.produtos}</td>
                  <td className="actions-cell">
                    <button className="icon-btn" title="Editar"><FiEdit2 /></button>
                    <button className="icon-btn danger" title="Excluir"><FiTrash2 /></button>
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
