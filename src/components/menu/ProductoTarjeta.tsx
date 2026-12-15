import { AnimatePresence, motion } from 'framer-motion';
import type { Producto } from '../../../shared/types';
import { useCarrito } from '../../context/CarritoContext';
import { formatearPesos } from '../../utils/formato';
import { Boton } from '../ui/Boton';
import { ControlCantidad } from '../ui/ControlCantidad';
import { rutaPublica } from '../../utils/rutas';
import './ProductoTarjeta.css';

interface ProductoTarjetaProps {
  producto: Producto;
  indice: number;
}

export function ProductoTarjeta({ producto, indice }: ProductoTarjetaProps) {
  const { cantidadDe, cambiar } = useCarrito();
  const cantidad = cantidadDe(producto.id);

  return (
    <motion.article
      layout
      className="producto vidrio"
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26, delay: indice * 0.05 }}
      whileHover={{ y: -6 }}
    >
      <div className="producto__imagen">
        {producto.image ? (
          <img src={rutaPublica(producto.image)} alt={producto.name} loading="lazy" />
        ) : (
          <span className="producto__emoji" aria-hidden="true">
            {producto.emoji}
          </span>
        )}
        <span className="producto__precio">{formatearPesos(producto.price)}</span>
      </div>

      <div className="producto__info">
        <h3>{producto.name}</h3>
        <p className="texto-suave">{producto.desc}</p>
      </div>

      <div className="producto__accion">
        <AnimatePresence mode="wait" initial={false}>
          {cantidad === 0 ? (
            <motion.div
              key="agregar"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
            >
              <Boton variante="secundario" onClick={() => cambiar(producto.id, 1)} aria-label={`Agregar ${producto.name}`}>
                Agregar
              </Boton>
            </motion.div>
          ) : (
            <motion.div
              key="cantidad"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
            >
              <ControlCantidad cantidad={cantidad} nombre={producto.name} onCambiar={(d) => cambiar(producto.id, d)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
