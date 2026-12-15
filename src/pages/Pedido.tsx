import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineaCarrito } from '../components/cart/LineaCarrito';
import { ResumenTotal } from '../components/cart/ResumenTotal';
import { DatosDomicilio, FormularioDomicilio } from '../components/order/FormularioDomicilio';
import { DatosLocal, FormularioLocal } from '../components/order/FormularioLocal';
import { SelectorModo } from '../components/order/SelectorModo';
import { BotonEnlace } from '../components/ui/Boton';
import { TarjetaVidrio } from '../components/ui/TarjetaVidrio';
import { useCarrito } from '../context/CarritoContext';
import { useModo } from '../context/ModoContext';
import { crearPedido } from '../services/api';
import type { PedidoPayload } from '../../shared/types';
import './Pedido.css';

export interface EstadoConfirmacion {
  id: number;
  tipo: PedidoPayload['tipo'];
  mesa?: number;
  nombre: string;
}

export default function Pedido() {
  const { items, vaciar } = useCarrito();
  const { modo } = useModo();
  const navegar = useNavigate();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  const lineasPedido = items.map((i) => ({ id: i.id, quantity: i.quantity }));

  async function enviar(pedido: PedidoPayload) {
    setEnviando(true);
    setError('');
    try {
      const { id } = await crearPedido(pedido);
      vaciar();
      const estado: EstadoConfirmacion = {
        id,
        tipo: pedido.tipo,
        mesa: pedido.tipo === 'local' ? pedido.mesa : undefined,
        nombre: pedido.nombre,
      };
      navegar('/confirmacion', { state: estado, replace: true });
    } catch {
      setError('No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.');
      setEnviando(false);
    }
  }

  const enviarDomicilio = (datos: DatosDomicilio) => enviar({ tipo: 'domicilio', ...datos, items: lineasPedido });
  const enviarLocal = (datos: DatosLocal) => enviar({ tipo: 'local', ...datos, items: lineasPedido });

  if (items.length === 0) {
    return (
      <TarjetaVidrio className="pedido__vacio" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
        <span aria-hidden="true">☕</span>
        <h1>Tu pedido está vacío</h1>
        <p className="texto-suave">Agrega algo rico del menú para empezar.</p>
        <BotonEnlace to="/menu" variante="secundario" grande>
          Ver el menú
        </BotonEnlace>
      </TarjetaVidrio>
    );
  }

  return (
    <>
      <div className="pagina__encabezado">
        <h1>Tu pedido</h1>
        <SelectorModo />
      </div>

      <div className="pedido__columnas">
        <TarjetaVidrio>
          <h2>Resumen</h2>
          <ul className="pedido__lista">
            <AnimatePresence initial={false}>
              {items.map((linea) => (
                <LineaCarrito key={linea.id} linea={linea} />
              ))}
            </AnimatePresence>
          </ul>
          <ResumenTotal />
        </TarjetaVidrio>

        <TarjetaVidrio>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={modo}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
            >
              {modo === 'domicilio' ? (
                <FormularioDomicilio enviando={enviando} error={error} onEnviar={enviarDomicilio} />
              ) : (
                <FormularioLocal enviando={enviando} error={error} onEnviar={enviarLocal} />
              )}
            </motion.div>
          </AnimatePresence>
        </TarjetaVidrio>
      </div>
    </>
  );
}
