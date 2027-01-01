import { ConfirmarService } from '../../services/confirmar.service';
import { AvisoService } from '../../services/aviso.service';
import { CommonModule } from '@angular/common';
import { Component, Input, SimpleChanges, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';
import { Router } from '@angular/router';
import { EmailService } from '../../services/email.service';

import {
  MatAutocompleteModule,
} from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule, MatAutocompleteModule],
  templateUrl: './usuario-form.component.html',
  styleUrl: './usuario-form.component.css',
})
export class UsuarioFormComponent {
  private confirmar = inject(ConfirmarService);
  private aviso = inject(AvisoService);
  constructor(private router: Router, private usuarioService: UsuarioService, private emailService:EmailService) {}
  usuario = {
    usuario: '',
    contrasena: '',
    nombre: '',
    apellido1: '',
    apellido2: '',
    email: '',
    telefono: '',
    cp: '',
    direccion: '',
    rol: '',
  };

  usuarios: any[] = [];
  usuariosFiltrados: any[] = [];

  @Input() modo: string = '';
  @Input() origen: 'admin' | 'registro' = 'registro';

  ngOnInit(): void {
    // La lista de usuarios es solo para el panel de administración.
    if (this.origen === 'admin') {
      this.cargarUsuarios();
    }
  }

  completarDatos() {
    this.vaciarInputs();

    this.usuarioService.obtenerPorUsuario(this.usuario).subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          this.usuario.nombre = respuesta.usuario.nombre;
          this.usuario.apellido1 = respuesta.usuario.apellido1;
          this.usuario.apellido2 = respuesta.usuario.apellido2;
          this.usuario.email = respuesta.usuario.email;
          this.usuario.telefono = respuesta.usuario.telefono;
          this.usuario.cp = respuesta.usuario.cp;
          this.usuario.direccion = respuesta.usuario.direccion;
        }
      },
      error: () => {
        this.aviso.mostrar('Usuario no encontrado');
      },
    });
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['modo']) {
      this.vaciarInputs();
    }
  }

  registrar() {
    if (this.formularioValido()) {
      this.usuarioService.registrar(this.usuario).subscribe({
        next: (respuesta) => {
          this.emailService.emailRegistro(this.usuario.usuario,this.usuario.email)
          if (this.origen === 'registro') {
            this.router.navigate(['/registro-exito']);
          } else {
            this.aviso.mostrar(respuesta.mensaje);
            this.cargarUsuarios();
          }
        },
        error: (err) => {
          console.log(err);
          this.aviso.mostrar(err.error?.mensaje);
        },
      });
    }
  }

  async eliminar() {
    if (!this.usuario.usuario) return this.aviso.mostrar('Escribe el usuario que quieres eliminar');
    if (!(await this.confirmar.eliminar('este usuario', this.usuario.usuario))) return;
    this.usuarioService.eliminarPorUsuario(this.usuario).subscribe({
      next: (respuesta) => {
        this.aviso.mostrar(respuesta.mensaje);
        this.cargarUsuarios();
      },
      error: (err) => {
        console.log(err);
        this.aviso.mostrar(err.error?.mensaje);
      },
    });
  }
  modificar() {
    if (this.formularioValido()) {
      this.usuarioService.modificarPorUsuario(this.usuario).subscribe({
        next: (respuesta) => {
          this.aviso.mostrar(respuesta.mensaje);
        },
        error: (err) => {
          console.log(err);
          this.aviso.mostrar(err.error?.mensaje);
        },
      });
    }
  }

  formularioValido() {
    const inputs = document.getElementsByTagName('input');
    for (let i = 0; i < inputs.length; i++) {
      if (inputs[i].required && inputs[i].value == '') {
        this.aviso.mostrar('Debe rellenar todos los campos obligatorios');
        inputs[i].focus();
        return false;
      }
      if (inputs[i].type == 'email' && !inputs[i].validity.valid) {
        this.aviso.mostrar('Email incorrecto');
        inputs[i].focus();
        return false;
      }
    }

    return true;
  }

  async cargarUsuarios() {
    this.usuarioService.obtenerTodos().subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          this.usuarios = respuesta.usuarios;
          this.usuariosFiltrados = this.usuarios;
        }
      },
      error: (error) => {
        if (error.status != '404') {
          this.aviso.mostrar(error.error?.mensaje);
        }
      },
    });
  }

  filtrarUsuarios() {
    if (this.usuario.usuario == '') {
      this.vaciarInputs();
    }
    this.usuariosFiltrados = this.usuarios.filter((f) =>
      f.usuario.toLowerCase().includes(this.usuario.usuario.toLowerCase())
    );
  }

  vaciarInputs() {
    this.usuario.nombre = '';
    this.usuario.contrasena = '';
    this.usuario.apellido1 = '';
    this.usuario.apellido2 = '';
    this.usuario.email = '';
    this.usuario.telefono = '';
    this.usuario.cp = '';
    this.usuario.direccion = '';
  }

  
}
