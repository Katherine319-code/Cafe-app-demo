import { AnimatePresence, motion } from 'framer-motion';
import { productos } from '../../../shared/catalogo';
import type { FiltroCategoria } from './CategoriasTabs';
import { ProductoTarjeta } from './ProductoTarjeta';
import './ProductosGrilla.css';

/* Muestra los productos de la categoría elegida; al cambiar de categoría se reacomodan con animación */
export function ProductosGrilla({ filtro }: { filtro: FiltroCategoria }) {
  const visibles = productos.filter((p) => filtro === 'Todo' || p.category === filtro);

  return (
    <motion.div layout className="productos-grilla">
      <AnimatePresence mode="popLayout">
        {visibles.map((producto, indice) => (
          <ProductoTarjeta key={producto.id} producto={producto} indice={indice} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
