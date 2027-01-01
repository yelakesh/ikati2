import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TipoProductoService } from '../../services/tipo_producto.service';
import { marcasDe } from './marcas';

// escala: alto de la ilustración respecto a la franja; ojos: altura de los ojos dentro de la imagen
const ANIMALES: Record<string, { nombre: string; para: string; arte: string; escala: number; ojos: number }> = {
  '1': { nombre: 'Perros', para: 'perros', arte: 'perro', escala: 1.75, ojos: 0.32 },
  '2': { nombre: 'Gatos', para: 'gatos', arte: 'gato', escala: 1.95, ojos: 0.31 },
  '3': { nombre: 'Pájaros', para: 'pájaros', arte: 'pajaro', escala: 1.55, ojos: 0.27 },
  '4': { nombre: 'Conejos y roedores', para: 'conejos y roedores', arte: 'conejo', escala: 1.9, ojos: 0.38 },
};

/** Franja de cabecera de cada animal, con las pestañas de tipo de producto debajo. */
@Component({
  selector: 'app-banner-animal',
  imports: [NgFor, NgIf, RouterLink],
  templateUrl: './banner-animal.component.html',
})
export class BannerAnimalComponent implements OnChanges {
  @Input({ required: true }) idAnimal = '';
  @Input() idTipo: string | null = null;
  @Input() productos: any[] = [];
  @Input() filtrosAbiertos = false;
  @Output() alternarFiltros = new EventEmitter<void>();

  animal = ANIMALES['1'];
  tipos: { id: number; tipo: string }[] = [];
  marcas: { nombre: string; imagen: string }[] = [];

  constructor(private tipoService: TipoProductoService) {}

  ngOnChanges(cambios: SimpleChanges) {
    if (cambios['idAnimal']) {
      this.animal = ANIMALES[this.idAnimal] ?? ANIMALES['1'];
      this.cargarTipos(this.idAnimal);
    }
    if (cambios['productos']) {
      this.marcas = marcasDe(this.productos);
    }
  }

  private cargarTipos(idAnimal: string) {
    this.tipos = [];
    this.tipoService.obtenerPorIdAnimal({ idAnimal: Number(idAnimal), tipo: this.animal.nombre }).subscribe({
      next: (res) => {
        // si ya se ha cambiado de animal, se ignora la respuesta
        if (res.ok && idAnimal === this.idAnimal) this.tipos = res.tipo_Producto;
      },
      error: (err) => console.error('Error cargando tipos:', err),
    });
  }
}
