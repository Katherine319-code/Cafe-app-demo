import { NUMERO_DE_MESAS } from '../shared/config';
import { buscarProducto } from '../shared/catalogo';

/* Limpia un texto: lo recorta y limita su largo */
export const texto = (valor: unknown, maximo = 300): string =>
  typeof valor === 'string' ? valor.trim().slice(0, maximo) : '';

export const esCorreoValido = (correo: string) => /^\S+@\S+\.\S+$/.test(correo);
export const esTelefonoValido = (telefono: string) => /^[0-9+ ]{7,15}$/.test(telefono);
export const esMesaValida = (mesa: unknown): mesa is number =>
  Number.isInteger(mesa) && (mesa as number) >= 1 && (mesa as number) <= NUMERO_DE_MESAS;

export interface LineaValidada {
  name: string;
  price: number;
  quantity: number;
}

/* Valida los productos y toma los precios del servidor.
   Devuelve null si algo no cuadra. */
export function validarItems(entrada: unknown): LineaValidada[] | null {
  if (!Array.isArray(entrada) || entrada.length === 0) return null;

  const lineas: LineaValidada[] = [];
  for (const item of entrada.slice(0, 50)) {
    const producto = buscarProducto(item?.id);
    const cantidadOk = Number.isInteger(item?.quantity) && item.quantity >= 1 && item.quantity <= 100;
    if (!producto || !cantidadOk) return null;
    lineas.push({ name: producto.name, price: producto.price, quantity: item.quantity });
  }
  return lineas;
}

export const resumirDetalle = (lineas: LineaValidada[]) =>
  lineas.map((l) => `${l.quantity} x ${l.name}`).join(', ');

export const calcularTotal = (lineas: LineaValidada[]) =>
  lineas.reduce((suma, l) => suma + l.price * l.quantity, 0);
