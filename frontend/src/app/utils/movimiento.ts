import type { gsap as Gsap } from 'gsap';
import type { Flip as TipoFlip } from 'gsap/Flip';

export const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const SUAVE = 'cubic-bezier(0.16, 1, 0.3, 1)'; // la misma curva que --ik-ease

export interface Movimiento {
  gsap: typeof Gsap;
  Flip: typeof TipoFlip;
}

let carga: Promise<Movimiento> | undefined;

/** GSAP se descarga aparte y una sola vez, para no retrasar la primera pantalla. */
export function cargarMovimiento(): Promise<Movimiento> {
  return (carga ??= Promise.all([import('gsap'), import('gsap/Flip')]).then(([g, f]) => {
    g.gsap.registerPlugin(f.Flip);
    return { gsap: g.gsap, Flip: f.Flip };
  }));
}

/** La foto del producto viaja hasta el botón de la cesta. */
export function volarACesta(foto: HTMLElement | null) {
  // En móvil la cesta está en la barra inferior: se toma la que se vea
  const cesta = [...document.querySelectorAll<HTMLElement>('.ik-cesta, .ik-abajo-cesta')].find((e) => e.getBoundingClientRect().width > 0);
  if (!foto || !cesta || sinMovimiento()) return;
  const a = foto.getBoundingClientRect();
  const b = cesta.getBoundingClientRect();
  if (!a.width || a.bottom < 0) return;

  const copia = foto.cloneNode() as HTMLElement;
  copia.removeAttribute('id');
  copia.className = 'ik-vuelo';
  copia.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
  document.body.append(copia);

  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const escala = 28 / a.width;
  copia
    .animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.8 - 30}px) scale(${(1 + escala) / 3})`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(${escala})`, opacity: 0.2 },
      ],
      { duration: 620, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' }
    )
    .finished.finally(() => copia.remove());
}

/** Puñado de huellas y croquetas que salta al completar un pedido. */
export function celebrar(origen: HTMLElement) {
  if (sinMovimiento()) return;
  const caja = origen.getBoundingClientRect();
  const lienzo = document.createElement('canvas');
  const ctx = lienzo.getContext('2d');
  if (!ctx) return;
  const escala = Math.min(devicePixelRatio || 1, 2);
  lienzo.className = 'ik-celebracion';
  lienzo.width = innerWidth * escala;
  lienzo.height = innerHeight * escala;
  document.body.append(lienzo);

  const colores = ['#1d3fe0', '#d7ff3a', '#ff4a3d', '#0b1033'];
  const piezas = Array.from({ length: 46 }, (_, i) => {
    const angulo = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
    const fuerza = 420 + Math.random() * 520;
    return {
      x: caja.left + caja.width / 2, y: caja.top + 20,
      vx: Math.cos(angulo) * fuerza, vy: Math.sin(angulo) * fuerza,
      giro: Math.random() * 6, vgiro: (Math.random() - 0.5) * 9,
      t: 5 + Math.random() * 6, color: colores[i % colores.length], huella: i % 3 !== 0,
    };
  });

  const inicio = performance.now();
  let antes = inicio;
  const paso = (ahora: number) => {
    const dt = Math.min((ahora - antes) / 1000, 0.04);
    const vida = (ahora - inicio) / 1700;
    antes = ahora;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    if (vida >= 1) return lienzo.remove();
    ctx.globalAlpha = Math.min(1, (1 - vida) * 3);
    for (const p of piezas) {
      p.vy += 1150 * dt;
      p.vx *= 1 - 0.9 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.giro += p.vgiro * dt;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.giro);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.huella) {
        ctx.ellipse(0, p.t * 0.35, p.t * 0.75, p.t * 0.6, 0, 0, 7);
        for (const [hx, hy] of [[-0.95, -0.35], [-0.35, -0.9], [0.35, -0.9], [0.95, -0.35]]) {
          ctx.moveTo(hx * p.t + p.t * 0.3, hy * p.t);
          ctx.arc(hx * p.t, hy * p.t, p.t * 0.3, 0, 7);
        }
      } else {
        ctx.arc(0, 0, p.t * 0.6, 0, 7);
      }
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
