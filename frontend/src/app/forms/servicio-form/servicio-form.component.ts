import { AvisoService } from '../../services/aviso.service';
import { ConfirmarService } from '../../services/confirmar.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { servicioService } from '../../services/servicio.service';
import { TipoServicioService } from '../../services/tipo_servicio.service';
import { Component, Input, SimpleChanges, inject } from '@angular/core';

@Component({
  selector: 'app-servicio-form',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './servicio-form.component.html',
  styleUrl: './servicio-form.component.css'
})
export class ServicioFormComponent {
  private aviso = inject(AvisoService);
  private confirmar = inject(ConfirmarService);

  constructor(private router: Router, private servicioService: servicioService, private tipoServicioService: TipoServicioService) { }

  servicio = {
    nombre: '',
    tipo: '',
    latitud: 0,
    longitud: 0,
    direccion: '',
    web: ''
  };
  @Input() modo: string = '';

  listaTipos: any[] = [];

  ngOnInit(): void {
    this.tipoServicioService.obtenerTodos().subscribe({
      next: (res) => {

        if (res.ok) {
          this.listaTipos = res.tipo_servicio;
        }
      },
      error: (err) => {
        console.error('Error al cargar tipos:', err);
      }
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['modo']) {
      this.servicio = {
        nombre: '',
        tipo: '',
        latitud: 0,
        longitud: 0,
        direccion: '',
        web: '',

      };

    }
  }
  nuevoServicio() {
    this.servicioService.crearServicio(this.servicio).subscribe({
      next: (respuesta) => {
        this.aviso.mostrar(respuesta.mensaje)
      },
      error: (err) => {
        console.log(err)
        this.aviso.mostrar(err.error?.mensaje)
      }
    })
  }

  modificarServicio() {
    this.servicioService.modificarPorNombre(this.servicio).subscribe({
      next: (respuesta) => {
        this.aviso.mostrar(respuesta.mensaje)
      },
      error: (err) => {
        console.log(err)
        this.aviso.mostrar(err.error?.mensaje)
      }
    })
  }
  completarDatosServicio() {


    this.servicio.tipo = ""
    this.servicio.latitud = 0
    this.servicio.longitud = 0
    this.servicio.direccion = ""
    this.servicio.web = ""


    this.servicioService.obtenerPorNombre(this.servicio).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          this.servicio.nombre = respuesta.servicio.nombre
          this.servicio.tipo = respuesta.servicio.tipo
          this.servicio.latitud = respuesta.servicio.latitud
          this.servicio.longitud = respuesta.servicio.longitud
          this.servicio.direccion = respuesta.servicio.direccion
          this.servicio.web = respuesta.servicio.web


        }

      }

    })



  }

  async eliminarPorNombre() {
    if (!this.servicio.nombre) return this.aviso.mostrar('Escribe el servicio que quieres eliminar');
    if (!(await this.confirmar.eliminar('este servicio', this.servicio.nombre))) return;
    this.servicioService.eliminarPorNombre(this.servicio).subscribe({
      next: (respuesta) => {
        this.aviso.mostrar(respuesta.mensaje);
      },
      error: (err) => {
        console.log(err)
        this.aviso.mostrar(err.error?.mensaje)
      }
    })

  }
}
