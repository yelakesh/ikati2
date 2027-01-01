import { Component, Input, OnChanges } from '@angular/core';
import { CardProductoComponent } from '../../pages/home/body/grid-productos/card-producto/card-producto.component';
import { environment } from '../../../environments/environment';
import { urlImagen } from '../../utils/imagen-url';

const POR_PAGINA = 5; // uno destacado y cuatro al lado

/** Productos recomendados por páginas completas: ninguno queda cortado. */
@Component({
  selector: 'app-escaparate',
  imports: [CardProductoComponent],
  templateUrl: './escaparate.component.html',
})
export class EscaparateComponent implements OnChanges {
  @Input() productos: any[] = [];
  @Input() cargando = false;

  paginas: any[][] = [];
  actual = 0;
  sentido = 1;
  huecos = Array.from({ length: POR_PAGINA });
  private toque: { x: number; y: number } | null = null;

  ngOnChanges() {
    this.paginas = [];
    for (let i = 0; i < this.productos.length; i += POR_PAGINA) this.paginas.push(this.productos.slice(i, i + POR_PAGINA));
    this.actual = 0;
  }

  // Al llegar al final vuelve a empezar
  mover(sentido: number) {
    this.ir((this.actual + sentido + this.paginas.length) % this.paginas.length, sentido);
  }

  ir(pagina: number, sentido = pagina > this.actual ? 1 : -1) {
    if (pagina === this.actual) return;
    this.sentido = sentido;
    this.actual = pagina;
  }

  // Las fotos de la página siguiente se piden al acercarse a los botones
  preparar() {
    for (const p of this.paginas[(this.actual + 1) % this.paginas.length] ?? []) {
      if (p.imagenes[0]) new Image().src = urlImagen(environment.imagenesBase, 'imagenesProductos', p.imagenes[0].nombre);
    }
  }

  empezarToque(e: TouchEvent) {
    this.preparar();
    this.toque = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }

  acabarToque(e: TouchEvent) {
    if (!this.toque || this.paginas.length < 2) return;
    const dx = e.changedTouches[0].clientX - this.toque.x;
    const dy = e.changedTouches[0].clientY - this.toque.y;
    this.toque = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) this.mover(dx < 0 ? 1 : -1);
  }
}
