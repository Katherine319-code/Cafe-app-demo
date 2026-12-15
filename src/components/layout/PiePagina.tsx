import { NOMBRE_NEGOCIO } from '../../../shared/config';
import './PiePagina.css';

export function PiePagina() {
  return (
    <footer className="pie-pagina">
      <p>{NOMBRE_NEGOCIO} · Café y empanadas</p>
    </footer>
  );
}
