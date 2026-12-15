import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { UsuarioService } from '../services/usuario.service';

// Envía el token de sesión a nuestra API y cierra la sesión si ya no es válido.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  const router = inject(Router);
  const usuarioService = inject(UsuarioService);
  const token = JSON.parse(sessionStorage.getItem('usuario') || 'null')?.token;

  const peticion = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(peticion).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.error?.codigo === 'TOKEN_INVALIDO') {
        usuarioService.logOut();
        router.navigate(['/gestion-cuentas']);
      }
      return throwError(() => error);
    })
  );
};
