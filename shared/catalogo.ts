import type { Categoria, Producto } from './types';

/* ============================================================
   Catálogo de productos y precios de ejemplo (COP).
   Cámbialos por los reales. El servidor usa SIEMPRE estos
   precios, nunca los que llegan desde el navegador.
   ============================================================ */

export const categorias: Categoria[] = ['Café', 'Bebidas', 'Para acompañar'];

export const productos: Producto[] = [
  { id: 1, name: 'Tinto', desc: 'Café negro recién colado', price: 2500, category: 'Café', emoji: '☕' },
  { id: 2, name: 'Café americano', desc: 'Espresso alargado con agua', price: 4500, category: 'Café', emoji: '🫖' },
  { id: 3, name: 'Café con leche', desc: 'Suave y cremoso', price: 5000, category: 'Café', emoji: '🥛' },
  { id: 4, name: 'Capuchino', desc: 'Espresso, leche y espuma', price: 7000, category: 'Café', emoji: '☕' },
  { id: 5, name: 'Chocolate caliente', desc: 'Espeso, como en casa', price: 6000, category: 'Bebidas', emoji: '🍫' },
  { id: 6, name: 'Jugo natural', desc: 'Fruta del día', price: 6500, category: 'Bebidas', emoji: '🍊' },
  { id: 7, name: 'Empanada', desc: 'De carne, crocante', price: 3000, category: 'Para acompañar', emoji: '🥟', image: '/empanada.jpg' },
  { id: 8, name: 'Pandebono', desc: 'Horneado cada mañana', price: 2800, category: 'Para acompañar', emoji: '🥯' },
];

export const buscarProducto = (id: number) => productos.find((p) => p.id === id);
