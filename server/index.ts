import { crearApp } from './app';

const puerto = Number(process.env.PORT) || 3001;

crearApp().listen(puerto, () => {
  console.log(`API en http://localhost:${puerto}`);
});
