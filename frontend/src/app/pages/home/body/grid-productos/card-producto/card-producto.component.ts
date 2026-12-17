import { urlImagen } from '../../../../../utils/imagen-url';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../../../../../environments/environment';

@Component({
  selector: 'app-card-producto',
  imports: [RouterLink, CommonModule],
  templateUrl: './card-producto.component.html',
  styleUrl: './card-producto.component.css',
})
export class CardProductoComponent {
  imagenesBase = environment.imagenesBase;
  urlImagen = urlImagen;
  @Input() producto: any;
  precioMin = 0;
  precioMax = 0;
  descuento = 0;
  valoracion = 0;

  ngOnInit(): void {
    const precios: number[] = this.producto.variantes.map((v: any) => parseFloat(v.precio) || 0);
    this.precioMin = Math.min(...precios);
    this.precioMax = Math.max(...precios);
    this.descuento = Math.floor(parseFloat(this.producto.producto.descuento) || 0);
    this.valoracion = parseFloat(this.producto.producto.valoracion) || 0;
  }

  // Misma fórmula que la ficha y la cesta
  get precioFinal(): number {
    const d = parseFloat(this.producto.producto.descuento) || 0;
    return d ? Math.floor((this.precioMin - this.precioMin * (d / 100)) * 100) / 100 : this.precioMin;
  }
}
