/* ============================================================
   Tipos compartidos entre el cliente (React) y el servidor (Express)
   ============================================================ */

export type Categoria = 'Café' | 'Bebidas' | 'Para acompañar';

export type TipoPedido = 'domicilio' | 'local';

export interface Producto {
  id: number;
  name: string;
  desc: string;
  price: number;
  category: Categoria;
  emoji: string;
  image?: string;
}

export interface ItemPedido {
  id: number;
  quantity: number;
}

/* Lo que envía el navegador al servidor */
export interface PedidoDomicilioPayload {
  tipo: 'domicilio';
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  notas: string;
  items: ItemPedido[];
}

export interface PedidoLocalPayload {
  tipo: 'local';
  nombre: string;
  mesa: number;
  notas: string;
  items: ItemPedido[];
}

export type PedidoPayload = PedidoDomicilioPayload | PedidoLocalPayload;

/* Lo que responde el servidor al crear un pedido */
export interface PedidoCreado {
  id: number;
}
