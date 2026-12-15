import { motion } from 'framer-motion';
import { NUMERO_DE_MESAS } from '../../../shared/config';
import './SelectorMesa.css';

interface SelectorMesaProps {
  valor: number | null;
  onCambiar: (mesa: number) => void;
}

/* Cuadrícula con las mesas del local para elegir la tuya */
export function SelectorMesa({ valor, onCambiar }: SelectorMesaProps) {
  const mesas = Array.from({ length: NUMERO_DE_MESAS }, (_, i) => i + 1);

  return (
    <fieldset className="selector-mesa">
      <legend>¿En qué mesa estás?</legend>
      <div className="selector-mesa__grilla" role="radiogroup" aria-label="Número de mesa">
        {mesas.map((mesa) => {
          const elegida = mesa === valor;
          return (
            <motion.button
              key={mesa}
              type="button"
              role="radio"
              aria-checked={elegida}
              className={`selector-mesa__mesa ${elegida ? 'selector-mesa__mesa--elegida' : ''}`}
              onClick={() => onCambiar(mesa)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
              animate={{ scale: elegida ? 1.08 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <span aria-hidden="true">🪑</span>
              {mesa}
            </motion.button>
          );
        })}
      </div>
    </fieldset>
  );
}
