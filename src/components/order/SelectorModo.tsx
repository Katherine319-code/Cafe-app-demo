import type { TipoPedido } from '../../../shared/types';
import { useModo } from '../../context/ModoContext';
import { Segmentado } from '../ui/Segmentado';

/* Cambia entre "A domicilio" y "En el local" */
export function SelectorModo() {
  const { modo, setModo } = useModo();

  return (
    <Segmentado<TipoPedido>
      descripcion="¿Cómo quieres tu pedido?"
      valor={modo}
      onCambiar={setModo}
      opciones={[
        { valor: 'domicilio', etiqueta: <>🛵 A domicilio</> },
        { valor: 'local', etiqueta: <>🍽️ En el local</> },
      ]}
    />
  );
}
