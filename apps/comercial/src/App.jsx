import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard/Dashboard';
import Chat from './pages/Chat/Chat';
import Rastreamento from './pages/Rastreamento/Rastreamento';
import Catalogo from './pages/Catalogo/Catalogo';
import Pedidos from './pages/Pedidos/Pedidos';
import Pagamento from './pages/Pagamento/Pagamento';
import Fornecedores from './pages/Fornecedores/Fornecedores';
import Entregas from './pages/Entregas/Entregas';
import Admin from './pages/Admin/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/rastreamento" element={<Rastreamento />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/pedidos" element={<Pedidos />} />
        <Route path="/pagamento" element={<Pagamento />} />
        <Route path="/fornecedores" element={<Fornecedores />} />
        <Route path="/entregas" element={<Entregas />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
