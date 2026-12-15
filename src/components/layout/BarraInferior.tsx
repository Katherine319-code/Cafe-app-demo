import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { useCarrito } from '../../context/CarritoContext';
import './BarraInferior.css';

/* Navegación tipo app para celulares */
export function BarraInferior() {
  const { count } = useCarrito();

  const enlaces = [
    { to: '/', icono: '🏠', etiqueta: 'Inicio' },
    { to: '/menu', icono: '☕', etiqueta: 'Menú' },
    { to: '/pedido', icono: '🧾', etiqueta: 'Pedido', contador: count },
  ];

  return (
    <nav className="barra-inferior vidrio" aria-label="Navegación móvil">
      {enlaces.map((enlace) => (
        <NavLink key={enlace.to} to={enlace.to} end={enlace.to === '/'} className="barra-inferior__enlace">
          {({ isActive }) => (
            <>
              {isActive && <motion.span layoutId="barra-activa" className="barra-inferior__activa" />}
              <span className="barra-inferior__icono" aria-hidden="true">
                {enlace.icono}
              </span>
              <span className="barra-inferior__texto">
                {enlace.etiqueta}
                {enlace.contador ? ` (${enlace.contador})` : ''}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
