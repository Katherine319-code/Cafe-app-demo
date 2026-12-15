/* Devuelve la ruta correcta de un archivo de la carpeta "public",
   tanto en localhost como cuando la página vive en una subcarpeta (GitHub Pages) */
export const rutaPublica = (ruta: string) => import.meta.env.BASE_URL + ruta.replace(/^\//, '');
