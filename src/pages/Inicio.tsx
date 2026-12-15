import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { TipoPedido } from '../../shared/types';
import { TarjetaVidrio } from '../components/ui/TarjetaVidrio';
import { useModo } from '../context/ModoContext';
import { aparecerArriba, contenedorEscalonado } from '../utils/movimiento';
import { rutaPublica } from '../utils/rutas';
import './Inicio.css';

const opciones: { modo: TipoPedido; icono: string; titulo: string; texto: string; pasos: string[] }[] = [
  {
    modo: 'domicilio',
    icono: '🛵',
    titulo: 'Pedir a domicilio',
    texto: 'Te lo llevamos a tu casa u oficina.',
    pasos: ['Elige tus productos en el menú.', 'Escribe tus datos de entrega.', 'Envía el pedido y espera nuestra llamada para confirmarlo.'],
  },
  {
    modo: 'local',
    icono: '🍽️',
    titulo: 'Comer en el local',
    texto: 'Elige tu mesa y pide desde tu celular.',
    pasos: ['Siéntate en la mesa que prefieras.', 'Elige tus productos en el menú.', 'Marca tu número de mesa y nosotros te lo llevamos.'],
  },
];

export default function Inicio() {
  const navegar = useNavigate();
  const { setModo } = useModo();

  const elegir = (modo: TipoPedido) => {
    setModo(modo);
    navegar('/menu');
  };

  return (
    <>
      <TarjetaVidrio
        className="inicio__hero"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <img className="inicio__logo" src={rutaPublica('/logo.jpg')} alt="Logo de Anita’s Home" />
        <div>
          <h1>Café caliente y empanada recién hecha</h1>
          <p className="texto-suave">¿Cómo quieres disfrutarlo hoy?</p>
        </div>
      </TarjetaVidrio>

      <motion.div className="inicio__opciones" variants={contenedorEscalonado} initial="oculto" animate="visible">
        {opciones.map((opcion, i) => (
          <motion.button
            key={opcion.modo}
            type="button"
            className="inicio__opcion vidrio"
            variants={aparecerArriba}
            custom={i + 2}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => elegir(opcion.modo)}
          >
            <span className="inicio__icono" aria-hidden="true">
              {opcion.icono}
            </span>
            <span className="inicio__titulo">{opcion.titulo}</span>
            <span className="texto-suave">{opcion.texto}</span>
            <span className="inicio__flecha" aria-hidden="true">
              Ver el menú →
            </span>
          </motion.button>
        ))}
      </motion.div>

      <motion.div
        className="inicio__pasos"
        variants={contenedorEscalonado}
        initial="oculto"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {opciones.map((opcion) => (
          <TarjetaVidrio key={opcion.modo} variants={aparecerArriba}>
            <h2>Cómo pedir {opcion.modo === 'domicilio' ? 'a domicilio' : 'en el local'}</h2>
            <ol>
              {opcion.pasos.map((paso) => (
                <li key={paso}>{paso}</li>
              ))}
            </ol>
          </TarjetaVidrio>
        ))}
      </motion.div>
    </>
  );
}
