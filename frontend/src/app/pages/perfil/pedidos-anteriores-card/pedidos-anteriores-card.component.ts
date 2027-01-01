import { urlImagen } from '../../../utils/imagen-url';
import { Component, Input, SimpleChanges } from '@angular/core';
import { UsuarioService } from '../../../services/usuario.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-pedidos-anteriores-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './pedidos-anteriores-card.component.html',
  styleUrl: './pedidos-anteriores-card.component.css',
})
export class PedidosAnterioresCardComponent {
  imagenesBase = environment.imagenesBase;
  urlImagen = urlImagen;
  constructor(private usuarioService: UsuarioService) {}

  @Input() usuario: any;
  compras: any[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['usuario'] && changes['usuario'].currentValue) {
      if (this.usuario.id) {
        this.cargarCompras()
      }
      
    }
  }
  ngOnInit(): void {
  }

  async cargarCompras() {
    this.usuarioService
      .obtenerComprasConProductosPorIdUsuario(this.usuario.id)
      .subscribe({
        next: (res: any) => {
          if (res.ok) {
            // Los más recientes primero
            this.compras = [...res.resultado].sort(
              (a, b) => +new Date(b.compra.fecha) - +new Date(a.compra.fecha) || b.compra.id - a.compra.id
            );
          }
        },
        error: (err) => {},
      });
  }
  
}
