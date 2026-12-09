# Respuestas

## Pregunta 1
Porque no debemos modificar directamente el estado de React. Mejor hacer una copia, cambiar el valor y usar setSearchParams para que React detecte el cambio y actualice la página y la URL

## Pregunta 2
Porque RTK Query detecta que se ha creado una oferta y actualiza automáticamente la lista sin tener que recargar la página

## Pregunta 3
Al cambiar de usuario, la ficha muestra opciones diferentes; Luis puede editar o borrar el anuncio y Ana puede hacer una oferta. Es porque React actualiza la pantalla al cambiar el usuario, sin volver a pedir el anuncio a la API, ya que RTK Query lo tiene guardado en caché

## Pregunta 4
Se utilizan para que el navegador deje cambiar precios, borrar anuncios y enviar datos en formato JSON. Si no están permitidos, esas peticiones fallan por CORS

## Pregunta 5
Porque RTK Query guarda el anuncio en caché y al volver a entrar no hace otra petición. Sin embargo, al recargar la página vuelve a pedir el anuncio a la API y se añade una visita más



## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| "No se han podido cargar los anuncios". En la consola: net::ERR_CONNECTION_REFUSED | La API escuchaba en el puerto 4000: al leer el puerto de process.env.PORT, cogía el PORT=4000 de su .env, y la web la buscaba en el 3000 | Cambié PORT a 3000 en el .env de api-rastro (no se sube a GitHub) | Le pasé el error de la consola y lo que salía en la terminal de la API. Me explicó que nadie escuchaba en el 3000. Bien a la primera |
| Al pulsar un anuncio: "Ese anuncio no existe." En Red, GET /listings/undefined → 400. En la consola, aviso de la key | Mi API (MongoDB) devuelve el identificador como _id, no como id. listing.id era undefined | En `src/app/api.ts`, transformResponse en getListings y getListing que cambia _id por id (función renameId) | Le pasé el JSON que devuelve mi API. Me propuso cambiarlo en un solo sitio en vez de en todos los componentes. Bien a la primera |
| Móviles hasta 200 € daba también el iPhone (380 €). GET /listings?...&price:lte=200 → 200 | price:lte es la sintaxis de json-server; mi API filtra con req.query.maxPrice. _sort también era de json-server (mi API ya ordena) | En getListings de `src/app/api.ts`, params: { category, city, maxPrice } | Le pasé mi ruta GET /listings. Bien a la primera |
| Ficha del Seat: "Ofertas (0)". GET /offers?listingId=... → 404 "No existe la ruta" | Mi API da las ofertas en GET /listings/:id/offers, y cada oferta llega con _id y el anuncio en listing.id | getOffers en `src/app/api.ts` (ruta nueva y renameId) y el tipo Offer en `src/app/types.ts` | Le pasé mis rutas de listings. Bien a la primera |
| Ofertar daba 400: "listingId y buyerId deben tener un formato válido" | Mi POST /offers solo acepta listingId, buyerId y amount; el estado, la fecha y el nombre del comprador los pone la API | NewOffer en `src/app/types.ts`, createOffer en `src/app/api.ts` y la llamada en `src/features/offers/OfferForm.tsx` (buyerId: user.id) | Le pasé mi ruta POST /offers. Bien a la primera |
| Publicar daba 400: "sellerId no tiene un formato válido" | Mi POST /listings pide sellerId y pone ella el estado, las visitas, la fecha y el vendedor. Además devuelve _id, y navigate usaba created.id | NewListing en `src/app/types.ts`, transformResponse en createListing (`src/app/api.ts`) y la llamada en `src/features/listings/NewListingPage.tsx` | Le pasé mi ruta POST /listings. Bien a la primera |