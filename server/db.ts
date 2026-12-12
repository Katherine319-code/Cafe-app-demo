import Database from 'better-sqlite3';
import { fileURLToPath } from 'node:url';

export const db = new Database(fileURLToPath(new URL('./cafeteria.db', import.meta.url)));
db.exec(`
  CREATE TABLE IF NOT EXISTS pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    nombre TEXT NOT NULL, email TEXT NOT NULL, telefono TEXT NOT NULL,
    direccion TEXT NOT NULL, notas TEXT NOT NULL,
    detalle TEXT NOT NULL, total INTEGER NOT NULL
  )`);
