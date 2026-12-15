import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { GridProductosComponent } from "./grid-productos/grid-productos.component";
import { SelectorAnimalComponent } from "../../../components/selector-animal/selector-animal.component";
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-body',
  imports: [GridProductosComponent, SelectorAnimalComponent, RouterLink, NgIf],
  templateUrl: './body.component.html',
  styleUrl: './body.component.css'
})
export class BodyComponent {
  private route = inject(ActivatedRoute);
  // La portada grande solo se muestra en /home; el resto de rutas van directas al catálogo
  esPortada = true;

  ngOnInit(): void {
    this.route.paramMap.subscribe((p) => {
      this.esPortada = !p.get('accion');
    });
  }
}
