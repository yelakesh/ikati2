import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { marcasDe } from '../banner-animal/marcas';

const ANIMALES = [
  { id: 1, nombre: 'Perros' },
  { id: 2, nombre: 'Gatos' },
  { id: 3, nombre: 'Pájaros' },
  { id: 4, nombre: 'Conejos y roedores' },
];

/** Franja de Ofertas y de la búsqueda, con pestañas para quedarse con un animal. */
@Component({
  selector: 'app-banner-listado',
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './banner-listado.component.html',
})
export class BannerListadoComponent implements OnChanges {
  @Input({ required: true }) modo: 'ofertas' | 'buscar' = 'ofertas';
  @Input() productos: any[] = [];
  @Input() texto = '';
  @Input() sinResultados = false;
  @Input() animalActivo = 0;
  @Output() animalActivoChange = new EventEmitter<number>();

  pestanas: { id: number; nombre: string }[] = [];
  marcas: { nombre: string; imagen: string }[] = [];
  descuentoMaximo = 0;
  nuevaBusqueda = '';

  constructor(private router: Router) {}

  ngOnChanges(cambios: SimpleChanges) {
    if (cambios['texto']) this.nuevaBusqueda = this.texto;
    if (cambios['productos']) {
      const lista = this.productos ?? [];
      this.pestanas = ANIMALES.filter((a) => lista.some((p) => p.producto?.id_animal === a.id));
      this.marcas = marcasDe(lista);
      this.descuentoMaximo = Math.round(Math.max(0, ...lista.map((p) => Number(p.producto?.descuento) || 0)));
    }
  }

  buscar() {
    const termino = this.nuevaBusqueda.trim();
    if (termino) this.router.navigate(['/home', 'buscar', '%' + termino.replace(/\s+/g, '%') + '%']);
  }
}
