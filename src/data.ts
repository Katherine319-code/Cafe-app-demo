export interface Product { id: number; name: string; desc: string; price: number; category: 'Café' | 'Bebidas' | 'Para acompañar' }

// Productos y precios de ejemplo (COP): cámbialos por los reales.
export const products: Product[] = [
  { id: 1, name: 'Tinto', desc: 'Café negro recién colado', price: 2500, category: 'Café' },
  { id: 2, name: 'Café americano', desc: 'Espresso alargado con agua', price: 4500, category: 'Café' },
  { id: 3, name: 'Café con leche', desc: 'Suave y cremoso', price: 5000, category: 'Café' },
  { id: 4, name: 'Capuchino', desc: 'Espresso, leche y espuma', price: 7000, category: 'Café' },
  { id: 5, name: 'Chocolate caliente', desc: 'Espeso, como en casa', price: 6000, category: 'Bebidas' },
  { id: 6, name: 'Jugo natural', desc: 'Fruta del día', price: 6500, category: 'Bebidas' },
  { id: 7, name: 'Empanada', desc: 'De carne, crocante', price: 3000, category: 'Para acompañar' },
  { id: 8, name: 'Pandebono', desc: 'Horneado cada mañana', price: 2800, category: 'Para acompañar' },
];

export const money = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
