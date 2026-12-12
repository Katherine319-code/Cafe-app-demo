import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { products } from './data';

type Quantities = Record<number, number>;
function useCartState() {
  const [qty, setQty] = useState<Quantities>(() => {
    try { return JSON.parse(localStorage.getItem('cart') ?? '{}') ?? {}; } catch { return {}; }
  });
  useEffect(() => { try { localStorage.setItem('cart', JSON.stringify(qty)); } catch { /* sin almacenamiento */ } }, [qty]);
  const items = products.filter(p => qty[p.id] > 0).map(p => ({ ...p, quantity: qty[p.id] }));
  return {
    items,
    count: items.reduce((a, i) => a + i.quantity, 0),
    total: items.reduce((a, i) => a + i.price * i.quantity, 0),
    change: (id: number, d: number) => setQty(q => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) + d) })),
    clear: () => setQty({}),
  };
}
const Ctx = createContext<ReturnType<typeof useCartState> | null>(null);
export const CartProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useCartState()}>{children}</Ctx.Provider>;
export const useCart = () => useContext(Ctx)!;
