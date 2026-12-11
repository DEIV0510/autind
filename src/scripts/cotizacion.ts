// Lista de cotización: la persona agrega varias referencias con su cantidad y al final se abre
// WhatsApp con todo escrito. La lista vive solo en su navegador (localStorage); no se envía a
// ningún servidor. Sin innerHTML (la CSP exige Trusted Types): todo se pinta con textContent.
import { EMPRESA } from '../lib/empresa';

interface Item { id: string; nombre: string; detalle: string; foto: string; cantidad: number }

const CLAVE = 'autind-cotizacion';
const MAX_PRODUCTOS = 120;
const MAX_CANTIDAD = 9999;
// WhatsApp acepta enlaces largos, pero no infinitos: pasado este punto el mensaje va resumido.
const MAX_ENLACE = 6000;

const $ = <T extends Element = HTMLElement>(s: string, raiz: ParentNode = document) => raiz.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, raiz: ParentNode = document) => [...raiz.querySelectorAll<T>(s)];

// ----------------------------------------------------------------- guardado
const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '');
const ajustar = (n: unknown) => Math.min(MAX_CANTIDAD, Math.max(1, Math.round(Number(n)) || 1));

/** Lo que llega del almacenamiento (o de la página) se revisa siempre antes de usarlo. */
function limpiar(v: unknown): Item | null {
  if (!v || typeof v !== 'object') return null;
  const o = v as Record<string, unknown>;
  const id = texto(o.id, 80);
  const nombre = texto(o.nombre, 160);
  if (!/^[a-z0-9-]+$/.test(id) || !nombre) return null;
  const foto = texto(o.foto, 160);
  return { id, nombre, detalle: texto(o.detalle, 160), foto: /^\/img-(catalogo|productos)\/[a-z0-9-]+\.webp$/.test(foto) ? foto : '', cantidad: ajustar(o.cantidad) };
}

let memoria: Item[] = [];
function leer(): Item[] {
  try {
    const crudo: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    const vistos = new Set<string>();
    memoria = (Array.isArray(crudo) ? crudo : []).map(limpiar).filter((i): i is Item => !!i && !vistos.has(i.id) && !!vistos.add(i.id)).slice(0, MAX_PRODUCTOS);
  } catch {
    // Almacenamiento bloqueado o dañado: se sigue con lo que haya en memoria.
  }
  return memoria;
}
function guardar(items: Item[]) {
  memoria = items;
  try {
    if (items.length) localStorage.setItem(CLAVE, JSON.stringify(items));
    else localStorage.removeItem(CLAVE);
  } catch {
    // Sin almacenamiento la lista dura lo que dure la página abierta.
  }
  pintar();
}

// ----------------------------------------------------------------- mensaje de WhatsApp
const datos = { nombre: '', nota: '' };
function mensaje(items: Item[], corto = false) {
  const lineas = items.map((it, i) => {
    const que = corto && it.detalle.startsWith('Cód.') ? it.detalle : it.nombre + (it.detalle ? ` (${it.detalle})` : '');
    return `${i + 1}. ${it.cantidad} x ${que}`;
  });
  const extra = [datos.nombre && `Nombre: ${datos.nombre}`, datos.nota && `Nota: ${datos.nota}`].filter(Boolean);
  return [`Hola, ${EMPRESA.nombreCorto}. Quiero cotizar:`, '', ...lineas, ...(extra.length ? ['', ...extra] : [])].join('\n');
}
function enlace(items: Item[]) {
  const url = (t: string) => `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(t)}`;
  const completo = url(mensaje(items));
  return completo.length <= MAX_ENLACE ? completo : url(mensaje(items, true));
}

// ----------------------------------------------------------------- pintado
const productos = (n: number) => `${n} ${n === 1 ? 'producto' : 'productos'}`;
const aviso = $('[data-cotizacion-aviso]');
const avisar = (t: string) => { if (aviso) aviso.textContent = t; };

function pintar() {
  const items = memoria;
  const n = items.length;
  document.documentElement.classList.toggle('con-cotizacion', n > 0);
  $$('[data-cotizacion-conteo]').forEach((el) => { el.textContent = String(n); el.hidden = n === 0; });
  $$('[data-cotizacion-etiqueta]').forEach((el) => { el.textContent = n ? `Mi cotización: ${productos(n)}` : 'Mi cotización'; });
  $$('[data-cotizacion-total]').forEach((el) => { el.textContent = productos(n); });
  $$<HTMLAnchorElement>('[data-cotizacion-enviar]').forEach((a) => { if (n) a.href = enlace(items); });
  $$('[data-cotizacion-barra]').forEach((el) => { el.hidden = n === 0; });
  // Cada referencia de la página muestra cuánto lleva ya en la lista.
  const porId = new Map(items.map((i) => [i.id, i]));
  $$('[data-item]').forEach((el) => {
    const it = porId.get(el.dataset.id ?? '');
    el.classList.toggle('en-lista', !!it);
    const marca = $('[data-en-lista]', el);
    if (marca) { marca.hidden = !it; marca.textContent = it ? `En tu cotización: ${it.cantidad}` : ''; }
  });
  pintarLista(items);
}

// ----------------------------------------------------------------- agregar y cantidades
const temporizadores = new WeakMap<Element, number>();
document.addEventListener('click', (e) => {
  const el = e.target as HTMLElement;

  const paso = el.closest<HTMLButtonElement>('[data-paso]');
  if (paso) {
    const campo = $<HTMLInputElement>('[data-paso-cantidad]', paso.parentElement!);
    if (!campo) return;
    campo.value = String(Math.min(MAX_CANTIDAD, Math.max(1, ajustar(campo.value) + Number(paso.dataset.paso))));
    campo.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }

  const boton = el.closest<HTMLButtonElement>('[data-agregar]');
  const caja = boton?.closest<HTMLElement>('[data-item]');
  if (!boton || !caja) return;
  const campo = $<HTMLInputElement>('[data-paso-cantidad], [data-cantidad]', caja);
  const nuevo = limpiar({ id: caja.dataset.id, nombre: caja.dataset.nombre, detalle: caja.dataset.detalle, foto: caja.dataset.foto, cantidad: campo?.value ?? 1 });
  if (!nuevo) return;
  const items = leer();
  const previo = items.find((i) => i.id === nuevo.id);
  if (!previo && items.length >= MAX_PRODUCTOS) return avisar(`Tu cotización llegó al máximo de ${MAX_PRODUCTOS} productos.`);
  const cantidad = ajustar((previo?.cantidad ?? 0) + nuevo.cantidad);
  guardar(previo ? items.map((i) => (i.id === nuevo.id ? { ...nuevo, cantidad } : i)) : [...items, nuevo]);
  if (campo) { campo.value = '1'; campo.dispatchEvent(new Event('change', { bubbles: true })); }
  avisar(`${nuevo.nombre}: ${cantidad} en tu cotización.`);
  boton.classList.add('agregado');
  window.clearTimeout(temporizadores.get(boton));
  temporizadores.set(boton, window.setTimeout(() => boton.classList.remove('agregado'), 1600));
});
document.addEventListener('change', (e) => {
  const campo = e.target as HTMLInputElement;
  if (campo.matches?.('[data-paso-cantidad]')) campo.value = String(ajustar(campo.value));
});

// ----------------------------------------------------------------- página /cotizacion/
const pagina = $('[data-cotizacion]');
const lista = $('[data-cotizacion-lista]');
const plantilla = $<HTMLTemplateElement>('[data-cotizacion-plantilla]');
let pintados = '';
let deshacer: Item[] = [];

function pintarLista(items: Item[]) {
  if (!pagina || !lista || !plantilla) return;
  pagina.dataset.estado = items.length ? 'llena' : 'vacia';
  const ids = items.map((i) => i.id).join();
  // Si los productos son los mismos solo se actualizan las cantidades: así no se pierde el foco.
  if (ids !== pintados) {
    pintados = ids;
    lista.replaceChildren(...items.map((it) => {
      const li = (plantilla.content.cloneNode(true) as DocumentFragment).firstElementChild as HTMLElement;
      li.dataset.linea = it.id;
      $('[data-linea-nombre]', li)!.textContent = it.nombre;
      $('[data-linea-detalle]', li)!.textContent = it.detalle;
      const img = $<HTMLImageElement>('[data-linea-foto]', li)!;
      if (it.foto) img.src = it.foto;
      $<HTMLInputElement>('input', li)!.setAttribute('aria-label', `Cantidad de ${it.nombre}`);
      $('[data-quitar-nombre]', li)!.textContent = `Quitar ${it.nombre}`;
      return li;
    }));
  }
  items.forEach((it) => {
    const campo = $<HTMLInputElement>(`[data-linea="${CSS.escape(it.id)}"] input`, lista);
    if (campo && campo !== document.activeElement) campo.value = String(it.cantidad);
  });
}

if (pagina && lista) {
  const cajaDeshacer = $('[data-cotizacion-deshacer]', pagina)!;
  const ofrecerDeshacer = (antes: Item[], que: string) => {
    deshacer = antes;
    $('[data-cotizacion-deshacer-texto]', cajaDeshacer)!.textContent = que;
    cajaDeshacer.hidden = false;
  };
  lista.addEventListener('change', (e) => {
    const campo = e.target as HTMLInputElement;
    const id = campo.closest<HTMLElement>('[data-linea]')?.dataset.linea;
    if (id) guardar(leer().map((i) => (i.id === id ? { ...i, cantidad: ajustar(campo.value) } : i)));
  });
  lista.addEventListener('click', (e) => {
    const quitar = (e.target as HTMLElement).closest('[data-quitar]');
    const linea = quitar?.closest<HTMLElement>('[data-linea]');
    if (!linea) return;
    const antes = leer();
    const pos = antes.findIndex((i) => i.id === linea.dataset.linea);
    guardar(antes.filter((i) => i.id !== linea.dataset.linea));
    ofrecerDeshacer(antes, `Quitaste ${antes[pos]?.nombre ?? 'el producto'}.`);
    const botones = $$<HTMLButtonElement>('[data-quitar]', lista);
    (botones[Math.min(pos, botones.length - 1)] ?? $<HTMLElement>('[data-cotizacion-volver]', pagina))?.focus();
  });
  $('[data-cotizacion-vaciar]', pagina)?.addEventListener('click', () => {
    const antes = leer();
    guardar([]);
    ofrecerDeshacer(antes, 'Vaciaste la lista.');
    $<HTMLElement>('[data-cotizacion-volver]', pagina)?.focus();
  });
  $('[data-cotizacion-deshacer-boton]', pagina)?.addEventListener('click', () => {
    guardar(deshacer);
    cajaDeshacer.hidden = true;
    avisar('Lista recuperada.');
  });
  $$<HTMLInputElement | HTMLTextAreaElement>('[data-cotizacion-dato]', pagina).forEach((c) => c.addEventListener('input', () => {
    datos[c.dataset.cotizacionDato as keyof typeof datos] = c.value.trim().slice(0, 400);
    pintar();
  }));
  const copiar = $<HTMLButtonElement>('[data-cotizacion-copiar]', pagina);
  copiar?.addEventListener('click', async () => {
    const etiqueta = $('span', copiar)!;
    try {
      await navigator.clipboard.writeText(mensaje(leer()));
      etiqueta.textContent = 'Lista copiada';
    } catch {
      etiqueta.textContent = 'No se pudo copiar';
    }
    setTimeout(() => { etiqueta.textContent = 'Copiar lista'; }, 2200);
  });
}

// ----------------------------------------------------------------- página de una familia
// Los botones de arriba dejan a la vista un solo tipo («Selectores», «Pulsadores»…) o todos.
const gruposCaja = $('[data-grupos]');
const gruposBotones = $$<HTMLAnchorElement>('[data-grupo]');
if (gruposCaja && gruposBotones.length) {
  const grupos = $$('.grupo', gruposCaja);
  const ver = (id: string) => {
    gruposCaja.toggleAttribute('data-solo', id !== '');
    grupos.forEach((g) => g.classList.toggle('grupo--fuera', id !== '' && g.id !== id));
    gruposBotones.forEach((b) => (b.dataset.grupo === id ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  };
  gruposBotones.forEach((b) => b.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    ver(b.dataset.grupo!);
    history.replaceState(history.state, '', b.hash);
  }));
  // Un enlace compartido con #tipo abre ese tipo.
  const pedido = location.hash.slice(1);
  if (pedido === 'todas') ver('');
  else if (grupos.some((g) => g.id === pedido)) ver(pedido);
}

// ----------------------------------------------------------------- arranque
leer();
pintar();
// Otra pestaña cambió la lista, o se volvió con «atrás» (la página sale de la caché del navegador).
window.addEventListener('storage', (e) => { if (e.key === CLAVE || e.key === null) { leer(); pintar(); } });
window.addEventListener('pageshow', (e) => { if (e.persisted) { leer(); pintar(); } });
