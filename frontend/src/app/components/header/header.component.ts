import { AvisoService } from '../../services/aviso.service';
import { Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario.service';
import { AnimalService } from '../../services/animal.service';
import { TipoProductoService } from '../../services/tipo_producto.service';
import { HeaderGridService } from '../../services/header-grid.service';
import { Observable, Subscription, filter } from 'rxjs';
import { CarritoComponent } from "./carrito/carrito.component";
import { CarroService } from '../../services/carro.service';

// Ilustración de cada animal (imagenes/banner) y cómo se nombra en singular
const ARTE: Record<number, { arte: string; singular: string }> = {
  1: { arte: 'perro', singular: 'perro' },
  2: { arte: 'gato', singular: 'gato' },
  3: { arte: 'pajaro', singular: 'pájaro' },
  4: { arte: 'conejo', singular: 'conejo o roedor' },
};


type AnimalMenu = { id: number; nombre: string; tipos: { id: number; tipo: string }[] };
// Cada página monta su propia cabecera: se guarda el último menú para que no se vacíe al navegar
let menuGuardado: AnimalMenu[] = [];

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, CarritoComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit, OnDestroy {
  private aviso = inject(AvisoService);
  usuario!: Observable<any>;
  open = false;
  carritoVisible = false;
  menuAbierto: boolean = false;
  cantidadEnCarrito = 0
  private sub: any
  private subRuta?: Subscription;
  private temporizador?: ReturnType<typeof setTimeout>;

  plegada = false;            // al bajar por la página se esconde la cinta
  abierto: number | null = null; // animal con el panel desplegado
  animalActual: number | null = null;
  cuentaAbierta = false;
  enInicio = false;
  conBarra = true; // la ficha tiene su propia barra de compra
  seccion: 'ofertas' | 'servicios' | null = null;


  constructor(
    private router: Router,
    private usuarioService: UsuarioService,
    private animalService: AnimalService,
    private tiposervice: TipoProductoService,
    private header_grid: HeaderGridService,
    private carroService: CarroService

  ) { }

  showBanner = true;
  animales: AnimalMenu[] = menuGuardado;
  textoBusqueda = ''
  textoBusquedaFormateado = ''

  formatearTexto() {
    this.textoBusquedaFormateado = '%' + (this.textoBusqueda.trim()).replace(' ', '%') + '%'
  }


  ngOnInit() {
    this.usuario = this.usuarioService.usuario;
     this.sub = this.carroService.cantidad$.subscribe(cantidad => {
       this.cantidadEnCarrito = cantidad;
     });
   
    this.cargarAnimales();
    this.leerRuta(this.router.url);
    this.subRuta = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.leerRuta(e.urlAfterRedirects);
        this.abierto = null;
        this.menuAbierto = false;
        this.cuentaAbierta = false;
      });
    this.alDesplazar();
  }

  arte(id: number) {
    return ARTE[id] ?? ARTE[1];
  }

  get animalAbierto() {
    return this.animales.find((a) => a.id === this.abierto) ?? null;
  }

  private leerRuta(url: string) {
    const partes = url.split('?')[0].split('/');
    this.enInicio = partes.join('/') === '/home';
    this.conBarra = !partes.includes('pagina-producto');
    const i = partes.findIndex((p) => p === 'animal' || p === 'animal_tipo');
    this.animalActual = i > -1 ? Number(partes[i + 1]) : null;
    this.seccion = partes.includes('ofertas') ? 'ofertas' : partes.includes('servicios') ? 'servicios' : null;
  }

  // Margen entre umbrales para que la cabecera no parpadee justo en el límite
  @HostListener('window:scroll')
  alDesplazar() {
    const y = window.scrollY;
    if (!this.plegada && y > 90) this.plegada = true;
    else if (this.plegada && y < 10) this.plegada = false;
  }

  abrirPanel(id: number, espera = 120) {
    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => (this.abierto = id), this.abierto === null ? espera : 0);
  }

  cerrarPanel(espera = 180) {
    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => (this.abierto = null), espera);
  }

  salirFoco(evento: FocusEvent) {
    const nav = evento.currentTarget as HTMLElement;
    if (!nav.contains(evento.relatedTarget as Node)) this.cerrarPanel(0);
  }

  irABuscar() {
    if (!this.textoBusqueda.trim()) return;
    this.formatearTexto();
    this.router.navigate(['/home', 'buscar', this.textoBusquedaFormateado]);
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
    this.subRuta?.unsubscribe();
    clearTimeout(this.temporizador);
      
  }

  entrarComoInvitado() {
    this.usuarioService.entrarComoInvitado().subscribe({
      next: () => this.router.navigate(['/home']),
      error: () => this.aviso.mostrar('No se ha podido entrar como invitado'),
    });
  }

  cestaSinSesion() {
    this.aviso.mostrar('Entra o prueba como invitado para usar la cesta');
    this.router.navigate(['/gestion-cuentas']);
  }

  logOut() {
    this.usuarioService.logOut();
    this.router.navigate(['/logout']);
  }

  cargarAnimales() {
    this.animalService.obtenerAnimales().subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          // Se esperan todos para que el menú salga siempre en el mismo orden
          Promise.all(
            respuesta.animales.map(async (a: { id: number; nombre: string }) => ({
              id: a.id,
              nombre: a.nombre,
              tipos: await this.cargarTipos({ idAnimal: a.id, tipo: a.nombre }),
            }))
          ).then((animales) => (this.animales = menuGuardado = animales.sort((x, y) => x.id - y.id)));
        }
      },
      error: () => {
        this.aviso.mostrar('Error en la carga de animales');
      },
    });
  }

  async cargarTipos(objAnimal: {
    idAnimal: number;
    tipo: string;
  }): Promise<{ id: number; tipo: string }[]> {
    try {
      const respuesta = await this.tiposervice
        .obtenerPorIdAnimal(objAnimal)
        .toPromise();

      if (respuesta.ok) {
        return respuesta.tipo_Producto;
      } else {
        return [];
      }
    } catch (error) {
      console.error('Error cargando tipos:', error);
      return [];
    }
  }

  toogleCarrito() {
    this.carritoVisible = !this.carritoVisible
  }

  actualizarCantidadCarrito(nuevaCantidad: number) {
    this.cantidadEnCarrito = nuevaCantidad;
  }

  // filtrarPorAnimal(objAnimal: object) {
  //   this.header_grid.porAnimal$.next(objAnimal);
  // }

  // filtrarPorAnimalYTipo(objAnimal: object, objTipo: object) {
  //   this.header_grid.porAnimalYTipo$.next({objAnimal, objTipo});
  // }
}

