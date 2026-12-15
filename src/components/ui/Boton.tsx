import { HTMLMotionProps, motion } from 'framer-motion';
import { ReactNode } from 'react';
import { Link, LinkProps } from 'react-router-dom';
import './Boton.css';

type Variante = 'principal' | 'secundario' | 'fantasma';

interface BotonProps extends HTMLMotionProps<'button'> {
  variante?: Variante;
  grande?: boolean;
  children: ReactNode;
}

/* Botón con efecto al pasar el mouse y al presionarlo */
export function Boton({ variante = 'principal', grande = false, className = '', children, ...resto }: BotonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      className={`boton boton--${variante} ${grande ? 'boton--grande' : ''} ${className}`}
      {...resto}
    >
      {children}
    </motion.button>
  );
}

interface BotonEnlaceProps extends LinkProps {
  variante?: Variante;
  grande?: boolean;
}

/* Lo mismo, pero como enlace a otra página */
export function BotonEnlace({ variante = 'principal', grande = false, className = '', ...resto }: BotonEnlaceProps) {
  return <Link className={`boton boton--${variante} ${grande ? 'boton--grande' : ''} ${className}`} {...resto} />;
}
