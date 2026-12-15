import type { Transition, Variants } from 'framer-motion';

/* ============================================================
   Animaciones reutilizables (Framer Motion)
   ============================================================ */

const curvaSuave: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const resorte: Transition = { type: 'spring', stiffness: 380, damping: 30 };
export const resorteBlando: Transition = { type: 'spring', stiffness: 220, damping: 24 };

/* Un elemento que sube suavemente mientras aparece.
   Usa la prop "custom" para escalonar (custom={indice}). */
export const aparecerArriba: Variants = {
  oculto: { opacity: 0, y: 28 },
  visible: (indice: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: indice * 0.07, duration: 0.55, ease: curvaSuave },
  }),
};

/* Contenedor que hace aparecer a sus hijos uno tras otro */
export const contenedorEscalonado: Variants = {
  oculto: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/* Transición entre páginas */
export const transicionPagina: Variants = {
  entrada: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.45, ease: curvaSuave } },
  salida: { opacity: 0, y: -16, filter: 'blur(6px)', transition: { duration: 0.25 } },
};
