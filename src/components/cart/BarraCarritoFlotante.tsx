import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCarrito } from '../../context/CarritoContext';
import { formatearPesos } from '../../utils/formato';
import './BarraCarritoFlotante.css';

/* Aparece en el menú cuando ya hay productos, para ir directo al pedido */
export function BarraCarritoFlotante() {
  const { count, total } = useCarrito();

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          className="barra-flotante"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        >
          <Link to="/pedido" className="barra-flotante__enlace">
            <span className="barra-flotante__cantidad">{count}</span>
            <span>Ver mi pedido</span>
            <strong>{formatearPesos(total)}</strong>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
