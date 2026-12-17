import { AvisoService } from '../services/aviso.service';
import { CanActivate, Router } from '@angular/router';
import { Injectable, inject } from "@angular/core";

@Injectable({
  providedIn: 'root'
})

export class adminGuard implements CanActivate {
  private aviso = inject(AvisoService);
  constructor(private router: Router){}

  canActivate(): boolean {
    
    const usuario = JSON.parse(sessionStorage.getItem('usuario') || '{}')
    
    if(usuario && usuario.rol === 'admin'){
      return true
    }
    
    this.aviso.mostrar('No tienes los permisos de admin')
    this.router.navigate(['login'])
    return false
  }
}
