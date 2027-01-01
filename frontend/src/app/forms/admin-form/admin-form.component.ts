import { AvisoService } from '../../services/aviso.service';
import { ConfirmarService } from '../../services/confirmar.service';
import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { adminService } from '../../services/admin.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-form',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './admin-form.component.html',
  styleUrl: './admin-form.component.css'
})
export class AdminFormComponent {
  private aviso = inject(AvisoService);
  private confirmar = inject(ConfirmarService);

  constructor(private router: Router, private adminService: adminService) { }
  admin = {
    usuario: '',
    contrasena: '',
    antigua: '',
    nueva: ''

  };
  @Input() modo: string = '';

  crearAdmin() {
    this.adminService.crearAdmin(this.admin).subscribe({
      next: (respuesta) => {
        this.aviso.mostrar(respuesta.mensaje)
      },
      error: (err) => {
        console.log(err)
        this.aviso.mostrar(err.error?.mensaje)
      }
    })
  }



  async eliminarAdministrador() {
    if (!this.admin.usuario) return this.aviso.mostrar('Escribe el usuario que quieres eliminar');
    if (await this.confirmar.eliminar('este administrador', this.admin.usuario)) {
      this.adminService.eliminarAdmin(this.admin).subscribe({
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
  cambiarPassword() {

    if (this.admin.antigua === this.admin.nueva) {
      this.aviso.mostrar('La nueva contraseña no puede ser igual a la antigua');
      return;
    }

    this.adminService.cambiarPass(this.admin).subscribe({
      next: (respuesta) => {
        this.aviso.mostrar(respuesta.mensaje)
        this.admin.antigua = '';
        this.admin.nueva = '';
      },
      error: (err) => {
        console.log(err)
        this.aviso.mostrar(err.error?.mensaje)
      }
    })
  }
}
