import { BannerDemo } from '../components/layout/BannerDemo';
import { BarraInferior } from '../components/layout/BarraInferior';
import { Fondo } from '../components/layout/Fondo';
import { Navbar } from '../components/layout/Navbar';
import { PiePagina } from '../components/layout/PiePagina';
import { PanelCarrito } from '../components/cart/PanelCarrito';
import { useScrollArriba } from '../hooks/useScrollArriba';
import { RutasAnimadas } from './RutasAnimadas';

export function App() {
  useScrollArriba();

  return (
    <div className="app">
      <BannerDemo />
      <Fondo />
      <Navbar />
      <main className="app__contenido">
        <RutasAnimadas />
      </main>
      <PiePagina />
      <BarraInferior />
      <PanelCarrito />
    </div>
  );
}
