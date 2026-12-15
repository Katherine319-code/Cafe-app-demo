import Database from 'better-sqlite3';
import { fileURLToPath } from 'node:url';

export const db = new Database(fileURLToPath(new URL('./cafeteria.db', import.meta.url)));

/* ---------- Tabla principal ---------- */
db.exec(`
  CREATE TABLE IF NOT EXISTS pedidos (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha     TEXT    NOT NULL DEFAULT (datetime('now','localtime')),
    nombre    TEXT    NOT NULL,
    email     TEXT    NOT NULL,
    telefono  TEXT    NOT NULL,
    direccion TEXT    NOT NULL,
    notas     TEXT    NOT NULL,
    detalle   TEXT    NOT NULL,
    total     INTEGER NOT NULL
  )
`);

/* ---------- Migración: agrega columnas nuevas a bases de datos viejas ---------- */
const columnas = (db.prepare('PRAGMA table_info(pedidos)').all() as { name: string }[]).map((c) => c.name);

if (!columnas.includes('tipo')) {
  db.exec(`ALTER TABLE pedidos ADD COLUMN tipo TEXT NOT NULL DEFAULT 'domicilio'`);
}
if (!columnas.includes('mesa')) {
  db.exec(`ALTER TABLE pedidos ADD COLUMN mesa INTEGER`);
}
if (!columnas.includes('estado')) {
  db.exec(`ALTER TABLE pedidos ADD COLUMN estado TEXT NOT NULL DEFAULT 'recibido'`);
}
