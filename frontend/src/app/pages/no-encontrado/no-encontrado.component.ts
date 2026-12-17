import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../components/header/header.component';

// Página para cualquier dirección que no existe en la tienda.
@Component({
  selector: 'app-no-encontrado',
  imports: [HeaderComponent, RouterLink],
  template: `
    <app-header />
    <section class="container ik-no-encontrado">
      <p class="ik-no-encontrado-codigo" aria-hidden="true">404</p>
      <h1>No encontramos esta página</h1>
      <p>Puede que el enlace esté mal escrito o que el producto ya no esté en la tienda.</p>
      <div class="ik-no-encontrado-acciones">
        <a class="ik-btn" routerLink="/home">Ir a la tienda</a>
        <a class="ik-btn-linea" routerLink="/home/ofertas">Ver ofertas</a>
      </div>
    </section>
  `,
})
export class NoEncontradoComponent {}
