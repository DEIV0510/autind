# Pendientes y datos por confirmar

## Por confirmar con AUTIND
- **Fotos de los 4 productos destacados** (ComPacT NSX, NB1-63, NR2, LC1D32): hoy muestran el logo. Ojo: en la imagen de ejemplo del cliente, las fotos del 03 y del 04 no correspondían al producto.
- **Dudas del catálogo STROM** (revisado hoja por hoja el 2026-12-11; las 468 referencias coinciden con el impreso, salvo lo corregido abajo):
  - 6919 y 6928 (115K y 125K) dicen «azul 3x»: por el código, 115/125 son de 5 polos. ¿Son 113K y 123K?
  - 2774 dice XDL21-CDA4C2M (¿XDL21-CA4C2M?) y 3775 dice AD22-MR/24 (¿AD22-22MR/24?).
  - 5551: la referencia es DH48S-1Z y la descripción dice 2Z.
  - CN310, CN311 y CN312: el LED/LCD impreso no coincide con las fotos; se publicaron sin ese dato.
  - 2760/2761/2762: el NO/NC impreso sale al revés (lo normal: verde y negro NO, rojo NC); se publicaron sin ese dato.
  - Códigos repetidos en dos productos: 2552, 2553, 3773, 5560 y 6312.
- **Faltan 6 fotos** (el catálogo trae otra cosa o nada; muestran el logo): 5559 programador semanal, 5870 portafusible, 3236 ME-8169, 3114 y 3115 microswitch con roldana, 3444 voltímetro cuadrado.
- **Tomas IP44 e IP67**: en varias fotos del catálogo el número de polos no es el de la referencia (muestra 5 en las de 3 y 4). La página avisa «Fotos de referencia».

## Corregido frente al catálogo impreso (contrastado con fichas de fabricantes y distribuidores; que AUTIND lo confirme)
- 3229 XCK-M102 es el de roldana y 3230 XCK-M110 el de pulsador (venían cruzados).
- 3231 a 3235: XCK-P (decía XKC-P). 2761: XB2-BA42 (decía XBA-BA42). 5430: CJ1207 (decía CJ207).
- 6311 LW26-3/32: 32 A (decía 30 A; deducido de la referencia). Tomas IP67: 0142 y 0242 (decía «0,142» y «0,242»).

## Confirmado
- **Fotos del catálogo STROM**: AUTIND tiene permiso para usarlas (2026-12-11).

## Otros datos por confirmar
- **Correo `autindnc@gmail.com`**: se tomó del letrero del local (foto del 2026-11-03). Confirmar que siga activo.
- **Segundo teléfono (320 355 9893)**: aparece en el letrero, pero el encargo solo dio el 324 266 7140. No se publicó.
- **Horario de atención**: no se suministró; no se muestra.
- **Ubicación en el mapa**: la búsqueda usa «Calle 18 #10-33, Santa Fe, Bogotá» (sin «Santa Fe», Google la confunde con la Carrera 18). Verificado: cae en la Calle 18 con Carrera 10, junto a TransMilenio Las Nieves. Si la empresa crea su ficha en Google Maps, cambiar `consultaMapa` en `src/lib/empresa.ts` por el nombre de la ficha.
- **Textos legales**: aviso de privacidad y política de datos redactados con base en la Ley 1581 de 2012 y el Decreto 1377 de 2013. Conviene que el abogado o contador de la empresa los revise.
- **Fotos de las tarjetas «Material eléctrico»**: hoy usa el detalle de barrajes. Si hay fotos del inventario de componentes (breakers, contactores, cable), se ven mejor ahí.

## Publicación
- **En vivo: https://autind.vercel.app** (proyecto `autind` en Vercel, conectado a `main`: cada push a main se publica solo).
- Dominio propio: cuando AUTIND tenga uno, agregarlo en Vercel y poner `SITE_URL` para canonical, Open Graph y sitemap.
- Correo de cada solicitud (opcional): `RESEND_API_KEY`, `COTIZACION_EMAIL` y `COTIZACION_REMITENTE` en Vercel. Hoy no hay ninguna: las solicitudes salen solo por WhatsApp.
- Opcional: `RESEND_API_KEY` + `COTIZACION_EMAIL` para recibir copia por correo de cada solicitud.
- Configuración de seguridad del hosting: ver `docs/SEGURIDAD.md` → «Lo que depende del hosting».
- Registrar el sitio en Google Search Console y enviar `/sitemap.xml`.
- Crear o reclamar la ficha de Google Business Profile con la misma dirección y teléfono (SEO local).

## No se inventó
Años de experiencia, cifras, clientes, certificaciones, garantías, reseñas, marcas aliadas ni horarios.
Los tableros de las fotos llevan sellos y logos de terceros (RETIE, Schneider Electric, CHINT): se muestran
porque son parte de la foto real, pero el sitio no afirma certificaciones ni alianzas.
