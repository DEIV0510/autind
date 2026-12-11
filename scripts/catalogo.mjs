// Fotos del catálogo STROM → public/img-catalogo/<id>-<ancho>.{avif,webp}
//                            + src/data/catalogo-fotos.json
//
// Origen: _material-cliente/catalogo-strom/fotos/<id>.webp — recortes cuadrados con transparencia,
// sacados del PDF que envió AUTIND (CATALOGO STROM 2026). El id es el que usa src/data/catalogo.json.
// Para agregar o cambiar una foto: se deja el archivo en esa carpeta y se corre este script.
//
// Uso: npm run catalogo
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ORIGEN = '_material-cliente/catalogo-strom/fotos';
const SALIDA = 'public/img-catalogo';
const ANCHOS = [160, 320, 640];

fs.rmSync(SALIDA, { recursive: true, force: true });
fs.mkdirSync(SALIDA, { recursive: true });

const fotos = {};
for (const archivo of fs.readdirSync(ORIGEN).filter((f) => /\.(png|webp)$/i.test(f)).sort()) {
  const id = path.parse(archivo).name;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`Nombre de foto no válido: ${archivo}`);
  const buf = fs.readFileSync(path.join(ORIGEN, archivo));
  const { width } = await sharp(buf).metadata();
  // Nunca se agranda una foto: el ancho mayor es el del recorte.
  const anchos = [...new Set(ANCHOS.map((w) => Math.min(w, width)))];
  for (const w of anchos) {
    const r = sharp(buf).resize({ width: w });
    await r.clone().avif({ quality: 58, effort: 5 }).toFile(`${SALIDA}/${id}-${w}.avif`);
    await r.clone().webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(`${SALIDA}/${id}-${w}.webp`);
  }
  fotos[id] = anchos;
}
const lineas = Object.entries(fotos).map(([id, anchos]) => `  ${JSON.stringify(id)}: ${JSON.stringify(anchos)}`);
fs.writeFileSync('src/data/catalogo-fotos.json', `{\n${lineas.join(',\n')}\n}\n`);
console.log(`→ ${SALIDA} y src/data/catalogo-fotos.json (${lineas.length} fotos)`);
