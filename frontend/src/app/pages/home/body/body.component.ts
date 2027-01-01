import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { GridProductosComponent } from "./grid-productos/grid-productos.component";
import { SelectorAnimalComponent } from "../../../components/selector-animal/selector-animal.component";
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarcaService } from '../../../services/marca.service';
import { environment } from '../../../../environments/environment';
import { AparecerDirective } from '../../../shared/aparecer.directive';
import { PlanoComponent } from '../../../components/plano/plano.component';
import { sinMovimiento } from '../../../utils/movimiento';
import { AvisoService } from '../../../services/aviso.service';
import { urlImagen } from '../../../utils/imagen-url';

@Component({
  selector: 'app-body',
  imports: [GridProductosComponent, SelectorAnimalComponent, RouterLink, NgIf, NgFor, AparecerDirective, PlanoComponent],
  templateUrl: './body.component.html',
  styleUrl: './body.component.css'
})
export class BodyComponent {
  private aviso = inject(AvisoService);
  private route = inject(ActivatedRoute);
  private marcaService = inject(MarcaService);
  imagenesBase = environment.imagenesBase;
  urlImagen = urlImagen;
  @ViewChild('video') video?: ElementRef<HTMLVideoElement>;
  copiado = false;

  // La portada grande solo se muestra en /home; el resto de rutas van directas al catálogo
  esPortada = true;
  marcas: { nombre: string; imagen: string }[] = [];
  sinMovimiento = sinMovimiento();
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

  copiarCupon(codigo: string) {
    navigator.clipboard.writeText(codigo).then(
      () => {
        this.copiado = true;
        setTimeout(() => (this.copiado = false), 2500);
      },
      () => this.aviso.mostrar(`No se ha podido copiar. El código es ${codigo}.`)
    );
  }

  alternarVideo() {
    const v = this.video?.nativeElement;
    if (!v) return;
    v.paused ? v.play() : v.pause();
  }

  irAlCatalogo() {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: this.sinMovimiento ? 'auto' : 'smooth' });
  }
}
