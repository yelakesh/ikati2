import {
  ChangeDetectionStrategy,
  Component,
  computed,
  EventEmitter,
  Input,
  input,
  Output,
  signal,
  AfterViewInit,
  HostListener
} from '@angular/core';
import { CardProductoComponent } from './card-producto/card-producto.component';
import { NgFor } from '@angular/common';
import { ProductoService } from '../../../../services/producto.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FiltrosComponent } from './filtros/filtros.component';
import { BannerListadoComponent } from '../../../../components/banner-listado/banner-listado.component';
import { BannerAnimalComponent } from '../../../../components/banner-animal/banner-animal.component';

@Component({
  selector: 'app-grid-productos',
  imports: [CardProductoComponent, NgFor, CommonModule, FiltrosComponent, RouterLink, BannerAnimalComponent, BannerListadoComponent],
  templateUrl: './grid-productos.component.html',
  styleUrl: './grid-productos.component.css',
})
export class GridProductosComponent {
  constructor(
    private productoService: ProductoService,
    private route: ActivatedRoute
  ) { }
  productos: any = [];
  productosFiltrados: any = [];
  accion: string | null = '';
  mostrarFiltros = false;
  tamanoEscritorio = window.innerWidth >= 768;

  idAnimal: string | null = null;
  idTipo: string | null = null;

  textoBuscado = '';
  sinResultados = false;
  animalActivo = 0;

  elegirAnimal(id: number) {
    this.animalActivo = id;
    this.productosFiltrados = id ? this.productos.filter((p: any) => p.producto?.id_animal === id) : this.productos;
  }

  get esPaginaAnimal() {
    return this.accion == 'animal' || this.accion == 'animal_tipo';
  }



  ngOnInit(): void {

    this.actualizarModo();

    this.route.paramMap.subscribe(() => {
      this.accion = this.route.snapshot.paramMap.get('accion');
      const filtro1 = this.route.snapshot.paramMap.get('filtro1');
      this.idAnimal = filtro1;
      this.textoBuscado = this.accion == 'buscar' ? (filtro1 ?? '').replace(/%/g, ' ').trim() : '';
      this.sinResultados = false;
      this.animalActivo = 0;
      const filtro2 = this.route.snapshot.paramMap.get('filtro2');
      this.idTipo = this.accion == 'animal_tipo' ? filtro2 : null;

      if (this.accion == 'animal_tipo') {
        this.obtenerProductosPorIdAnimalYTipo({ id: filtro1 }, { id: filtro2 });
      } else if (this.accion == 'animal') {
        this.obtenerProductosPorAnimal({ id: filtro1 });
      } else if (this.accion == 'buscar') {
        this.buscarProductosPorNombre(filtro1);
      } else if (this.accion == 'ofertas') {
        this.obtenerProductosEnOferta();
      } else {
        this.obtenerProductosRecomendados();

      }
    });

  }

  @HostListener('window:resize', [])
  onResize() {
    this.actualizarModo();
  }

  private hacerScroll() {
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 10);
  }

  actualizarModo() {
    this.tamanoEscritorio = window.innerWidth >= 768;

    if (this.tamanoEscritorio) {
      this.mostrarFiltros = true;
    } else {
      this.mostrarFiltros = false;
    }
  }

  toggleFiltros() {
    this.mostrarFiltros = !this.mostrarFiltros;
  }


  obtenerProductosRecomendados() {
    this.productoService.obtenerRecomendados().subscribe({
      next: (res) => {
        this.productos = res.productos;
        this.productosFiltrados = this.productos;
        this.hacerScroll()
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      },
    });
  }

  obtenerProductos() {
    this.productoService.obtenerTodos().subscribe({
      next: (res) => {
        this.productos = res.productos;
        this.productosFiltrados = this.productos;
        this.hacerScroll()
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      },
    });
  }

  obtenerProductosPorAnimal(objAnimal: object) {
    this.productos = [];
    this.productoService.obtenerPorAnimal(objAnimal).subscribe({
      next: (res) => {
        this.productos = res.productos;
        this.productosFiltrados = this.productos;
        this.hacerScroll();
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      },
    });
  }

  obtenerProductosPorIdAnimalYTipo(objAnimal: object, objTipo: object) {
    this.productos = [];
    this.productoService.obtenerPorAnimalYTipo(objAnimal, objTipo).subscribe({
      next: (res) => {
        this.productos = res.productos;
        this.productosFiltrados = this.productos;
        this.hacerScroll();
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      },
    });
  }

  buscarProductosPorNombre(textoBusqueda: string | null) {
    if (textoBusqueda) {
      this.productos = [];
      this.productoService.buscarPorNombre(textoBusqueda).subscribe({
        next: (res) => {
          if (res.productos.length) {
            this.productos = res.productos;
            this.productosFiltrados = this.productos;
            this.hacerScroll();
          } else {
            this.sinResultados = true;
            this.obtenerProductos();
          }
        },
        error: (err) => {
          console.error('Error al obtener productos:', err);
        },
      });
    }
  }
  obtenerProductosEnOferta() {
    this.productos = [];
    this.productosFiltrados = [];
    this.productoService.obtenerEnOferta().subscribe({
      next: (res) => {
        this.productos = res.productos;
        this.productosFiltrados = this.productos;
        this.hacerScroll();
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      },
    });
  }
  filtrar(productosFiltrados: any) {
    this.productosFiltrados = productosFiltrados
  }


}
