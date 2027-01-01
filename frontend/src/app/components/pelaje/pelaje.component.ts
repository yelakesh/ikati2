import { AfterViewInit, Component, ElementRef, Input, NgZone, OnChanges, OnDestroy, ViewChild, inject } from '@angular/core';
import { sinMovimiento } from '../../utils/movimiento';

export type Arte = 'perro' | 'gato' | 'conejo' | 'pajaro';

// Forma de un animal: posición (0-1 del lienzo), dirección y color de cada pelo
interface Forma { x: Float32Array; y: Float32Array; ang: Float32Array; largo: Float32Array; color: Uint16Array; paleta: string[]; razon: number; aumento: number; lado: boolean }

// Las ilustraciones usan estos cuatro azules; cada pelo toma el más cercano con una ligera variación
const AZULES = [[11, 27, 112], [34, 71, 214], [58, 104, 245], [107, 147, 255]];
// Aumento de cada retrato: el cuerpo se corta por abajo para que la cara gane tamaño
const AUMENTO: Record<Arte, number> = { perro: 1.28, gato: 1.38, conejo: 1.08, pajaro: 1.05 };

const DURACION = 1100; // ms que tardan los pelos en pasar de un animal a otro

/**
 * Retrato de un animal hecho con miles de pelos sobre un canvas. Al pasar el ratón o el dedo,
 * los pelos se peinan en esa dirección; al cambiar de animal, se recolocan.
 * Debajo está la ilustración fija, que es lo que se ve sin canvas o con movimiento reducido.
 */
@Component({
  selector: 'app-pelaje',
  template: `
    <img [src]="'imagenes/banner/' + animal + '.webp'" alt="" [class.oculta]="activo" draggable="false">
    <canvas #lienzo aria-hidden="true"></canvas>
  `,
  host: { class: 'ik-pelaje', 'aria-hidden': 'true' },
})
export class PelajeComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() animal: Arte = 'perro';
  @ViewChild('lienzo') lienzo!: ElementRef<HTMLCanvasElement>;
  activo = false;

  private zona = inject(NgZone);
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private ctx: CanvasRenderingContext2D | null = null;
  private cancelar = new AbortController();
  private tamano?: ResizeObserver;
  private vigia?: IntersectionObserver;

  private n = 0;
  private ancho = 0;
  private alto = 0;
  private formas = new Map<Arte, Forma>();
  private actual?: Forma;
  private desde?: { x: Float32Array; y: Float32Array; ang: Float32Array; forma: Forma };
  private inicioCambio = 0;
  // Inclinación de cada pelo al peinarlo
  private bx = new Float32Array(0);
  private by = new Float32Array(0);
  private azar = new Float32Array(0);

  private cuadro = 0;
  private visible = false;
  private saludado = false;
  private saludo = 0; // inicio de la caricia de muestra
  private puntero: { x: number; y: number } | null = null;
  private trazos: [number, number, number, number][] = [];
  private pedido = 0;

  ngAfterViewInit() {
    if (sinMovimiento()) return;
    this.ctx = this.lienzo.nativeElement.getContext('2d');
    if (!this.ctx) return;
    this.zona.runOutsideAngular(() => this.preparar());
  }

  ngOnChanges() {
    if (this.ctx) this.zona.runOutsideAngular(() => this.mostrar(this.animal));
  }

  ngOnDestroy() {
    this.cancelar.abort();
    this.tamano?.disconnect();
    this.vigia?.disconnect();
    cancelAnimationFrame(this.cuadro);
    this.ctx = null;
  }

  private preparar() {
    this.n = innerWidth < 768 ? 8000 : 15000;
    this.bx = new Float32Array(this.n);
    this.by = new Float32Array(this.n);
    this.azar = Float32Array.from({ length: this.n }, () => Math.random());

    const señal = { signal: this.cancelar.signal, passive: true };
    this.el.addEventListener('pointermove', (e) => this.acariciar(e), señal);
    for (const fin of ['pointerleave', 'pointerup', 'pointercancel']) {
      this.el.addEventListener(fin, () => (this.puntero = null), señal);
    }

    this.tamano = new ResizeObserver(() => this.medir());
    this.tamano.observe(this.el);
    this.vigia = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible) this.despertar();
      if (e.intersectionRatio > 0.45 && !this.saludado && this.actual) this.saludar();
    }, { threshold: [0, 0.5] });
    this.vigia.observe(this.el);

    this.medir();
    this.mostrar(this.animal);
  }

  private medir() {
    const r = this.el.getBoundingClientRect();
    if (!r.width || !this.ctx) return;
    const escala = Math.min(devicePixelRatio || 1, innerWidth < 768 ? 1.5 : 2);
    this.ancho = r.width;
    this.alto = r.height;
    const c = this.lienzo.nativeElement;
    c.width = Math.round(r.width * escala);
    c.height = Math.round(r.height * escala);
    this.ctx.setTransform(escala, 0, 0, escala, 0, 0);
    if (this.actual) this.pintar(performance.now());
  }

  private async mostrar(animal: Arte) {
    const turno = ++this.pedido;
    let forma = this.formas.get(animal);
    if (!forma) {
      try {
        forma = await this.leerForma(animal);
      } catch {
        return; // se queda la ilustración fija
      }
      this.formas.set(animal, forma);
    }
    if (turno !== this.pedido || !this.ctx || forma === this.actual) return;

    if (this.actual) {
      // Se parte de donde está cada pelo ahora, aunque el cambio anterior no haya terminado
      const ahora = performance.now();
      const x = new Float32Array(this.n), y = new Float32Array(this.n), ang = new Float32Array(this.n);
      for (let i = 0; i < this.n; i++) {
        const p = this.avance(i, ahora);
        const d = this.desde;
        x[i] = d ? d.x[i] + (this.actual.x[i] - d.x[i]) * p : this.actual.x[i];
        y[i] = d ? d.y[i] + (this.actual.y[i] - d.y[i]) * p : this.actual.y[i];
        ang[i] = this.actual.ang[i];
      }
      this.desde = { x, y, ang, forma: this.actual };
      this.inicioCambio = ahora;
    } else {
      this.zona.run(() => (this.activo = true));
    }
    this.actual = forma;
    this.despertar();
    if (this.visible && !this.saludado) this.saludar();
  }

  // Lee la ilustración y reparte los pelos por su silueta siguiendo el relieve del dibujo
  private async leerForma(animal: Arte): Promise<Forma> {
    const img = new Image();
    img.src = `imagenes/banner/${animal}.webp`;
    await img.decode();
    const W = 240;
    const H = Math.round((W * img.naturalHeight) / img.naturalWidth);
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true })!;
    g.drawImage(img, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data;
    const luz = (x: number, y: number) => {
      const k = (Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))) * 4;
      return (d[k] + d[k + 1] + d[k + 2]) * (d[k + 3] / 255);
    };

    const dentro: number[] = [];
    for (let k = 0; k < W * H; k++) if (d[k * 4 + 3] > 140) dentro.push(k);

    // Orden por franjas: al cambiar de animal cada pelo va a una zona parecida y el movimiento se entiende
    const elegidos = Array.from({ length: this.n }, (_, i) => dentro[Math.floor(((i + Math.random()) / this.n) * dentro.length)]);

    const f: Forma = {
      x: new Float32Array(this.n), y: new Float32Array(this.n), ang: new Float32Array(this.n),
      largo: new Float32Array(this.n), color: new Uint16Array(this.n), paleta: [], razon: W / H, aumento: AUMENTO[animal], lado: animal === 'pajaro',
    };
    const indices = new Map<string, number>();
    elegidos.forEach((k, i) => {
      const px = k % W, py = Math.floor(k / W);
      f.x[i] = (px + Math.random()) / W - 0.5;
      f.y[i] = (py + Math.random()) / H;
      const gx = luz(px + 4, py) - luz(px - 4, py);
      const gy = luz(px, py + 4) - luz(px, py - 4);
      // El pelo cae y se abre desde el centro; en los bordes del dibujo sigue el contorno
      let dx = f.x[i] * 1.5, dy = 0.85;
      const fuerza = Math.hypot(gx, gy);
      if (fuerza > 60) {
        let tx = -gy / fuerza, ty = gx / fuerza;
        if (tx * dx + ty * dy < 0) { tx = -tx; ty = -ty; }
        dx = dx * 0.5 + tx * 0.9; dy = dy * 0.5 + ty * 0.9;
      }
      f.ang[i] = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.55;
      f.largo[i] = (fuerza > 150 ? 0.6 : 1) * (0.7 + Math.random() * 0.6);
      const tono = 0.88 + Math.floor(Math.random() * 5) * 0.07;
      const base = AZULES.reduce((m, c) => {
        const lejos = (q: number[]) => Math.abs(q[0] - d[k * 4]) + Math.abs(q[1] - d[k * 4 + 1]) + Math.abs(q[2] - d[k * 4 + 2]);
        return lejos(c) < lejos(m) ? c : m;
      });
      const color = `rgb(${base.map((v) => Math.min(255, Math.round(v * tono))).join()})`;
      let id = indices.get(color);
      if (id === undefined) {
        id = indices.size;
        indices.set(color, id);
        f.paleta.push(color);
      }
      f.color[i] = id;
    });
    return f;
  }

  private caja(f: Forma) {
    const h = Math.min(this.alto * f.aumento, (this.ancho * 0.94) / f.razon);
    const w = h * f.razon;
    // El pájaro entra por el borde derecho; los demás van centrados
    return { w, h, y: Math.max(0, this.alto - h), cx: f.lado ? this.ancho - w / 2 + 4 : this.ancho / 2 };
  }

  private avance(i: number, ahora: number) {
    if (!this.desde) return 1;
    const t = Math.min(1, Math.max(0, ((ahora - this.inicioCambio) / DURACION) * 1.35 - this.azar[i] * 0.35));
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  private acariciar(e: PointerEvent) {
    const r = this.el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (this.puntero) this.trazos.push([x, y, x - this.puntero.x, y - this.puntero.y]);
    this.puntero = { x, y };
    this.saludo = 0;
    this.saludado = true;
    this.despertar();
  }

  // Una caricia sola al llegar a la sección: enseña que se puede tocar
  private saludar() {
    this.saludado = true;
    this.saludo = performance.now() + 500;
    this.despertar();
  }

  private despertar() {
    if (!this.cuadro && this.visible && this.ctx) this.cuadro = requestAnimationFrame((t) => this.paso(t));
  }

  private paso(ahora: number) {
    this.cuadro = 0;
    if (!this.ctx || !this.actual || !this.visible) return;

    if (this.saludo) {
      const t = (ahora - this.saludo) / 1300;
      if (t > 1) this.saludo = 0;
      else if (t > 0) {
        const x = this.ancho * (0.2 + 0.6 * t);
        const y = this.alto * (0.42 + Math.sin(t * Math.PI * 2) * 0.16);
        this.trazos.push([x, y, this.ancho * 0.012, Math.cos(t * Math.PI * 2) * 7]);
      }
    }

    const quieto = this.pintar(ahora);
    if (this.desde && ahora - this.inicioCambio > DURACION) this.desde = undefined;
    if (!quieto || this.desde || this.saludo) this.despertar();
  }

  /** Dibuja un fotograma y dice si ya no queda nada en movimiento. */
  private pintar(ahora: number): boolean {
    const ctx = this.ctx!, f = this.actual!, d = this.desde;
    const a = this.caja(f), b = d ? this.caja(d.forma) : a;
    const base = Math.max(5.5, a.h / 56);
    const radio = Math.max(46, a.h * 0.13);
    const caminos = new Map<string, Path2D>();
    let energia = 0;

    for (let i = 0; i < this.n; i++) {
      const p = this.avance(i, ahora);
      let x = a.cx + f.x[i] * a.w, y = a.y + f.y[i] * a.h;
      if (d && p < 1) {
        const x0 = b.cx + d.x[i] * b.w, y0 = b.y + d.y[i] * b.h;
        const curva = Math.sin(p * Math.PI) * (this.azar[i] - 0.5) * 90;
        x = x0 + (x - x0) * p + curva;
        y = y0 + (y - y0) * p - Math.abs(curva) * 0.6;
      }

      for (const [tx, ty, vx, vy] of this.trazos) {
        const ex = x - tx, ey = y - ty;
        const q = ex * ex + ey * ey;
        if (q < radio * radio) {
          const peso = (1 - Math.sqrt(q) / radio) * 0.16;
          this.bx[i] += vx * peso;
          this.by[i] += vy * peso;
        }
      }
      const m = Math.hypot(this.bx[i], this.by[i]);
      if (m > 2.4) { this.bx[i] *= 2.4 / m; this.by[i] *= 2.4 / m; }

      let hx = Math.cos(f.ang[i]) + this.bx[i], hy = Math.sin(f.ang[i]) + this.by[i];
      const largo = (base * f.largo[i]) / (Math.hypot(hx, hy) || 1);
      hx *= largo; hy *= largo;
      this.bx[i] *= 0.968; this.by[i] *= 0.968; // vuelve despacio a su sitio
      energia = Math.max(energia, m);

      const forma = d && p < 0.5 ? d.forma : f;
      const color = forma.paleta[forma.color[i]];
      let camino = caminos.get(color);
      if (!camino) caminos.set(color, (camino = new Path2D()));
      camino.moveTo(x, y);
      camino.lineTo(x + hx, y + hy);
    }
    this.trazos.length = 0;

    ctx.clearRect(0, 0, this.ancho, this.alto);
    ctx.lineWidth = Math.max(1.3, a.h / 290);
    for (const [color, camino] of caminos) {
      ctx.strokeStyle = color;
      ctx.stroke(camino);
    }
    return energia < 0.02;
  }
}
