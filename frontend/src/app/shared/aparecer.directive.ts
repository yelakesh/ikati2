import { Directive, ElementRef, NgZone, OnDestroy, OnInit, inject } from '@angular/core';
import { sinMovimiento } from '../utils/movimiento';

/**
 * Marca un bloque con «por-ver» hasta que entra en pantalla y entonces pone «visto».
 * El estado inicial lo añade esta directiva: sin ella, o con movimiento reducido, todo se ve desde el principio.
 */
@Directive({ selector: '[ikAparecer]' })
export class AparecerDirective implements OnInit, OnDestroy {
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private zona = inject(NgZone);
  private vigia?: IntersectionObserver;

  ngOnInit() {
    if (sinMovimiento() || !('IntersectionObserver' in window)) return;
    this.el.classList.add('por-ver');
    this.zona.runOutsideAngular(() => {
      this.vigia = new IntersectionObserver(
        ([entrada]) => {
          if (!entrada.isIntersecting) return;
          this.el.classList.replace('por-ver', 'visto');
          this.vigia?.disconnect();
        },
        { rootMargin: '0px 0px -15% 0px' }
      );
      this.vigia.observe(this.el);
    });
  }

  ngOnDestroy() {
    this.vigia?.disconnect();
  }
}
