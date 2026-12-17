import { urlImagen } from '../../utils/imagen-url';
import { Component, Input } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { CarroService } from '../../services/carro.service';
import { UsuarioService } from '../../services/usuario.service';
import { AvisarStockService } from '../../services/avisarStock.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';




@Component({
  selector: 'app-pagina-producto',
  imports: [HeaderComponent, CommonModule, FormsModule, RouterLink],
  templateUrl: './pagina-producto.component.html',
  styleUrl: './pagina-producto.component.css'
})
export class PaginaProductoComponent {
  imagenesBase = environment.imagenesBase;
  urlImagen = urlImagen;



  constructor(private route: ActivatedRoute, private ProductoService: ProductoService,
    private carroService: CarroService, private usuarioService: UsuarioService,
    private AvisarStockService: AvisarStockService, private snackBar: MatSnackBar,
    private titulo: Title) { }

  id_usuario: any
  producto: any
  imagenes: any = []
  imagenActiva = 0
  valoracion = 0;
  id_variante: any
  variantes: any
  marcas: any
  precio: number = 0
  descuento: any
  precioConDto: number = 0
  varianteSeleccionada: any
  unidades: number = 1
  stock: any
  rolUsuario: any

  CantidadTotalProductos: number = 0
  noEncontrado = false

  showVerano = false;
  showVacaciones = false;

 



  productoAlCarro = {
    id_usuario: "",
    id_variante: "",
    cantidad: 0
  }

  datosAvisarStock = {
    id_variante: "",
    emailUsuario: ""
  }


  pageLoad() {
    document.addEventListener("load", this.cambiarPrecio)

  }

  ngOnInit() {

    window.scrollTo(0, 0);
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {    this.cargarProducto(id);

    
    this.carroService.carritoActualizado$.subscribe(() => {
      
      this.cargarProducto(id);
    });
    }

    const usuarioSesion = sessionStorage.getItem('usuario');
    if (usuarioSesion) {

      const usuarioObj = JSON.parse(usuarioSesion)
      this.rolUsuario = usuarioObj.rol

      if (this.rolUsuario != "admin") {
        this.cargarDatosUsuario();
      }

    }
  }



  scrollToDescripcion(event: Event) {
    let etiquetaDestino = document.getElementById('descrip');
    event.preventDefault()
    if (etiquetaDestino) {

      etiquetaDestino.scrollIntoView({ behavior: 'smooth' });
    }
  }

  cargarDatosUsuario() {
    const usuarioGuardado = sessionStorage.getItem('usuario');


    if (usuarioGuardado) {

      const usuarioObj = JSON.parse(usuarioGuardado)
      const nombreUsu = usuarioObj.usuario

      this.usuarioService.obtenerPorUsuario({ usuario: nombreUsu }).subscribe({
        next: (respuesta) => {
          if (respuesta.ok) {
            this.productoAlCarro.id_usuario = respuesta.usuario.id;
            this.datosAvisarStock.emailUsuario = respuesta.usuario.email



          }
        },
        error: (error) => {
          console.error('Error cargando datos:', error);
        }
      });
    }
  }

  async cargarProducto(id: string) {
    this.ProductoService.obtenerProductoPorId({ id_producto: id }).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          this.producto = respuesta.producto.producto;
          this.titulo.setTitle(`${this.producto.nombre} | Ikati`);
          this.imagenes = respuesta.producto.imagenes;
          this.variantes = respuesta.producto.variantes;
          this.valoracion = 100 - (this.producto.valoracion * 20);

          // Al abrir la ficha se elige la primera opción con stock; al recargar
          // (por ejemplo, tras añadir a la cesta) se mantiene la que estaba elegida.
          let indice = this.indiceVariante
          if (indice === null || indice >= this.variantes.length) {
            const conStock = this.variantes.findIndex((v: any) => v.stock > 0)
            indice = conStock >= 0 ? conStock : 0
          }
          if (!this.variantes?.length) {
            this.noEncontrado = true
            return
          }
          this.aplicarVariante(indice ?? 0, false)
        } else {
          this.noEncontrado = true
        }

      },
      error: (error) => {
        console.error('Error al cargar el producto:', error);
        this.noEncontrado = true
      },
    });
  }

  indiceVariante: number | null = null

  cambiarPrecio() {
    const select = document.getElementById("selectOpciones") as HTMLSelectElement | null
    this.aplicarVariante(select ? +select.value : 0)
  }

  aplicarVariante(i: number, reiniciarUnidades = true) {
    const variante = this.variantes[i]
    this.indiceVariante = i
    this.precio = parseFloat(variante.precio)
    this.precioConDto = this.precioConDescuento(variante.precio)
    this.descuento = this.darFormatoDescuento()
    this.varianteSeleccionada = variante.valor_variacion
    this.stock = variante.stock
    this.productoAlCarro.id_variante = variante.id
    this.datosAvisarStock.id_variante = variante.id
    if (reiniciarUnidades || this.unidades > this.stock) this.unidades = 1
  }

  sumarUno() {
    this.unidades++
  }

  restarUno() {

    if (this.unidades > 1) {
      this.unidades--
    }
  }
  // Porcentaje de descuento del producto; vacío o inválido cuenta como 0.
  get porcentajeDto(): number {
    const d = parseFloat(this.producto?.descuento)
    return Number.isFinite(d) && d > 0 ? d : 0
  }

  get tieneDescuento(): boolean {
    return this.porcentajeDto > 0
  }

  precioConDescuento(price: string | number) {
    const precio = parseFloat(String(price))
    const resultado = precio - precio * (this.porcentajeDto / 100)
    return Math.floor(resultado * 100) / 100
  }

  darFormatoDescuento() {
    return Math.floor(this.porcentajeDto) + "%"
  }

  get puedeComprar(): boolean {
    return (this.stock != 0)
  }

  // Sin sesión no hay cesta: se ofrece entrar o probar como invitado.
  private pedirSesion(): boolean {
    if (this.productoAlCarro.id_usuario) return false
    this.snackBar.open('Entra con tu cuenta o pulsa «Probar como invitado» para comprar.', 'Cerrar', { duration: 5000 })
    return true
  }

  async aLaCesta() {
    if (this.pedirSesion()) return

    this.productoAlCarro.cantidad = this.unidades
    this.stock -= this.unidades;
    this.unidades = 1;
    this.carroService.anadiraCarro(this.productoAlCarro).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {


          this.carroService.obtenerProductosCarritoPorIdUsuario({ id_usuario: this.productoAlCarro.id_usuario }).subscribe({

            next: (res) => {
              if (res.ok) {
                this.carroService.notificarActualizacionCarrito()
                this.snackBar.open('Producto añadido al carrito', 'Cerrar', {
                  duration: 3000,
                  panelClass: ['custom-snackbar'] 
                });

                const productos = res.productos 
               
                

                this.CantidadTotalProductos = 0

                for (const producto of productos) {

                  for (const variante of producto.variantes) {

                    this.CantidadTotalProductos += parseInt(variante.cantidad)

                  }

                  
                }
                

                this.carroService.setCantidad(this.CantidadTotalProductos)

              }
            }
          })
        }

      },
      error: (error) => {

        console.error('Error al cargar el producto:', error);
      },
    });
  }

  async avisarStock() {
    if (this.pedirSesion()) return

    this.AvisarStockService.anadiraAvisar(this.datosAvisarStock).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          this.snackBar.open(respuesta.mensaje, 'Cerrar', { duration: 4000 })
        }


      },
      error: (error) => {

        this.snackBar.open(error?.error?.mensaje || 'No se pudo guardar el aviso', 'Cerrar', { duration: 4000 });
      },
    });
  }

   toggleVerano() {
    this.showVerano = !this.showVerano;
  }

  toggleVacaciones() {
    this.showVacaciones = !this.showVacaciones;
  }

  copiarAlPortapapeles(codigo: string) {
  navigator.clipboard.writeText(codigo);
  this.snackBar.open('Cupón copiado al Portapapeles', 'Cerrar', {
            duration: 3000,
            panelClass: []
          });
}

}

