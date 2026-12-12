import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../cart';
import { money } from '../data';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Order() {
  const { items, total, change, clear } = useCart();
  const [status, setStatus] = useState<Status>('idle');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const order = { ...data, items: items.map(i => ({ id: i.id, quantity: i.quantity })) };
    setStatus('sending');
    try {
      const res = await fetch('/api/pedidos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) });
      if (!res.ok) throw new Error();
      clear(); setStatus('sent');
    } catch { setStatus('error'); }
  }

  if (status === 'sent') return <div className="paper"><h1>Pedido enviado</h1><p>Te llamaremos para confirmarlo.</p><Link className="btn" to="/">Volver al inicio</Link></div>;
  if (!items.length) return <div className="paper"><h1>Tu pedido está vacío</h1><Link className="btn" to="/menu">Ver el menú</Link></div>;

  return (<div className="columns">
    <section className="paper">
      <h2>Tu pedido</h2>
      {items.map(i => (<div className="row" key={i.id}>
        <strong>{i.name}</strong><span>{money(i.price * i.quantity)}</span>
        <div className="qty">
          <button className="btn" onClick={() => change(i.id, -1)} aria-label={`Quitar un ${i.name}`}>−</button>
          {i.quantity}
          <button className="btn" onClick={() => change(i.id, 1)} aria-label={`Sumar un ${i.name}`}>+</button>
        </div>
      </div>))}
      <h2>Total: {money(total)}</h2>
    </section>
    <form className="leather" onSubmit={submit}>
      <h2>Datos de entrega</h2>
      <label>Nombre<input name="nombre" autoComplete="name" required minLength={3} /></label>
      <label>Correo<input name="email" type="email" autoComplete="email" required /></label>
      <label>Teléfono<input name="telefono" type="tel" autoComplete="tel" required pattern="[0-9+ ]{7,15}" title="Entre 7 y 15 dígitos" /></label>
      <label>Dirección<input name="direccion" autoComplete="street-address" required minLength={5} /></label>
      <label>Indicaciones (opcional)<textarea name="notas" rows={3} placeholder="Barrio, apartamento, sin azúcar…" /></label>
      <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Enviar pedido'}</button>
      <p role="alert">
        {status === 'error' && 'No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.'}
      </p>
    </form>
  </div>);
}
