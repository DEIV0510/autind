import type { APIRoute } from 'astro';
import { PRODUCTOS, urlProducto } from '../lib/productos';
import { CATEGORIAS, urlCategoria } from '../lib/categorias';
import { FAMILIAS, urlFamilia } from '../lib/catalogo';

// Sin dominio (SITE_URL o el de Vercel) no se puede escribir un sitemap válido: se publica vacío.
const PAGINAS = [
  { ruta: '/', prioridad: '1.0' },
  { ruta: '/servicios/', prioridad: '0.9' },
  { ruta: '/productos/', prioridad: '0.9' },
  ...CATEGORIAS.map((c) => ({ ruta: urlCategoria(c), prioridad: '0.8' })),
  ...FAMILIAS.map((f) => ({ ruta: urlFamilia(f), prioridad: '0.8' })),
  ...PRODUCTOS.map((p) => ({ ruta: urlProducto(p), prioridad: '0.7' })),
  { ruta: '/proyectos/', prioridad: '0.7' },
  { ruta: '/contacto/', prioridad: '0.7' },
  { ruta: '/politica-de-tratamiento-de-datos/', prioridad: '0.2' },
  { ruta: '/aviso-de-privacidad/', prioridad: '0.2' },
];

export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? PAGINAS.map((p) => `  <url><loc>${new URL(p.ruta, site)}</loc><lastmod>2026-12-11</lastmod><priority>${p.prioridad}</priority></url>`).join('\n')
    : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
