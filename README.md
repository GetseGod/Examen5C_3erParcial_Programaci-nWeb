# Catálogo de productos

Aplicación web para consultar un catálogo de productos y cupones de oferta. El frontend está hecho con React, TypeScript y Vite; el backend usa Node.js, Express, Sequelize y MySQL.

## Funcionalidades

- Consulta productos activos con paginación.
- Carrusel de productos con imagen y tarjetas con descripción, precio y existencias.
- Búsqueda por nombre o descripción.
- Filtros por precio mínimo y máximo; se conservan al cambiar de página.
- Consulta de cupones disponibles y alta de ofertas con código único generado por el servidor.
- Endpoint de salud para verificar que el backend esté respondiendo.

## Búsqueda y filtros de precio

En el catálogo:

1. Escribe un nombre o parte de una descripción en “Buscar productos”.
2. Opcionalmente, introduce un precio mínimo, un precio máximo o ambos.
3. Pulsa “Buscar”.

El precio mínimo no puede superar al máximo. La búsqueda y los filtros se procesan en el backend antes de paginar los resultados, por lo que el conteo y el número de páginas corresponden a los productos que cumplen los criterios.

## Rutas principales

Todas las rutas de la API están bajo el prefijo `/api`.

| Método | Ruta | Uso |
| --- | --- | --- |
| `GET` | `/health` | Comprueba que el backend responde. |
| `GET` | `/api/v1/products` | Lista productos activos; acepta paginación, búsqueda y filtros de precio. |
| `GET` | `/api/v1/products/:id` | Consulta un producto por identificador. |
| `GET` | `/api/v1/offers` | Lista las ofertas sin usar, ordenadas por identificador ascendente. |
| `POST` | `/api/v1/offers` | Crea una oferta sin usar; genera un código único de seis dígitos. |

## Cupones de oferta

El `POST /api/v1/offers` recibe un nombre de 1 a 255 caracteres (se recortan espacios al inicio y al final) y un descuento entero de 1 a 100:

```json
{
  "name": "Descuento de bienvenida",
  "discountPercentage": 15
}
```

El backend genera un código único de seis dígitos y crea la oferta con `isUsed` en `false`. El `GET /api/v1/offers` devuelve solo las ofertas sin usar. Para probar ofertas usadas en la base de datos de desarrollo:

```sql
UPDATE Offers SET isUsed = 1 WHERE id = 1;
```

## Cambios realizados

- Se agregó una configuración TypeScript para que el backend pueda compilar a `backend/dist`; el comando `npm start` ejecuta el resultado compilado.
- Se corrigieron las rutas de importación TypeScript del backend.
- Se establecieron valores locales predeterminados para el puerto y el origen del frontend, y se agregó `/health`.
- Se excluyen productos inactivos del listado.
- Se implementó búsqueda y filtrado por rango de precios en la API y en la interfaz.
- Se añadieron ofertas con códigos únicos y validación de descuentos, además de su consulta y visualización en el catálogo.

## Validación

Desde la carpeta `backend`:

```powershell
npm run build
```

Desde la carpeta `frontend`:

```powershell
npm run build
npm run lint
```

Los tres comandos se ejecutaron correctamente durante la verificación de estos cambios.

## Resumen

> Se conectó un catálogo de React con una API en Express y MySQL. La aplicación permite consultar y filtrar productos, crear cupones de oferta mediante la API y mostrar los cupones que aún no se han usado.