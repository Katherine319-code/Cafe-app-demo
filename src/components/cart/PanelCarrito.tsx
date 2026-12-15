import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarrito } from '../../context/CarritoContext';
import { useTeclaEscape } from '../../hooks/useTeclaEscape';
import { Boton } from '../ui/Boton';
import { LineaCarrito } from './LineaCarrito';
import { ResumenTotal } from './ResumenTotal';
import './PanelCarrito.css';

/* Panel lateral con el resumen rápido del carrito */
export function PanelCarrito() {
  const { items, panelAbierto, cerrarPanel } = useCarrito();
  const navegar = useNavigate();
  const botonCerrar = useRef<HTMLButtonElement>(null);

  useTeclaEscape(panelAbierto, cerrarPanel);

  useEffect(() => {
    if (panelAbierto) botonCerrar.current?.focus();
  }, [panelAbierto]);

  const irAlPedido = () => {
    cerrarPanel();
    navegar('/pedido');
  };

  return (
    <AnimatePresence>
      {panelAbierto && (
        <>
          <motion.div
            className="panel-carrito__fondo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cerrarPanel}
          />

          <motion.aside
            className="panel-carrito"
            role="dialog"
            aria-modal="true"
            aria-label="Tu carrito"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          >
            <header className="panel-carrito__cabecera">
              <h2>Tu pedido</h2>
              <button ref={botonCerrar} type="button" onClick={cerrarPanel} aria-label="Cerrar carrito">
                ✕
              </button>
            </header>

            <div className="panel-carrito__cuerpo">
              {items.length === 0 ? (
                <p className="panel-carrito__vacio">
                  <span aria-hidden="true">☕</span>
                  Aún no has agregado nada.
                </p>
              ) : (
                <ul className="panel-carrito__lista">
                  <AnimatePresence initial={false}>
                    {items.map((linea) => (
                      <LineaCarrito key={linea.id} linea={linea} />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="panel-carrito__pie">
                <ResumenTotal />
                <Boton variante="principal" grande onClick={irAlPedido}>
                  Continuar con el pedido
                </Boton>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
