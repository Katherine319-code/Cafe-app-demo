/* Convierte 7000 en "$ 7.000" (pesos colombianos) */
export const formatearPesos = (valor: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor);
