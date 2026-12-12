import { Link } from 'react-router-dom';
import { useCart } from '../cart';
import { money, products } from '../data';

export default function Menu() {
  const { change, items, count, total } = useCart();
  const categories = [...new Set(products.map(p => p.category))];
  return (<div className="leather book">
    <h1>Menú</h1>
    <div className="paper">
      {categories.map(c => (<section key={c}>
        <h2>{c}</h2>
        {products.filter(p => p.category === c).map(p => (
          <div className="row" key={p.id}>
            <div><strong>{p.name}</strong><small>{p.desc}</small></div>
            <span>{money(p.price)}</span>
            <button className="btn" onClick={() => change(p.id, 1)} aria-label={`Agregar ${p.name}`}>
              Agregar{items.find(i => i.id === p.id) ? ` (${items.find(i => i.id === p.id)!.quantity})` : ''}
            </button>
          </div>))}
      </section>))}
    </div>
    {count > 0 && <Link className="btn" to="/pedido">Ir al pedido: {money(total)}</Link>}
  </div>);
}
