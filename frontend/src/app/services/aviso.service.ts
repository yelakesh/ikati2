import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

// Avisos breves con el estilo de la tienda, en lugar de las ventanas alert() del navegador.
@Injectable({ providedIn: 'root' })
export class AvisoService {
  private snackBar = inject(MatSnackBar);

  mostrar(mensaje?: string | null, duracion = 4000) {
    this.snackBar.open(mensaje || 'Algo ha fallado. Inténtalo de nuevo.', 'Cerrar', { duration: duracion });
  }
}
