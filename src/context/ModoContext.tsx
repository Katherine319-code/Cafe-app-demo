import { createContext, ReactNode, useContext } from 'react';
import type { TipoPedido } from '../../shared/types';
import { useLocalStorage } from '../hooks/useLocalStorage';

/* Guarda si la persona va a pedir a domicilio o a consumir en el local */
interface ModoValor {
  modo: TipoPedido;
  setModo: (modo: TipoPedido) => void;
}

const Contexto = createContext<ModoValor | null>(null);

export function ModoProvider({ children }: { children: ReactNode }) {
  const [modo, setModo] = useLocalStorage<TipoPedido>('modo-pedido', 'domicilio');
  return <Contexto.Provider value={{ modo, setModo }}>{children}</Contexto.Provider>;
}

export function useModo() {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useModo debe usarse dentro de <ModoProvider>');
  return contexto;
}
