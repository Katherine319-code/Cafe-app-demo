import { AnimatePresence, motion } from 'framer-motion';
import './ControlCantidad.css';

interface ControlCantidadProps {
  cantidad: number;
  nombre: string;
  onCambiar: (delta: number) => void;
}

/* Botones − y + con el número animado en el centro */
export function ControlCantidad({ cantidad, nombre, onCambiar }: ControlCantidadProps) {
  return (
    <div className="control-cantidad">
      <motion.button
        type="button"
        whileTap={{ scale: 0.85 }}
        onClick={() => onCambiar(-1)}
        aria-label={`Quitar un ${nombre}`}
      >
        −
      </motion.button>

      <span className="control-cantidad__numero" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={cantidad}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {cantidad}
          </motion.span>
        </AnimatePresence>
      </span>

      <motion.button
        type="button"
        whileTap={{ scale: 0.85 }}
        onClick={() => onCambiar(1)}
        aria-label={`Sumar un ${nombre}`}
      >
        +
      </motion.button>
    </div>
  );
}
