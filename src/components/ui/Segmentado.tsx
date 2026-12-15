import { motion } from 'framer-motion';
import { ReactNode, useId } from 'react';
import { resorte } from '../../utils/movimiento';
import './Segmentado.css';

export interface OpcionSegmentada<T extends string> {
  valor: T;
  etiqueta: ReactNode;
}

interface SegmentadoProps<T extends string> {
  opciones: OpcionSegmentada<T>[];
  valor: T;
  onCambiar: (valor: T) => void;
  descripcion: string;
  /* "pildoras" permite hacer scroll horizontal en celulares */
  variante?: 'control' | 'pildoras';
}

/* Selector con una "píldora" que se desliza hacia la opción elegida */
export function Segmentado<T extends string>({
  opciones,
  valor,
  onCambiar,
  descripcion,
  variante = 'control',
}: SegmentadoProps<T>) {
  const id = useId();

  return (
    <div className={`segmentado segmentado--${variante}`} role="tablist" aria-label={descripcion}>
      {opciones.map((opcion) => {
        const activa = opcion.valor === valor;
        return (
          <button
            key={opcion.valor}
            type="button"
            role="tab"
            aria-selected={activa}
            className={`segmentado__opcion ${activa ? 'segmentado__opcion--activa' : ''}`}
            onClick={() => onCambiar(opcion.valor)}
          >
            {activa && <motion.span layoutId={`${id}-pildora`} className="segmentado__pildora" transition={resorte} />}
            <span className="segmentado__etiqueta">{opcion.etiqueta}</span>
          </button>
        );
      })}
    </div>
  );
}
