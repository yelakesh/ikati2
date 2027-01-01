import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Arte, PelajeComponent } from '../pelaje/pelaje.component';

const ANIMALES: { id: number; nombre: string; arte: Arte }[] = [
  { id: 1, nombre: 'Perros', arte: 'perro' },
  { id: 2, nombre: 'Gatos', arte: 'gato' },
  { id: 4, nombre: 'Conejos y roedores', arte: 'conejo' },
  { id: 3, nombre: 'Pájaros', arte: 'pajaro' },
];

@Component({
  selector: 'app-selector-animal',
  imports: [RouterLink, PelajeComponent],
  templateUrl: './selector-animal.component.html',
})
export class SelectorAnimalComponent {
  animales = ANIMALES;
  elegido = ANIMALES[0];
  private espera?: ReturnType<typeof setTimeout>;

  // Al recorrer la lista con el ratón no se cambia de animal hasta que se detiene en uno
  elegir(animal: (typeof ANIMALES)[number], espera = 90) {
    clearTimeout(this.espera);
    this.espera = setTimeout(() => (this.elegido = animal), espera);
  }

  siguiente() {
    this.elegir(ANIMALES[(ANIMALES.indexOf(this.elegido) + 1) % ANIMALES.length], 0);
  }
}
