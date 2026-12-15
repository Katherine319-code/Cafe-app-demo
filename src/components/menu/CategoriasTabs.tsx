import { categorias } from '../../../shared/catalogo';
import type { Categoria } from '../../../shared/types';
import { Segmentado } from '../ui/Segmentado';

export type FiltroCategoria = 'Todo' | Categoria;

interface CategoriasTabsProps {
  valor: FiltroCategoria;
  onCambiar: (valor: FiltroCategoria) => void;
}

export function CategoriasTabs({ valor, onCambiar }: CategoriasTabsProps) {
  const opciones = (['Todo', ...categorias] as FiltroCategoria[]).map((c) => ({ valor: c, etiqueta: c }));

  return <Segmentado opciones={opciones} valor={valor} onCambiar={onCambiar} descripcion="Categorías del menú" variante="pildoras" />;
}
