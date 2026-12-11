// Categorías del material que vende AUTIND, confirmadas por el cliente el 2026-11-19.
// Cada una tiene su página (/productos/<id>/) con lo que incluye y un «Cotizar» por WhatsApp
// para cada artículo. Los productos con foto (src/data/productos.json) se suman a su categoría.
import { EMPRESA } from './empresa';

export interface Categoria {
  id: 'potencia' | 'maniobra' | 'variadores' | 'cables' | 'gabinetes' | 'automatizacion' | 'medicion' | 'iluminacion';
  nombre: string;
  /** Una línea para la tarjeta y la descripción de la página. */
  descripcion: string;
  /** Cómo se nombra en el mensaje de WhatsApp: «Quiero cotizar …». */
  cotizar: string;
  items: string[];
}

export const CATEGORIAS: Categoria[] = [
  {
    id: 'potencia',
    nombre: 'Potencia',
    cotizar: 'material de potencia',
    descripcion: 'Para proteger y seccionar circuitos: del breaker de riel al totalizador del tablero.',
    items: ['Breakers', 'Totalizadores', 'Interruptores de caja moldeada'],
  },
  {
    id: 'maniobra',
    nombre: 'Maniobra',
    cotizar: 'material de maniobra',
    descripcion: 'Para mandar, señalizar y proteger motores y circuitos de control.',
    items: ['Contactores', 'Relés térmicos', 'Pulsadores', 'Pilotos', 'Selectores'],
  },
  {
    id: 'variadores',
    nombre: 'Variadores de velocidad',
    cotizar: 'variadores de velocidad',
    descripcion: 'Para arrancar motores y controlar su velocidad.',
    items: ['Variadores de velocidad', 'Arrancadores para motores'],
  },
  {
    id: 'cables',
    nombre: 'Cables',
    cotizar: 'cables',
    descripcion: 'Cable, terminales, correas y accesorios para instalaciones y tableros.',
    items: ['Cable encauchetado', 'Cable de control'],
  },
  {
    id: 'gabinetes',
    nombre: 'Gabinetes y accesorios',
    cotizar: 'gabinetes y accesorios',
    descripcion: 'Lo necesario para armar y organizar un tablero.',
    items: ['Gabinetes metálicos', 'Barrajes', 'Borneras', 'Canaletas', 'Riel DIN'],
  },
  {
    id: 'automatizacion',
    nombre: 'Automatización',
    cotizar: 'material de automatización',
    descripcion: 'Para automatizar procesos y secuencias de control.',
    items: ['PLC', 'Relés programables', 'Temporizadores', 'Sensores'],
  },
  {
    id: 'medicion',
    nombre: 'Medición',
    cotizar: 'equipos de medición',
    descripcion: 'Para medir, diagnosticar y controlar consumos.',
    items: ['Multímetros', 'Pinzas amperimétricas', 'Medidores de energía'],
  },
  {
    id: 'iluminacion',
    nombre: 'Iluminación industrial',
    cotizar: 'iluminación industrial',
    descripcion: 'Iluminación para plantas, bodegas y espacios industriales.',
    items: ['Reflectores', 'Lámparas', 'Balastos'],
  },
];

const porId = new Map(CATEGORIAS.map((c) => [c.id, c]));
export const categoria = (id: string) => porId.get(id as Categoria['id']);
export const urlCategoria = (c: Categoria) => `/productos/${c.id}/`;

const minuscula = (s: string) => (/^[A-Z]{2,}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
export const mensajeCategoria = (c: Categoria) => `Hola, ${EMPRESA.nombreCorto}. Quiero cotizar ${c.cotizar}.`;
export const mensajeItem = (item: string) => `Hola, ${EMPRESA.nombreCorto}. Quiero cotizar ${minuscula(item)}.`;
