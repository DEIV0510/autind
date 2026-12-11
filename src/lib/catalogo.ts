// Catálogo STROM 2026 que envió AUTIND el 2026-12-11: familias de producto (los «botones» del
// sitio: Canaletas, Cajas plásticas, Maniobra IP65…), cada una con sus referencias.
//
// Datos: src/data/catalogo.json (una referencia por línea). Fotos: npm run catalogo.
// Sin precios: el PDF trae los del proveedor y no se publican; todo se cotiza por WhatsApp.
import datosJson from '../data/catalogo.json';
import fotosJson from '../data/catalogo-fotos.json';
import { categoria, CATEGORIAS, type Categoria } from './categorias';
import { PRODUCTOS } from './productos';

export interface Referencia {
  id: string;
  codigo: string;
  ref: string;
  nombre: string;
  /** Unidades por empaque, o el largo del rollo («12 m»). Vacío = se vende por unidad. */
  empaque?: string;
  /** Foto propia de la referencia; «-» = el catálogo no trae una que le corresponda. */
  foto?: string;
}
export interface Grupo {
  nombre: string;
  foto?: string;
  datos?: [string, string][];
  refs: Referencia[];
}
export interface Familia {
  id: string;
  categoria: Categoria['id'];
  nombre: string;
  foto: string;
  entrada: string;
  /** Artículos de la categoría que esta familia ya cubre (no se repiten como tarjeta suelta). */
  reemplaza?: string[];
  datos?: [string, string][];
  grupos: Grupo[];
}

export const MARCA_CATALOGO = 'STROM';
export const FAMILIAS = datosJson as unknown as Familia[];
const FOTOS = fotosJson as Record<string, number[]>;

export const familiasDe = (id: Categoria['id']) => FAMILIAS.filter((f) => f.categoria === id);
export const urlFamilia = (f: Familia) => `/productos/${f.categoria}/${f.id}/`;
export const totalRefs = (f: Familia) => f.grupos.reduce((n, g) => n + g.refs.length, 0);
export const textoRefs = (f: Familia) => `${totalRefs(f)} ${totalRefs(f) === 1 ? 'referencia' : 'referencias'}`;

/** Foto de una referencia: la suya o, si no tiene, la de su grupo. */
export const fotoDeRef = (r: Referencia, g: Grupo) => (r.foto === '-' ? undefined : r.foto ?? g.foto);
export const anchosFoto = (id?: string) => (id ? FOTOS[id] : undefined);
export const miniatura = (id?: string) => (id && FOTOS[id] ? `/img-catalogo/${id}-${FOTOS[id][0]}.webp` : '');
/** «Cód. 2111 · Ref. 25X25»: así sale en la página y en el mensaje de WhatsApp. */
export const detalleRef = (r: Referencia) => `Cód. ${r.codigo} · Ref. ${r.ref}`;
export const textoEmpaque = (r: Referencia) => (!r.empaque ? '' : /^\d+$/.test(r.empaque) ? `Empaque x ${r.empaque}` : `Empaque ${r.empaque}`);

/** Artículos sueltos de una categoría que no están en el catálogo con sus referencias. */
export const itemsSueltos = (c: Categoria) => {
  const cubiertos = new Set(familiasDe(c.id).flatMap((f) => f.reemplaza ?? []));
  return c.items.filter((i) => !cubiertos.has(i));
};

// Las familias que el cliente nombró en su pedido van en la portada.
const PORTADA = ['canaletas', 'cajas-plasticas', 'correas-plasticas', 'maniobra-ip65', 'analizadores', 'terminales'];
export const FAMILIAS_PORTADA = PORTADA.map((id) => FAMILIAS.find((f) => f.id === id)!);

// Un dato roto detiene la compilación con un mensaje claro, en vez de publicar algo a medias.
const error = (m: string): never => { throw new Error(`Catálogo (src/data/catalogo.json): ${m}`); };
const rutas = new Set(PRODUCTOS.map((p) => `${p.categoria}/${p.slug}`));
const ids = new Set<string>();
for (const f of FAMILIAS) {
  if (!categoria(f.categoria)) error(`«${f.id}»: no existe la categoría «${f.categoria}»`);
  const ruta = `${f.categoria}/${f.id}`;
  if (rutas.has(ruta)) error(`la página ${ruta} está repetida`);
  rutas.add(ruta);
  if (!FOTOS[f.foto]) error(`«${f.id}»: no existe la foto «${f.foto}» (¿corriste npm run catalogo?)`);
  for (const r of f.reemplaza ?? []) {
    if (!categoria(f.categoria)!.items.includes(r)) error(`«${f.id}»: «${r}» no es un artículo de ${f.categoria}`);
  }
  for (const g of f.grupos) {
    if (g.foto && !FOTOS[g.foto]) error(`«${f.id}»: no existe la foto «${g.foto}»`);
    for (const r of g.refs) {
      if (!r.id || !r.codigo || !r.ref || !r.nombre) error(`«${f.id}»: una referencia está incompleta (${JSON.stringify(r)})`);
      if (ids.has(r.id)) error(`la referencia «${r.id}» está repetida`);
      ids.add(r.id);
      if (r.foto && r.foto !== '-' && !FOTOS[r.foto]) error(`«${r.id}»: no existe la foto «${r.foto}»`);
    }
  }
}
for (const [i, f] of FAMILIAS_PORTADA.entries()) if (!f) error(`la portada pide la familia «${PORTADA[i]}», que no existe`);

export const TOTAL_REFERENCIAS = ids.size;
export const CATEGORIAS_CON_FAMILIAS = CATEGORIAS.filter((c) => familiasDe(c.id).length > 0);
export const CATEGORIAS_SIN_FAMILIAS = CATEGORIAS.filter((c) => familiasDe(c.id).length === 0);
