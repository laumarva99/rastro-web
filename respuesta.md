# Respuestas

## Pregunta 1
Porque no debemos modificar directamente el estado de React. Mejor hacer una copia, cambiar el valor y usar setSearchParams para que React detecte el cambio y actualice la página y la URL

## Pregunta 2
Porque RTK Query detecta que se ha creado una oferta y actualiza automáticamente la lista sin tener que recargar la página

## Pregunta 3
Al cambiar de usuario, la ficha muestra opciones diferentes; Luis puede editar o borrar el anuncio y Ana puede hacer una oferta. Es porque React actualiza la pantalla al cambiar el usuario, sin volver a pedir el anuncio a la API, ya que RTK Query lo tiene guardado en caché