import type { PedidoCreado, PedidoPayload } from '../../shared/types';
import { MODO_DEMO } from '../utils/modoDemo';

const CLAVE_DEMO = 'pedidos-demo';

/* Modo demostración: guarda el pedido en el navegador (no hay servidor) */
async function crearPedidoDemo(pedido: PedidoPayload): Promise<PedidoCreado> {
  await new Promise((resolver) => setTimeout(resolver, 700)); // simula el envío
  let guardados: unknown[] = [];
  try {
    guardados = JSON.parse(localStorage.getItem(CLAVE_DEMO) ?? '[]');
  } catch {
    /* lista vacía */
  }
  const id = guardados.length + 1;
  try {
    localStorage.setItem(CLAVE_DEMO, JSON.stringify([...guardados, { id, fecha: new Date().toISOString(), ...pedido }]));
  } catch {
    /* sin almacenamiento disponible */
  }
  return { id };
}

/* Envía el pedido al servidor Express. Lanza un error si algo falla. */
export async function crearPedido(pedido: PedidoPayload): Promise<PedidoCreado> {
  if (MODO_DEMO) return crearPedidoDemo(pedido);

  const respuesta = await fetch('/api/pedidos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido),
  });

  if (!respuesta.ok) {
    throw new Error('No se pudo enviar el pedido');
  }
  return respuesta.json();
}
