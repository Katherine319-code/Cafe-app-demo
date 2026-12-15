import './Fondo.css';

/* Imagen del café de fondo, fija, con zoom lento y capa oscura para que se lea el texto */
export function Fondo() {
  return (
    <div className="fondo" aria-hidden="true">
      <div className="fondo__imagen" />
      <div className="fondo__capa" />
    </div>
  );
}
