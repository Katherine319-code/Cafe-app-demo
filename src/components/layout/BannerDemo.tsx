import { MODO_DEMO } from '../../utils/modoDemo';
import './BannerDemo.css';

/* Aviso honesto: en la versión de GitHub Pages no hay servidor */
export function BannerDemo() {
  if (!MODO_DEMO) return null;
  return (
    <p className="banner-demo" role="note">
      Versión de demostración · los pedidos se guardan solo en tu navegador
    </p>
  );
}
