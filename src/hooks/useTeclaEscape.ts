import { useEffect } from 'react';

/* Ejecuta una función cuando se presiona Escape (si está activo) */
export function useTeclaEscape(activo: boolean, accion: () => void) {
  useEffect(() => {
    if (!activo) return;
    const escuchar = (e: KeyboardEvent) => e.key === 'Escape' && accion();
    window.addEventListener('keydown', escuchar);
    return () => window.removeEventListener('keydown', escuchar);
  }, [activo, accion]);
}
