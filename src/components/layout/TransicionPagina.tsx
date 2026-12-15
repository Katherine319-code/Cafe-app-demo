import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { transicionPagina } from '../../utils/movimiento';

/* Envuelve cada página para que entre y salga con animación */
export function TransicionPagina({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="pagina"
      variants={transicionPagina}
      initial="entrada"
      animate="visible"
      exit="salida"
    >
      {children}
    </motion.div>
  );
}
