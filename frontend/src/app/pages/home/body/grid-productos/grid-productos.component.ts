import { Component, DestroyRef, ElementRef, HostListener, NgZone, OnInit, ViewChild, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule, ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, Scroll } from '@angular/router';
import { Observable, Subscription, filter } from 'rxjs';
import { CardProductoComponent } from './card-producto/card-producto.component';
import { ProductoService } from '../../../../services/producto.service';
import { FiltrosComponent } from './filtros/filtros.component';
import { BannerListadoComponent } from '../../../../components/banner-listado/banner-listado.component';
import { BannerAnimalComponent } from '../../../../components/banner-animal/banner-animal.component';
import { EscaparateComponent } from '../../../../components/escaparate/escaparate.component';
import { Movimiento, cargarMovimiento, sinMovimiento } from '../../../../utils/movimiento';

@Component({
  selector: 'app-grid-productos',
  imports: [CardProductoComponent, EscaparateComponent, CommonModule, FiltrosComponent, RouterLink, BannerAnimalComponent, BannerListadoComponent],
  templateUrl: './grid-productos.component.html',
  styleUrl: './grid-productos.component.css',
})
export class GridProductosComponent implements OnInit {
  private productoService = inject(ProductoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private ventana = inject(ViewportScroller);
  private zona = inject(NgZone);
  private destruir = inject(DestroyRef);

  @ViewChild('rejilla') rejilla?: ElementRef<HTMLElement>;
  @ViewChild(FiltrosComponent) filtros?: FiltrosComponent;

  productos: any[] = [];
  productosFiltrados: any[] = [];
  accion: string | null = '';
  tamanoEscritorio = window.innerWidth >= 768;
  mostrarFiltros = this.tamanoEscritorio;

  cargando = true;
  error = false;
  huecos = Array.from({ length: 10 });

  idAnimal: string | null = null;
  idTipo: string | null = null;

  textoBuscado = '';
  sinResultados = false;
  animalActivo = 0;

  private peticion?: Subscription;
  private posicion: [number, number] | null = null; // adónde volver al usar «atrás»
  private mov?: Movimiento;

  get esPaginaAnimal() {
    return this.accion == 'animal' || this.accion == 'animal_tipo';
  }

  get conFiltros() {
    return !!this.accion && this.accion != 'ofertas' && this.accion != 'buscar';
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destruir)).subscribe((p) => {
      this.accion = p.get('accion');
      this.idAnimal = p.get('filtro1');
      this.idTipo = this.accion == 'animal_tipo' ? p.get('filtro2') : null;
      this.textoBuscado = this.accion == 'buscar' ? (p.get('filtro1') ?? '').replace(/%/g, ' ').trim() : '';
      this.animalActivo = 0;
      this.cargar();
    });

    // El router intenta recuperar la posición antes de que lleguen los productos; se repite al cargarlos
    this.router.events
      .pipe(filter((e): e is Scroll => e instanceof Scroll), takeUntilDestroyed(this.destruir))
      .subscribe((e) => {
        this.posicion = e.position;
        if (!this.cargando) this.recuperarPosicion();
      });

    if (!sinMovimiento()) cargarMovimiento().then((m) => (this.mov = m), () => {});
  }

  @HostListener('window:resize')
  onResize() {
    // Solo cuenta cruzar el umbral: en el móvil, la barra del navegador también dispara este evento
    const escritorio = window.innerWidth >= 768;
    if (escritorio === this.tamanoEscritorio) return;
    this.tamanoEscritorio = this.mostrarFiltros = escritorio;
  }

  toggleFiltros() {
    this.mostrarFiltros = !this.mostrarFiltros;
  }

  porId = (_: number, p: any) => p.producto.id_producto;

  cargar() {
    const s = this.productoService;
    this.sinResultados = false;
    switch (this.accion) {
      case 'animal_tipo':
        return this.pedir(s.obtenerPorAnimalYTipo({ id: this.idAnimal }, { id: this.idTipo }));
      case 'animal':
        return this.pedir(s.obtenerPorAnimal({ id: this.idAnimal }));
      case 'buscar':
        return this.pedir(s.buscarPorNombre(this.route.snapshot.paramMap.get('filtro1') ?? ''), true);
      case 'ofertas':
        return this.pedir(s.obtenerEnOferta());
      default:
        return this.pedir(s.obtenerRecomendados());
    }
  }

  private pedir(peticion: Observable<any>, esBusqueda = false) {
    this.peticion?.unsubscribe();
    this.productos = [];
    this.productosFiltrados = [];
    this.cargando = true;
    this.error = false;
    this.peticion = peticion.pipe(takeUntilDestroyed(this.destruir)).subscribe({
      next: (res) => {
        if (esBusqueda && !res.productos?.length) {
          // Sin resultados se enseña todo el catálogo, con el aviso en la franja
          this.sinResultados = true;
          this.pedir(this.productoService.obtenerTodos());
          return;
        }
        this.productos = res.productos ?? [];
        this.productosFiltrados = this.productos;
        this.cargando = false;
        this.recuperarPosicion();
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
        this.cargando = false;
        this.error = true;
      },
    });
  }

  private recuperarPosicion() {
    const destino = this.posicion;
    this.posicion = null;
    if (destino) setTimeout(() => this.ventana.scrollToPosition(destino));
  }

  elegirAnimal(id: number) {
    this.animalActivo = id;
    this.recolocar(id ? this.productos.filter((p) => p.producto?.id_animal === id) : this.productos);
  }

  filtrar(productosFiltrados: any) {
    this.recolocar(productosFiltrados);
  }

  quitarFiltros() {
    if (this.conFiltros) this.filtros?.limpiar();
    else this.elegirAnimal(0);
  }

  // Las tarjetas que se quedan se deslizan a su nuevo sitio en lugar de saltar
  private recolocar(nuevos: any[]) {
    const caja = this.rejilla?.nativeElement;
    if (!this.mov || !caja || this.cargando) {
      this.productosFiltrados = nuevos;
      return;
    }
    const { Flip, gsap } = this.mov;
    const antes = Flip.getState(caja.children);
    this.productosFiltrados = nuevos;
    this.zona.runOutsideAngular(() =>
      setTimeout(() =>
        Flip.from(antes, {
          targets: caja.children,
          duration: 0.35,
          ease: 'power3.out',
          onEnter: (e) => gsap.fromTo(e, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.25, clearProps: 'all' }),
        })
      )
    );
  }
}
