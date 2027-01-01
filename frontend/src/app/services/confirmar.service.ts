import { Component, Injectable, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';

interface Pregunta {
  titulo: string;
  texto: string;
  accion: string;
}

@Component({
  selector: 'app-dialogo-confirmar',
  imports: [MatDialogModule],
  template: `
    <div class="ik-dialogo">
      <h2 mat-dialog-title>{{ datos.titulo }}</h2>
      <p mat-dialog-content>{{ datos.texto }}</p>
      <div class="ik-dialogo-acciones">
        <button type="button" class="btn btn-outline-primary" [mat-dialog-close]="false" cdkFocusInitial>Cancelar</button>
        <button type="button" class="btn btn-danger" [mat-dialog-close]="true">{{ datos.accion }}</button>
      </div>
    </div>
  `,
})
export class DialogoConfirmarComponent {
  datos = inject<Pregunta>(MAT_DIALOG_DATA);
}

/** Pregunta antes de borrar algo. Sustituye a window.confirm(). */
@Injectable({ providedIn: 'root' })
export class ConfirmarService {
  private dialogo = inject(MatDialog);

  async eliminar(que: string, nombre: string): Promise<boolean> {
    const ref = this.dialogo.open(DialogoConfirmarComponent, {
      width: '26rem',
      role: 'alertdialog',
      data: { titulo: `¿Eliminar ${que}?`, texto: `Vas a eliminar «${nombre}». No se puede deshacer.`, accion: 'Eliminar' } as Pregunta,
    });
    return (await firstValueFrom(ref.afterClosed())) === true;
  }
}
