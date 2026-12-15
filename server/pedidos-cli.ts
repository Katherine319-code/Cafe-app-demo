import { db } from './db';

console.table(
  db
    .prepare(
      `SELECT id, fecha, tipo, mesa, nombre, telefono, direccion, detalle, total, estado
       FROM pedidos ORDER BY id DESC LIMIT 50`,
    )
    .all(),
);
