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
  precioMin: number = 0;
  precioMax: number = 0;
  valoracion = 0;
  descuento = 0
  ngOnInit(): void {
   
    this.descuento =
      this.producto.producto.descuento && this.producto.producto.descuento != 0
        ? (100-this.producto.producto.descuento)
        : 1;    
    this.calcularPrecios();
    this.valoracion = 100 - this.producto.producto.valoracion * 20;
  }
  calcularPrecios() {
        
    this.precioMin = this.producto.variantes[0].precio;
    this.producto.variantes.forEach((variante: any) => {
      if (parseInt(variante.precio) > this.precioMax) {
        this.precioMax = variante.precio;
      }
      if (parseInt(variante.precio) < this.precioMin) {
        this.precioMin = variante.precio;
      }
    });
  }

    darFormatoDescuento(price:string){
    const d= parseFloat(price)

    const descuentoFormateado=Math.floor(d)+"%"
    return descuentoFormateado
  }
}
