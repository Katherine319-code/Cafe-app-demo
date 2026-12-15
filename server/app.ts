import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pedidosRouter } from './routes/pedidos';

export function crearApp() {
  const app = express();
  app.use(express.json({ limit: '10kb' }));

  /* ---------- API ---------- */
  app.use('/api/pedidos', pedidosRouter);

  /* ---------- Después de "npm run build", este mismo servidor entrega la página ---------- */
  const dist = fileURLToPath(new URL('../dist', import.meta.url));
  if (existsSync(dist)) {
    app.use(express.static(dist));
    app.get('/{*ruta}', (_req, res) => res.sendFile('index.html', { root: dist }));
  }

  return app;
}
