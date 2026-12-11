# Pendientes y datos por confirmar

## Por confirmar con AUTIND
- **Fotos de los 4 productos destacados** (ComPacT NSX, NB1-63, NR2, LC1D32): hoy muestran el logo. Ojo: en la imagen de ejemplo del cliente, las fotos del 03 y del 04 no correspondían al producto.
- **Permiso de las fotos**: las 158 del catálogo por familias salen del PDF «CATALOGO STROM 2026». Confirmar que AUTIND puede usarlas. Si entrega fotos propias, se reemplazan.
- **Dudas del catálogo STROM** (se publicó lo impreso, salvo donde se indica):
  - 2760/2761/2762: el NO/NC impreso parece invertido; se publicaron sin NO/NC.
  - DH48S-1Z está descrito como DH48S-2Z.
  - XBA-BA42 quizá es XB2-BA42; las XKC-P quizá son XCK-P.
  - 6311 (LW26-3/32) dice 30 A.
  - Tomas IP67: impresas «0,142» y «0,242»; se escribieron 0142 y 0242.
  - Códigos repetidos en dos productos: 2552, 2553, 3773, 5560 y 6312.
  - RT18-32 (la foto del catálogo es de un medidor) y ME-8169 (sin foto) muestran el logo.
- **Correo `autindnc@gmail.com`**: se tomó del letrero del local (foto del 2026-11-03). Confirmar que siga activo.
- **Segundo teléfono (320 355 9893)**: aparece en el letrero, pero el encargo solo dio el 324 266 7140. No se publicó.
- **Horario de atención**: no se suministró; no se muestra.
- **Ubicación en el mapa**: la búsqueda usa «Calle 18 #10-33, Santa Fe, Bogotá» (sin «Santa Fe», Google la confunde con la Carrera 18). Verificado: cae en la Calle 18 con Carrera 10, junto a TransMilenio Las Nieves. Si la empresa crea su ficha en Google Maps, cambiar `consultaMapa` en `src/lib/empresa.ts` por el nombre de la ficha.
- **Textos legales**: aviso de privacidad y política de datos redactados con base en la Ley 1581 de 2012 y el Decreto 1377 de 2013. Conviene que el abogado o contador de la empresa los revise.
- **Fotos de las tarjetas «Material eléctrico»**: hoy usa el detalle de barrajes. Si hay fotos del inventario de componentes (breakers, contactores, cable), se ven mejor ahí.

## Al publicar
- Conectar el repositorio a Vercel (pide OK explícito).
- Dominio: poner `SITE_URL` (o dejar el de Vercel) para canonical, Open Graph y sitemap.
- Opcional: `RESEND_API_KEY` + `COTIZACION_EMAIL` para recibir copia por correo de cada solicitud.
- Configuración de seguridad del hosting: ver `docs/SEGURIDAD.md` → «Lo que depende del hosting».
- Registrar el sitio en Google Search Console y enviar `/sitemap.xml`.
- Crear o reclamar la ficha de Google Business Profile con la misma dirección y teléfono (SEO local).

## No se inventó
Años de experiencia, cifras, clientes, certificaciones, garantías, reseñas, marcas aliadas ni horarios.
Los tableros de las fotos llevan sellos y logos de terceros (RETIE, Schneider Electric, CHINT): se muestran
porque son parte de la foto real, pero el sitio no afirma certificaciones ni alianzas.
