import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { productos } from '../../shared/catalogo';
import type { Producto } from '../../shared/types';
import { useLocalStorage } from '../hooks/useLocalStorage';

export interface LineaCarrito extends Producto {
  quantity: number;
}

interface CarritoValor {
  items: LineaCarrito[];
  count: number;
  total: number;
  cantidadDe: (id: number) => number;
  cambiar: (id: number, delta: number) => void;
  vaciar: () => void;
  /* Panel lateral del carrito */
  panelAbierto: boolean;
  abrirPanel: () => void;
  cerrarPanel: () => void;
}

const Contexto = createContext<CarritoValor | null>(null);

export function CarritoProvider({ children }: { children: ReactNode }) {
  /* Se guarda como { idProducto: cantidad } con la misma clave de antes ("cart") */
  const [cantidades, setCantidades] = useLocalStorage<Record<number, number>>('cart', {});
  const [panelAbierto, setPanelAbierto] = useState(false);

  const items = useMemo(
    () => productos.filter((p) => cantidades[p.id] > 0).map((p) => ({ ...p, quantity: cantidades[p.id] })),
    [cantidades],
  );

  const cambiar = useCallback(
    (id: number, delta: number) =>
      setCantidades((q) => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) + delta) })),
    [setCantidades],
  );

  const cerrarPanel = useCallback(() => setPanelAbierto(false), []);

  const valor: CarritoValor = {
    items,
    count: items.reduce((suma, i) => suma + i.quantity, 0),
    total: items.reduce((suma, i) => suma + i.price * i.quantity, 0),
    cantidadDe: (id) => cantidades[id] ?? 0,
    cambiar,
    vaciar: () => setCantidades({}),
    panelAbierto,
    abrirPanel: () => setPanelAbierto(true),
    cerrarPanel,
  };

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useCarrito() {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useCarrito debe usarse dentro de <CarritoProvider>');
  return contexto;
}
