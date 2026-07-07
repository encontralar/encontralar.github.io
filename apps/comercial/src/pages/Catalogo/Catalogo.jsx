import { useState } from 'react';
import PageLayout from '../../components/PageLayout';
import { FiSearch, FiGrid, FiList, FiShoppingCart } from 'react-icons/fi';
import './Catalogo.css';

const products = [
  { id: 1, name: 'Açaí Premium 10L', price: 'R$ 89,90', category: 'Açaí', stock: 120, img: '🫐' },
  { id: 2, name: 'Polpa de Cupuaçu 5kg', price: 'R$ 45,00', category: 'Polpas', stock: 85, img: '🍈' },
  { id: 3, name: 'Castanha do Pará 1kg', price: 'R$ 62,00', category: 'Castanhas', stock: 200, img: '🥜' },
  { id: 4, name: 'Farinha de Mandioca 5kg', price: 'R$ 28,00', category: 'Farinhas', stock: 340, img: '🌾' },
  { id: 5, name: 'Tucumã Descascado 1kg', price: 'R$ 35,00', category: 'Frutas', stock: 60, img: '🍊' },
  { id: 6, name: 'Guaraná em Pó 500g', price: 'R$ 55,00', category: 'Suplementos', stock: 90, img: '☕' },
  { id: 7, name: 'Pimenta de Cheiro kg', price: 'R$ 18,00', category: 'Temperos', stock: 150, img: '🌶️' },
  { id: 8, name: 'Tapioca Granulada 1kg', price: 'R$ 12,00', category: 'Farinhas', stock: 500, img: '⚪' },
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
