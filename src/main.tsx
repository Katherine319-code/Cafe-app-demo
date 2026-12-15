import { MotionConfig } from 'framer-motion';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { App } from './app/App';
import { CarritoProvider } from './context/CarritoContext';
import { ModoProvider } from './context/ModoContext';
import { MODO_DEMO } from './utils/modoDemo';
import './styles/index.css';

/* GitHub Pages no sabe de rutas como /menu, por eso en la demo se usa HashRouter (#/menu) */
const Enrutador = MODO_DEMO ? HashRouter : BrowserRouter;

createRoot(document.getElementById('root')!).render(
  /* reducedMotion="user": si la persona pidió menos movimiento en su dispositivo, se respeta */
  <MotionConfig reducedMotion="user">
    <Enrutador>
      <ModoProvider>
        <CarritoProvider>
          <App />
        </CarritoProvider>
      </ModoProvider>
    </Enrutador>
  </MotionConfig>,
);
