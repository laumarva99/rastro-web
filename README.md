# Rastro — web

Web de compraventa de segunda mano hecha con React, TypeScript y Vite.
Usa Redux Toolkit y RTK Query para los datos, Context para el usuario actual,
React Router para las páginas y React Hook Form + Zod para publicar.

**Web publicada:** https://rastro-laumarva.netlify.app

**API (Express + MongoDB Atlas, en Render):** https://api-rastro-laumarva.onrender.com/api

## Cómo arrancarla

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea el `.env` a partir del ejemplo:

   ```bash
   cp .env.example .env
   ```

3. Arranca la API falsa (json-server, puerto 3001):

   ```bash
   npm run api
   ```

4. En otra terminal, arranca la web:

   ```bash
   npm run dev
   ```

5. Abre http://localhost:5173

Para dejar los datos como al principio: para json-server, ejecuta `cp db.initial.json db.json` y vuelve a arrancarlo.

## Capturas

### Listado con filtros
![Listado](capturas/01-listado-filtros.png)

### Ficha como comprador
![Ficha comprador](capturas/02-ficha-comprador.png)

### Ficha como vendedor
![Ficha vendedor](capturas/03-ficha-vendedor.png)

### Publicar un anuncio
![Publicar](capturas/04-publicar.png)