import { Navigate, useLocation } from 'react-router-dom';
import { BotonEnlace } from '../components/ui/Boton';
import { TarjetaVidrio } from '../components/ui/TarjetaVidrio';
import type { EstadoConfirmacion } from './Pedido';
import './Confirmacion.css';

export default function Confirmacion() {
  const { state } = useLocation();
  const pedido = state as EstadoConfirmacion | null;

  /* Si alguien entra directo a esta dirección, lo mandamos al inicio */
  if (!pedido) return <Navigate to="/" replace />;

  const nombre = pedido.nombre.split(' ')[0];

  return (
    <TarjetaVidrio
      className="confirmacion"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      <svg className="confirmacion__icono" viewBox="0 0 80 80" aria-hidden="true">
        <circle className="confirmacion__trazo confirmacion__trazo--circulo" cx="40" cy="40" r="34" pathLength={1} />
        <path className="confirmacion__trazo confirmacion__trazo--palomita" d="M24 41 L35 52 L57 29" pathLength={1} />
      </svg>

      <h1>¡Pedido enviado, {nombre}!</h1>
      <p className="confirmacion__numero">Pedido n.º {pedido.id}</p>

      {pedido.tipo === 'local' ? (
        <p>
          Lo llevaremos a la <strong>mesa {pedido.mesa}</strong>. Puedes quedarte tranquilo y disfrutar el lugar.
        </p>
      ) : (
        <p>Te llamaremos para confirmarlo.</p>
      )}

      <BotonEnlace to="/" variante="secundario" grande>
        Volver al inicio
      </BotonEnlace>
    </TarjetaVidrio>
  );
}
