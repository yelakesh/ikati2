import { urlImagen } from '../../../../../utils/imagen-url';
import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FotoPuenteService } from '../../../../../services/foto-puente.service';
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
  /** «grande» y «fila» se usan en los recomendados de la portada. */
  @Input() forma: 'tarjeta' | 'grande' | 'fila' = 'tarjeta';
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

  private puente = inject(FotoPuenteService);

  // La foto de la tarjeta se convierte en la de la ficha al cambiar de página
  llevarFoto(foto: HTMLImageElement) {
    foto.style.setProperty('view-transition-name', 'ik-foto-producto');
    this.puente.dejar(this.producto.producto.id_producto, foto.src);
  }

  // Misma fórmula que la ficha y la cesta
  get precioFinal(): number {
    const d = parseFloat(this.producto.producto.descuento) || 0;
    return d ? Math.floor((this.precioMin - this.precioMin * (d / 100)) * 100) / 100 : this.precioMin;
  }
}
