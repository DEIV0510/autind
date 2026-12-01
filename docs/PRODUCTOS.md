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
