import { useState } from 'react';
import { BarraCarritoFlotante } from '../components/cart/BarraCarritoFlotante';
import { CategoriasTabs, FiltroCategoria } from '../components/menu/CategoriasTabs';
import { ProductosGrilla } from '../components/menu/ProductosGrilla';
import { SelectorModo } from '../components/order/SelectorModo';
import { useModo } from '../context/ModoContext';

export default function Menu() {
  const [filtro, setFiltro] = useState<FiltroCategoria>('Todo');
  const { modo } = useModo();

  return (
    <>
      <div className="pagina__encabezado">
        <div>
          <h1>Menú</h1>
          <p>{modo === 'domicilio' ? 'Pide y te lo llevamos a donde estés.' : 'Elige lo que se te antoje y te lo llevamos a tu mesa.'}</p>
        </div>
        <SelectorModo />
      </div>

      <CategoriasTabs valor={filtro} onCambiar={setFiltro} />
      <ProductosGrilla filtro={filtro} />
      <BarraCarritoFlotante />
    </>
  );
}
