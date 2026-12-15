import { HTMLMotionProps, motion } from 'framer-motion';
import { ReactNode } from 'react';
import './TarjetaVidrio.css';

interface TarjetaVidrioProps extends HTMLMotionProps<'section'> {
  children: ReactNode;
}

/* Panel translúcido con desenfoque, la "tarjeta" base de toda la app */
export function TarjetaVidrio({ className = '', children, ...resto }: TarjetaVidrioProps) {
  return (
    <motion.section className={`vidrio tarjeta-vidrio ${className}`} {...resto}>
      {children}
    </motion.section>
  );
}
