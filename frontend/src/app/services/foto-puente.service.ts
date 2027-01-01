import { Injectable } from '@angular/core';

/** Pasa la foto de la tarjeta pulsada a la ficha, que así la enseña antes de que lleguen los datos. */
@Injectable({ providedIn: 'root' })
export class FotoPuenteService {
  private foto: { id: string; url: string } | null = null;

  dejar(id: number | string, url: string) {
    this.foto = { id: String(id), url };
  }

  recoger(id: string): string {
    const url = this.foto?.id === id ? this.foto.url : '';
    this.foto = null;
    return url;
  }
}
