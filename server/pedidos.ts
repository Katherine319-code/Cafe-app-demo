import { db } from './db';
console.table(db.prepare('SELECT * FROM pedidos ORDER BY id DESC LIMIT 50').all());
