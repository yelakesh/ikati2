import { Component } from '@angular/core';
import { AparecerDirective } from '../../shared/aparecer.directive';

/** Plano ilustrado de Servicios: al entrar en pantalla se dibuja el recorrido y caen los pines. */
@Component({
  selector: 'app-plano',
  imports: [AparecerDirective],
  template: `
<svg ikAparecer class="ik-plano" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <g fill="#1d3fd0"><path d="M40 40h150l20 90-130 34z"/><path d="M520 250l140-30 40 110-150 44z"/><path d="M300 330h120l-10 90H290z"/></g>
  <path d="M-20 300C110 250 170 360 300 270S470 110 600 130 760 60 830 40" fill="none" stroke="#2f5cf0" stroke-width="26" stroke-linecap="round" opacity=".55"/>
  <path d="M-20 90 260 20M-20 200l420-105 440 60M60-20l110 460M250-20l60 460M430-20 390 440M600-20l60 460M740-20 700 440M-20 380l350-90 500 90" stroke="#2a4ee0" stroke-width="5" fill="none" stroke-linecap="round"/>
  <defs><mask id="ik-ruta" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="420">
    <path class="ik-plano-ruta" pathLength="1" d="M110 252C190 150 250 250 330 182S450 60 540 192s110 120 180 40" fill="none" stroke="#fff" stroke-width="12"/>
  </mask></defs>
  <path mask="url(#ik-ruta)" d="M110 252C190 150 250 250 330 182S450 60 540 192s110 120 180 40" fill="none" stroke="#d7ff3a" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 14"/>
  <g stroke="#fff" stroke-width="4">
    <g class="ik-plano-pin"><path fill="#d3303a" d="M110 252c-16-18-24-31-24-42a24 24 0 0 1 48 0c0 11-8 24-24 42z"/><circle cx="110" cy="210" r="6" fill="#fff"/></g>
    <g class="ik-plano-pin"><path fill="#3a4fd8" d="M330 182c-16-18-24-31-24-42a24 24 0 0 1 48 0c0 11-8 24-24 42z"/><circle cx="330" cy="140" r="6" fill="#fff"/></g>
    <g class="ik-plano-pin"><path fill="#23803f" d="M540 192c-16-18-24-31-24-42a24 24 0 0 1 48 0c0 11-8 24-24 42z"/><circle cx="540" cy="150" r="6" fill="#fff"/></g>
  </g>
</svg>`,
})
export class PlanoComponent {}
