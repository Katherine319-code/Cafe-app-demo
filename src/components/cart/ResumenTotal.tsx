import { useCarrito } from '../../context/CarritoContext';
import { formatearPesos } from '../../utils/formato';
import './ResumenTotal.css';

export function ResumenTotal() {
  const { total, count } = useCarrito();

  return (
    <div className="resumen-total">
      <span>
        Total ({count} {count === 1 ? 'producto' : 'productos'})
      </span>
      <strong>{formatearPesos(total)}</strong>
    </div>
  );
}
