import { useState } from 'react';
import PageLayout from '../../components/PageLayout';
import { FiSearch, FiGrid, FiList, FiShoppingCart } from 'react-icons/fi';
import './Catalogo.css';

const products = [
  { id: 1, name: 'Polpa de Açaí 1kg', price: 'R$ 15,00', category: 'Açaí', stock: 420, img: '🫐' },
  { id: 2, name: 'Cacau em amêndoa 1kg', price: 'R$ 24,00', category: 'Cacau', stock: 180, img: '🍫' },
  { id: 3, name: 'Cacauí 1kg', price: 'R$ 20,00', category: 'Cacau', stock: 40, img: '🌿' },
  { id: 4, name: 'Polpa de Cupuaçu 1kg', price: 'R$ 22,30', category: 'Polpas', stock: 160, img: '🍈' },
  { id: 5, name: 'Castanha-do-amazonas 1kg', price: 'R$ 23,00', category: 'Castanhas', stock: 310, img: '🥜' },
  { id: 6, name: 'Tucumã 1kg', price: 'R$ 18,00', category: 'Frutas', stock: 18, img: '🍊' },
  { id: 7, name: 'Mari 1kg', price: 'R$ 12,00', category: 'Frutas', stock: 55, img: '🟡' },
  { id: 8, name: 'Manga (caixa 20kg)', price: 'R$ 60,00', category: 'Frutas', stock: 35, img: '🥭' },
  { id: 9, name: 'Jaca (unidade)', price: 'R$ 15,00', category: 'Frutas', stock: 28, img: '🍈' },
  { id: 10, name: 'Limão (saco 20kg)', price: 'R$ 45,00', category: 'Frutas', stock: 50, img: '🍋' },
  { id: 11, name: 'Gado Nelore x Zebu (cabeça)', price: 'Sob consulta', category: 'Gado', stock: 12, img: '🐂' },
  { id: 12, name: 'Gado Girolando (cabeça)', price: 'Sob consulta', category: 'Gado', stock: 8, img: '🐄' },
];

export default function Catalogo() {
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout title="Catálogo de Produtos">
      <div className="catalogo">
        <div className="catalogo-toolbar">
          <div className="catalogo-search">
            <FiSearch />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar produto ou categoria..."
            />
          </div>
          <div className="view-toggle">
            <button
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => setViewMode('grid')}
            >
              <FiGrid />
            </button>
            <button
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
            >
              <FiList />
            </button>
          </div>
        </div>

        <div className={`catalogo-products ${viewMode}`}>
          {filtered.map((p) => (
            <div key={p.id} className="product-card">
              <div className="product-emoji">{p.img}</div>
              <div className="product-info">
                <h3>{p.name}</h3>
                <span className="product-category">{p.category}</span>
                <div className="product-footer">
                  <strong className="product-price">{p.price}</strong>
                  <span className="product-stock">Estoque: {p.stock}</span>
                </div>
                <button className="product-order-btn">
                  <FiShoppingCart /> Encomendar
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="catalogo-empty">Nenhum produto encontrado.</div>
        )}
      </div>
    </PageLayout>
  );
}
