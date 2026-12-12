import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import { CartProvider, useCart } from './cart';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Order from './pages/Order';
import './styles.css';

function Layout() {
  const { count } = useCart();
  return (<>
    <header className="leather nav">
      <Link to="/" className="brand"><img src="/logo.jpg" alt="" />Anita’s Home</Link>
      <nav><NavLink to="/">Inicio</NavLink><NavLink to="/menu">Menú</NavLink><NavLink to="/pedido">Pedido ({count})</NavLink></nav>
    </header>
    <main>
      <Routes>
        <Route path="/menu" element={<Menu />} />
        <Route path="/pedido" element={<Order />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </main>
    <footer className="leather">Anita’s Home · Café y empanadas</footer>
  </>);
}
createRoot(document.getElementById('root')!).render(<BrowserRouter><CartProvider><Layout /></CartProvider></BrowserRouter>);
