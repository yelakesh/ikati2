import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { LoginComponent } from '../../login/login.component';
import { RegistroComponent } from "../../registro/registro.component";
import { Router } from '@angular/router';
import { HeaderComponent } from '../../components/header/header.component';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-gestion-cuentas',
  imports: [MatTabsModule, LoginComponent, RegistroComponent, HeaderComponent],
  templateUrl: './gestion-cuentas.component.html',
  styleUrl: './gestion-cuentas.component.css'
})
export class GestionCuentasComponent {
  constructor(private usuarioService: UsuarioService, private router: Router) { }

  entrarComoInvitado() {
    this.usuarioService.entrarComoInvitado().subscribe({
      next: () => this.router.navigate(['/home']),
      error: () => alert('No se ha podido entrar como invitado'),
    });
  }
}
