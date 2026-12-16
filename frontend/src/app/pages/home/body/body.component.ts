import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { GridProductosComponent } from "./grid-productos/grid-productos.component";
import { SelectorAnimalComponent } from "../../../components/selector-animal/selector-animal.component";
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarcaService } from '../../../services/marca.service';
import { environment } from '../../../../environments/environment';
import { urlImagen } from '../../../utils/imagen-url';

@Component({
  selector: 'app-body',
  imports: [GridProductosComponent, SelectorAnimalComponent, RouterLink, NgIf, NgFor],
  templateUrl: './body.component.html',
  styleUrl: './body.component.css'
})
export class BodyComponent {
  private route = inject(ActivatedRoute);
  private marcaService = inject(MarcaService);
  imagenesBase = environment.imagenesBase;
  urlImagen = urlImagen;
  @ViewChild('video') video?: ElementRef<HTMLVideoElement>;

  // La portada grande solo se muestra en /home; el resto de rutas van directas al catálogo
  esPortada = true;
  marcas: { nombre: string; imagen: string }[] = [];
  sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  enPausa = this.sinMovimiento;

  ngOnInit(): void {
    this.route.paramMap.subscribe((p) => {
      this.esPortada = !p.get('accion');
    });
    this.marcaService.obtenerTodas().subscribe({
      next: (res) => (this.marcas = (res.marcas ?? []).filter((m: { imagen: string }) => m.imagen)),
      error: (err) => console.error('Error al cargar las marcas:', err),
    });
  }

  alternarVideo() {
    const v = this.video?.nativeElement;
    if (!v) return;
    v.paused ? v.play() : v.pause();
  }

  irAlCatalogo() {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  }
}
