import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { NOMBRE_NEGOCIO } from '../../../shared/config';
import { useCarrito } from '../../context/CarritoContext';
import { rutaPublica } from '../../utils/rutas';
import './Navbar.css';

const enlaces = [
  { to: '/', etiqueta: 'Inicio' },
  { to: '/menu', etiqueta: 'Menú' },
  { to: '/pedido', etiqueta: 'Pedido' },
];

export function Navbar() {
  const { count, abrirPanel } = useCarrito();

  return (
    <motion.header
      className="navbar vidrio"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.1 }}
    >
      <Link to="/" className="navbar__marca">
        <img src={rutaPublica('/logo.jpg')} alt="" />
        <span>{NOMBRE_NEGOCIO}</span>
      </Link>

      <nav className="navbar__enlaces" aria-label="Principal">
        {enlaces.map((enlace) => (
          <NavLink key={enlace.to} to={enlace.to} end={enlace.to === '/'} className="navbar__enlace">
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="navbar-activo" className="navbar__activo" />}
                <span className="navbar__texto">{enlace.etiqueta}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <motion.button
        type="button"
        className="navbar__carrito"
        onClick={abrirPanel}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.93 }}
        aria-label={`Abrir carrito, ${count} productos`}
      >
        <span aria-hidden="true">🛒</span>
        {count > 0 && (
          <motion.span
            key={count}
            className="navbar__contador"
            initial={{ scale: 1.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            {count}
          </motion.span>
        )}
      </motion.button>
    </motion.header>
  );
}
