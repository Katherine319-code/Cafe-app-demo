import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { TransicionPagina } from '../components/layout/TransicionPagina';
import Confirmacion from '../pages/Confirmacion';
import Inicio from '../pages/Inicio';
import Menu from '../pages/Menu';
import Pedido from '../pages/Pedido';

/* Todas las rutas de la app; cada página entra y sale con animación */
export function RutasAnimadas() {
  const ubicacion = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={ubicacion} key={ubicacion.pathname}>
        <Route path="/menu" element={<TransicionPagina><Menu /></TransicionPagina>} />
        <Route path="/pedido" element={<TransicionPagina><Pedido /></TransicionPagina>} />
        <Route path="/confirmacion" element={<TransicionPagina><Confirmacion /></TransicionPagina>} />
        <Route path="*" element={<TransicionPagina><Inicio /></TransicionPagina>} />
      </Routes>
    </AnimatePresence>
  );
}
