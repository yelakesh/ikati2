import { Component, DestroyRef, ElementRef, Input, Output, EventEmitter, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../../services/producto.service';
import { UsuarioService } from '../../../services/usuario.service';
import { CarroService } from '../../../services/carro.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CardProductocestaComponent } from './card-productocesta/card-productocesta.component';
import { trigger, transition, style, animate } from '@angular/animations';
import { CuponService } from '../../../services/cupon.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { celebrar } from '../../../utils/movimiento';
import { A11yModule } from '@angular/cdk/a11y';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-carrito',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    CardProductocestaComponent,
    A11yModule,
  ],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css'],
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateX(100%)' }),
        animate(
          '380ms cubic-bezier(0.32, 0.72, 0, 1)',
          style({ transform: 'translateX(0)' })
        ),
      ]),
      transition(':leave', [
        animate(
          '240ms cubic-bezier(0.32, 0.72, 0, 1)',
          style({ transform: 'translateX(100%)' })
        ),
      ]),
    ]),
    trigger('fadeOverlay', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [animate('300ms', style({ opacity: 0 }))]),
    ]),
  ],
})
export class CarritoComponent implements OnInit {
  constructor(
    private ProductoService: ProductoService,
    private CarroService: CarroService,
    private usuarioService: UsuarioService,
    private cuponService: CuponService,
    private snackBar: MatSnackBar
  ) { }

  @Input() visible = false;
  @Output() cerrado = new EventEmitter<void>();
  @Output() cantidadProductosChange = new EventEmitter<number>();

  id_usuario: any;
  id_producto: any;
  producto: any;
  productosTablaCarro: any;
  cantidadProductos: number = 0;
  rolUsuario: any;
  imagen: any;
  variantes: any;
  tengoCupon: boolean = false;
  importeFinal: number = 0;
  codigoCupon: string = '';
  descuento: number = 0;
  tipoDescuento: string = '';
  cuponAplicado: boolean = false;
  id_cupon: number | null = null;
  exitoCompra = false
  enviando = false
  private destruir = inject(DestroyRef);

  // Al aparecer el aviso de pedido hecho, se celebra desde él
  @ViewChild('hecho') set hecho(el: ElementRef<HTMLElement> | undefined) {
    if (el) celebrar(el.nativeElement);
  }

  toogleCarrito() {
    this.importeFinal = 0;
    this.exitoCompra = false;
    this.cerrado.emit();
  }

  ngOnInit(): void {
    const usuarioSesion = sessionStorage.getItem('usuario');
    if (usuarioSesion) {
      const usuarioObj = JSON.parse(usuarioSesion);
      this.rolUsuario = usuarioObj.rol;

      if (this.rolUsuario != 'admin') {
        this.cargarDatosUsuario();

        
        this.CarroService.carritoActualizado$.pipe(takeUntilDestroyed(this.destruir)).subscribe(() => {
          this.cargarDatosUsuario();
          
        });
      }
    }
  }

  cargarDatosUsuario() {
    const usuarioGuardado = sessionStorage.getItem('usuario');

    if (usuarioGuardado) {
      const usuarioObj = JSON.parse(usuarioGuardado);
      const nombreUsu = usuarioObj.usuario;

      this.usuarioService.obtenerPorUsuario({ usuario: nombreUsu }).subscribe({
        next: (respuesta) => {
          if (respuesta.ok) {
            this.id_usuario = respuesta.usuario.id;

            this.traerProductosCarrito();
          }
        },
        error: (error) => {
          console.error('Error cargando datos:', error);
        },
      });
    }
  }

  traerProductosCarrito() {
    this.importeFinal = 0;

    this.CarroService.obtenerProductosCarritoPorIdUsuario({
      id_usuario: this.id_usuario,
    }).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          this.productosTablaCarro = respuesta.productos;

          this.cantidadProductos = this.sumarProductos();
          if (this.cantidadProductos == 0) this.quitarCupon();
          this.cantidadProductosChange.emit(this.cantidadProductos);

          
        }
      },
    });
  }

  sumarProductos() {
    var cont = 0;

    this.productosTablaCarro.forEach((producto: { variantes: any[] }) => {
      producto.variantes.forEach((variante: { cantidad: number }) => {
        cont += variante.cantidad;
      });
    });

    return cont;
  }

  mostrarInputCupon() {
    this.tengoCupon = true;
  }

  actualizarTotal(importe: number) {
    setTimeout(() => {
      this.importeFinal += importe;
    }, 0);
  }


  // El subtotal (importeFinal) se rehace cada vez que cambia la cesta; el descuento del cupón
  // se calcula aparte para que no se pierda ni se aplique dos veces.
  get descuentoCupon(): number {
    if (!this.cuponAplicado) return 0;
    if (this.tipoDescuento === 'porcentaje') {
      return this.importeFinal - Math.floor(this.importeFinal * (1 - this.descuento / 100) * 100) / 100;
    }
    if (this.tipoDescuento === 'fijo' && this.importeFinal >= this.MINIMO_CUPON_FIJO) {
      return Math.min(this.descuento, this.importeFinal);
    }
    return 0;
  }

  // Avance hasta el mínimo de VACACIONES10
  get avanceCupon(): number {
    return Math.min(1, this.importeFinal / this.MINIMO_CUPON_FIJO);
  }

  usarCuponFijo() {
    this.codigoCupon = 'VACACIONES10';
    this.tengoCupon = true;
    this.aplicarCupon();
  }

  get totalConCupon(): number {
    return Math.max(0, this.importeFinal - this.descuentoCupon);
  }

  readonly MINIMO_CUPON_FIJO = 50;
  errorCupon = '';

  aplicarCupon() {
    this.errorCupon = '';
    const codCupon = this.codigoCupon.trim();
    if (!codCupon) {
      this.errorCupon = 'Escribe un código de cupón.';
      return;
    }

    this.cuponService.aplicarCupon({ codigo: codCupon }).subscribe({
      next: (respuesta) => {
        if (!respuesta.ok) {
          this.errorCupon = respuesta.mensaje || 'No se pudo aplicar el cupón.';
          return;
        }
        const cupon = respuesta.cupon;
        if (cupon.tipo_descuento === 'fijo' && this.importeFinal < this.MINIMO_CUPON_FIJO) {
          this.errorCupon = `Este cupón es para compras desde ${this.MINIMO_CUPON_FIJO} €.`;
          return;
        }
        this.id_cupon = cupon.id;
        this.descuento = parseFloat(cupon.descuento);
        this.tipoDescuento = cupon.tipo_descuento;
        this.codigoCupon = String(cupon.codigo).toUpperCase();
        this.cuponAplicado = true;
        this.snackBar.open('Cupón aplicado', 'Cerrar', { duration: 3000 });
      },
      error: (err) => {
        this.errorCupon = err?.error?.mensaje || 'No se pudo comprobar el cupón. Inténtalo de nuevo.';
      },
    });
  }

  quitarCupon() {
    this.cuponAplicado = false;
    this.id_cupon = null;
    this.descuento = 0;
    this.tipoDescuento = '';
    this.codigoCupon = '';
    this.errorCupon = '';
  }

  completarCompra() {
    if (this.enviando) return;
    this.enviando = true;
    var arrayVariantes: any[] = []
    this.productosTablaCarro.forEach((producto: { variantes: any[]; }) => {
      producto.variantes.forEach((variante: any) => {
        arrayVariantes.push(variante)
      });

    });
    var objCompra = {
      idUsuario: this.id_usuario,
      idCupon: this.id_cupon,
      importe: this.totalConCupon,
      variantes: arrayVariantes,
    };

    this.CarroService.completarCompra(objCompra).subscribe({
      error: () => {
        this.enviando = false;
        this.snackBar.open('No se ha podido completar el pedido. Inténtalo de nuevo.', 'Cerrar', { duration: 5000 });
      },
      next: (respuesta) => {
        this.enviando = false;
        if (respuesta.ok) {


          /************************************************************ */
          this.productosTablaCarro = null;
          this.importeFinal = 0;
          this.quitarCupon();
          this.tengoCupon = false;
          this.cantidadProductos = 0
          this.CarroService.notificarActualizacionCarrito();
          this.exitoCompra = true
          
        }
      },
    });


  }
}
