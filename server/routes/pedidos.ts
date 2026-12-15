import { Router } from 'express';
import { db } from '../db';
import {
  calcularTotal,
  esCorreoValido,
  esMesaValida,
  esTelefonoValido,
  resumirDetalle,
  texto,
  validarItems,
} from '../validation';

export const pedidosRouter = Router();

const insertar = db.prepare(`
  INSERT INTO pedidos (tipo, mesa, nombre, email, telefono, direccion, notas, detalle, total)
  VALUES (@tipo, @mesa, @nombre, @email, @telefono, @direccion, @notas, @detalle, @total)
`);

pedidosRouter.post('/', (req, res) => {
  const cuerpo = req.body ?? {};
  const tipo = cuerpo.tipo === 'local' ? 'local' : 'domicilio';

  const lineas = validarItems(cuerpo.items);
  if (!lineas) {
    return res.status(400).json({ error: 'Revisa los productos del pedido.' });
  }

  const nombre = texto(cuerpo.nombre);
  const notas = texto(cuerpo.notas);

  /* ---------- Pedido para consumir en el local ---------- */
  if (tipo === 'local') {
    if (nombre.length < 2 || !esMesaValida(cuerpo.mesa)) {
      return res.status(400).json({ error: 'Revisa tu nombre y el número de mesa.' });
    }
    const { lastInsertRowid } = insertar.run({
      tipo,
      mesa: cuerpo.mesa,
      nombre,
      email: '',
      telefono: '',
      direccion: '',
      notas,
      detalle: resumirDetalle(lineas),
      total: calcularTotal(lineas),
    });
    return res.status(201).json({ id: Number(lastInsertRowid) });
  }

  /* ---------- Pedido a domicilio ---------- */
  const email = texto(cuerpo.email);
  const telefono = texto(cuerpo.telefono);
  const direccion = texto(cuerpo.direccion);

  if (nombre.length < 3 || !esCorreoValido(email) || !esTelefonoValido(telefono) || direccion.length < 5) {
    return res.status(400).json({ error: 'Revisa tus datos.' });
  }

  const { lastInsertRowid } = insertar.run({
    tipo,
    mesa: null,
    nombre,
    email,
    telefono,
    direccion,
    notas,
    detalle: resumirDetalle(lineas),
    total: calcularTotal(lineas),
  });
  res.status(201).json({ id: Number(lastInsertRowid) });
});
