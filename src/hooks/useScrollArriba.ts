import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* Sube al inicio de la página cada vez que cambia la ruta */
export function useScrollArriba() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
}
