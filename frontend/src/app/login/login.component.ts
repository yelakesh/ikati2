import { AvisoService } from '../services/aviso.service';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../services/usuario.service';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { adminService } from "../services/admin.service";
import { HeaderComponent } from '../components/header/header.component';
import { BreadcrumbComponent } from '../shared/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterLink],
  providers: [HttpClientModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private aviso = inject(AvisoService);

  usuario = {
    usuario: '',
    contrasena: '',
    rol: ''

  };



  constructor(private router: Router, private usuarioService: UsuarioService, private adminService: adminService) { }


  comprobarLogin() {

    this.usuarioService.login(this.usuario).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {


          this.usuarioService.setUsuario({ ...respuesta.usuario, token: respuesta.token });
          
          this.router.navigate(['home']);
        } else {
          this.aviso.mostrar(respuesta.mensaje);
        }
      },
      error: (err) => {
        console.error('Error en login:', err);
        this.aviso.mostrar('Hubo un error en el servidor');
      }
    });

  }
  comprobarLoginAdmin() {

    this.adminService.login(this.usuario).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {

          this.usuarioService.setUsuario({ ...respuesta.usuario, token: respuesta.token })
          
          
          this.router.navigate(['administracion']);


        } else {
          this.aviso.mostrar(respuesta.mensaje);
        }
      },
      error: (err) => {
        console.error('Error en login:', err);
        this.aviso.mostrar('Hubo un error en el servidor');
      }
    });

  }
}