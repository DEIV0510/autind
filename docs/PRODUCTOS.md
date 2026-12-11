# Productos: categorías y fichas

## Cómo está armado
- **8 categorías** (`src/lib/categorias.ts`): Potencia, Maniobra, Variadores de velocidad, Cables,
  Gabinetes y accesorios, Automatización, Medición e Iluminación industrial (confirmadas por AUTIND
  el 2026-11-19). Cada una tiene su página `/productos/<id>/` con lo que incluye y un «Cotizar» por
  WhatsApp para cada artículo. Para cambiar nombres o artículos se edita ese archivo.
- **Productos** (`src/data/productos.json`): hoy están los 4 de la propuesta del cliente (ComPacT NSX,
  NB1-63, NR2, TeSys LC1D32), con los datos de su imagen y sin foto. **Sin foto propia, la tarjeta y
  la ficha muestran el logo de AUTIND** (pedido del cliente el 2026-12-01); al agregar la foto se
  reemplaza sola. Cada producto aparece en su categoría,
  con su ficha en `/productos/<categoría>/<slug>/`, y los marcados `destacado` en la portada y en
  `/productos/` (máximo 4). Sin precio: «Precio a consultar» y WhatsApp con nombre, referencia y cantidad.

- **Catálogo por familias** (`src/data/catalogo.json`, pedido del cliente el 2026-12-11): 39 familias y
  468 referencias del catálogo STROM 2026 que envió. Cada familia es un botón (Canaletas, Cajas
  plásticas, Maniobra IP65…) que abre `/productos/<categoría>/<familia>/` con solo sus referencias:
  foto, código, referencia, empaque, cantidad y «Agregar». Con 3 grupos o más hay botones para ver
  uno solo; desde 15 referencias la página abre en el primero.
- **Lista de cotización** (`src/scripts/cotizacion.ts`, `/cotizacion/`): la persona agrega varias
  referencias con cantidades y al final se abre WhatsApp con todo escrito. La lista vive en su
  navegador (`localStorage`), no pasa por ningún servidor. Máximo 120 productos.

## Catálogo por familias: cómo se edita
- Una referencia por línea en `src/data/catalogo.json`: `{"id","codigo","ref","nombre","empaque"}`.
  El `id` es `codigo-referencia` en minúsculas y no se puede repetir. `"foto": "-"` = sin foto (logo).
- Fotos: recortes cuadrados en `_material-cliente/catalogo-strom/fotos/<id>.webp` y luego `npm run catalogo`.
- `reemplaza`: artículos de `categorias.ts` que esa familia ya cubre (dejan de salir como tarjeta suelta).
- Sin precios: los del PDF son del proveedor y no se publican.

## 1. Fotos (propias del local)
Guardar las fotos en `_material-cliente/productos/`, sin espacios ni tildes en el nombre:
`nb1-63-1.jpg`, `nb1-63-2.jpg`, `lc1d32-1.jpg`… Luego:

    npm run productos

## 2. Datos
Agregar cada producto a `src/data/productos.json`:

```json
[
  {
    "slug": "chint-nb1-63-2p-c16",
    "nombre": "Breaker CHINT NB1-63 2P C16",
    "marca": "CHINT",
    "referencia": "NB1-63 2P C16",
    "categoria": "potencia",
    "resumen": "Breaker 2P C16 6kA",
    "descripcion": ["Párrafo de descripción (opcional)."],
    "ficha": [["Polos", "2"], ["Curva", "C"], ["Corriente", "16 A"], ["Capacidad de ruptura", "6 kA"]],
    "fotos": ["nb1-63-1", "nb1-63-2"],
    "destacado": true
  }
]
```

- `categoria`: uno de `potencia`, `maniobra`, `variadores`, `cables`, `gabinetes`, `automatizacion`,
  `medicion`, `iluminacion`.
- `slug`: la última parte de la dirección. Minúsculas, números y guiones.
- `fotos`: `[]` mientras no haya foto; la tarjeta y la ficha muestran el logo.

Si falta un campo, la categoría no existe o una foto nombrada no está, `npm run build` se detiene y dice qué falta.

## Revisar el diseño sin publicar nada
    PRODUCTOS_PRUEBA=.cache/qa/productos-prueba.json npm run build
(productos de ejemplo con fotos de tableros; no funciona en Vercel). Después, `npm run build` normal.
