# Anita's Home

Pedidos a domicilio **y** para consumir en el local.
React + TypeScript (Vite), Express y SQLite.

    npm install
    npm run dev       # página en http://localhost:5173 y API en el puerto 3001
    npm run pedidos   # ver los últimos pedidos (incluye tipo y mesa)

Producción: `npm run build` y luego `npm start` (http://localhost:3001).
La base de datos se crea sola en `server/cafeteria.db` y no se sube a GitHub.
Si ya tenías una base de datos de la versión anterior, copia tu `cafeteria.db` a la carpeta `server/`:
se actualiza sola y conserva tus pedidos viejos.

## Cómo está organizado

    shared/            Lo que usan cliente y servidor
      catalogo.ts        Productos y precios  ← aquí cambias el menú
      config.ts          Nombre del negocio y número de mesas
      types.ts           Tipos de TypeScript
    server/            Express + SQLite
      routes/pedidos.ts  POST /api/pedidos (domicilio o local)
      validation.ts      Validaciones y precios tomados del servidor
      db.ts              Tablas y migración automática
    src/
      app/               App y rutas animadas
      pages/             Inicio, Menu, Pedido, Confirmacion
      components/
        layout/            Fondo, Navbar, BarraInferior, PiePagina
        ui/                Boton, TarjetaVidrio, ControlCantidad, Segmentado
        menu/              ProductoTarjeta, ProductosGrilla, CategoriasTabs
        cart/              PanelCarrito, LineaCarrito, ResumenTotal, BarraCarritoFlotante
        order/             SelectorModo, SelectorMesa, FormularioDomicilio, FormularioLocal
      context/           Carrito y modo de pedido (domicilio / local)
      hooks/ services/ utils/
      styles/            tokens.css (colores y medidas), base, animaciones, layout

Cada componente tiene su `.css` al lado, escrito expandido (una propiedad por línea).

## Cosas que puedes cambiar fácil

- **Colores, bordes y tiempos:** `src/styles/tokens.css`
- **Imagen de fondo:** reemplaza `public/fondo-cafe.jpg`
- **Número de mesas:** `NUMERO_DE_MESAS` en `shared/config.ts`
- **Productos:** `shared/catalogo.ts` (puedes agregar `image: '/foto.jpg'`; si no, usa el emoji)

## Demo en GitHub Pages

El workflow `.github/workflows/deploy.yml` publica la página en GitHub Pages cada vez que haces `push` a `main`.
En Pages no hay servidor, así que la demo corre en **modo demostración** (`VITE_MODO_DEMO=true`):
todo el flujo funciona y los pedidos se guardan en el navegador de quien la prueba.
Con `npm run dev` o `npm start` la app usa el servidor Express y SQLite de verdad.

Activarlo (una sola vez): en el repositorio, **Settings → Pages → Source: GitHub Actions**.
Dirección: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`
