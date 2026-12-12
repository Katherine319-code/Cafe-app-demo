import { Link } from 'react-router-dom';

export default function Home() {
  return (<>
    <section className="hero">
      <div className="leather patch">
        <h1>Café caliente y empanada recién hecha</h1>
        <p>Pide desde tu casa u oficina y te lo llevamos.</p>
        <Link className="btn" to="/menu">Ver el menú</Link>
      </div>
      <img src="/empanada.jpg" alt="Empanada junto a una taza de café" />
    </section>
    <section className="paper">
      <h2>Cómo pedir</h2>
      <ol><li>Elige tus productos en el menú.</li><li>Escribe tus datos de entrega.</li><li>Envía el pedido y espera nuestra llamada para confirmarlo.</li></ol>
    </section>
  </>);
}
