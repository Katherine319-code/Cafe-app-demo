import { motion } from 'framer-motion';
import { LineaCarrito as Linea, useCarrito } from '../../context/CarritoContext';
import { formatearPesos } from '../../utils/formato';
import { ControlCantidad } from '../ui/ControlCantidad';
import './LineaCarrito.css';

/* Una fila del pedido: producto, subtotal y control de cantidad */
export function LineaCarrito({ linea }: { linea: Linea }) {
  const { cambiar } = useCarrito();

  return (
    <motion.li
      layout
      className="linea-carrito"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <span className="linea-carrito__emoji" aria-hidden="true">
        {linea.emoji}
      </span>
      <div className="linea-carrito__info">
        <strong>{linea.name}</strong>
        <small>{formatearPesos(linea.price)} c/u</small>
      </div>
      <span className="linea-carrito__subtotal">{formatearPesos(linea.price * linea.quantity)}</span>
      <ControlCantidad cantidad={linea.quantity} nombre={linea.name} onCambiar={(d) => cambiar(linea.id, d)} />
    </motion.li>
  );
}
