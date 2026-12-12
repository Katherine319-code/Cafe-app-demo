import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { products } from '../src/data';
import { db } from './db';

const app = express();
app.use(express.json({ limit: '10kb' }));

const text = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 300) : '');

app.post('/api/pedidos', (req, res) => {
  const body = req.body ?? {};
  const c = {
    nombre: text(body.nombre), email: text(body.email), telefono: text(body.telefono),
    direccion: text(body.direccion), notas: text(body.notas),
  };
  // Los precios se toman del servidor, nunca del navegador.
  const items: { name: string; price: number; quantity: number }[] = [];
  for (const i of Array.isArray(body.items) ? body.items.slice(0, 50) : []) {
    const p = products.find(x => x.id === i?.id);
    if (!p || !Number.isInteger(i.quantity) || i.quantity < 1 || i.quantity > 100) {
      return res.status(400).json({ error: 'Revisa los productos del pedido.' });
    }
    items.push({ name: p.name, price: p.price, quantity: i.quantity });
  }
  if (c.nombre.length < 3 || !/^\S+@\S+\.\S+$/.test(c.email) || !/^[0-9+ ]{7,15}$/.test(c.telefono) || c.direccion.length < 5 || !items.length) {
    return res.status(400).json({ error: 'Revisa tus datos.' });
  }
  const total = items.reduce((a, i) => a + i.price * i.quantity, 0);
  const { lastInsertRowid } = db
    .prepare(`INSERT INTO pedidos (nombre,email,telefono,direccion,notas,detalle,total)
              VALUES (@nombre,@email,@telefono,@direccion,@notas,@detalle,@total)`)
    .run({ ...c, detalle: items.map(i => `${i.quantity} x ${i.name}`).join(', '), total });
  res.status(201).json({ id: Number(lastInsertRowid) });
});

// Después de "npm run build", este mismo servidor entrega la página.
const dist = fileURLToPath(new URL('../dist', import.meta.url));
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get('/{*ruta}', (_req, res) => res.sendFile('index.html', { root: dist }));
}

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`API en http://localhost:${port}`));
