import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../components/header/header.component';
import { PelajeComponent } from '../../components/pelaje/pelaje.component';

// Página para cualquier dirección que no existe en la tienda.
@Component({
  selector: 'app-no-encontrado',
  imports: [HeaderComponent, RouterLink, PelajeComponent],
  template: `
    <app-header />
    <section class="ik-perdido">
      <div class="container ik-perdido-rejilla">
        <div>
          <h1>Esta página se ha escapado</h1>
          <p>Puede que el enlace esté mal escrito o que el producto ya no esté en la tienda.</p>
          <div class="ik-no-encontrado-acciones">
            <a class="ik-btn-lima" routerLink="/home">Ir a la tienda</a>
            <a class="ik-btn-linea" routerLink="/home/ofertas">Ver ofertas</a>
          </div>
        </div>
        <app-pelaje animal="gato" />
      </div>
    </section>
  `,
})
export class NoEncontradoComponent {}
