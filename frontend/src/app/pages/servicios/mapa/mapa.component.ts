import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { servicioService } from '../../../services/servicio.service';
import { ICONOS_SERVICIO, TIPOS_SERVICIO } from './mapa-constants/mapa.constant';
import { PlanoComponent } from '../../../components/plano/plano.component';
import * as L from 'leaflet';

interface Servicio {
  id: number;
  nombre: string;
  id_tipo: number;
  latitud: string;
  longitud: string;
  direccion: string;
  web: string;
  metros?: number;
}

@Component({
  selector: 'app-mapa',
  imports: [FormsModule, CommonModule, PlanoComponent],
  templateUrl: './mapa.component.html',
})
export class MapaComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mapaEl') mapaEl!: ElementRef<HTMLDivElement>;

  tipos = TIPOS_SERVICIO;
  codPostal = '';
  codPostalActivo = '';
  aviso = '';
  buscando = false;
  tipoSeleccionado = 0;
  elegido: number | null = null;
  servicios: Servicio[] = [];
  visibles: Servicio[] = [];

  private mapa!: L.Map;
  private grupo = L.layerGroup();
  private marcadores = new Map<number, L.Marker>();
  private origen: L.LatLng | null = null;
  private marcaOrigen?: L.CircleMarker;
  private sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(private http: HttpClient, private servicioService: servicioService) {}

  ngAfterViewInit(): void {
    this.mapa = L.map(this.mapaEl.nativeElement, { scrollWheelZoom: false }).setView([40.45, -3.7], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(this.mapa);
    this.grupo.addTo(this.mapa);

    this.servicioService.obtenerTodos().subscribe({
      next: (res) => {
        if (res.ok) {
          this.servicios = res.servicios;
          this.pintar();
        }
      },
      error: (err) => {
        console.error('Error al obtener servicios:', err);
        this.aviso = 'No se han podido cargar los servicios. Recarga la página.';
      },
    });
  }

  ngOnDestroy(): void {
    this.mapa?.remove();
  }

  contar(idTipo: number): number {
    return this.servicios.filter((s) => s.id_tipo === idTipo).length;
  }

  km(metros: number): string {
    return (metros / 1000).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }

  tipoDe(servicio: Servicio) {
    return this.tipos.find((t) => t.id === servicio.id_tipo);
  }

  // Pulsar el bloque activo vuelve a mostrar todo
  elegirTipo(idTipo: number): void {
    this.tipoSeleccionado = this.tipoSeleccionado === idTipo ? 0 : idTipo;
    this.pintar();
  }

  verEnMapa(servicio: Servicio): void {
    this.elegido = servicio.id;
    const marcador = this.marcadores.get(servicio.id);
    if (!marcador) return;
    if (window.innerWidth < 992) {
      this.mapaEl.nativeElement.scrollIntoView({ behavior: this.sinMovimiento ? 'auto' : 'smooth', block: 'center' });
    }
    this.mapa.setView(marcador.getLatLng(), 15, { animate: !this.sinMovimiento });
    marcador.openPopup();
  }

  // Al recorrer la lista, el pin de ese sitio se levanta en el mapa
  resaltar(id: number, activo: boolean): void {
    const marcador = this.marcadores.get(id);
    marcador?.getElement()?.classList.toggle('resaltado', activo);
    marcador?.setZIndexOffset(activo ? 1000 : 0);
  }

  // Se mueve solo la lista, no la página
  private verEnLista(id: number): void {
    const fila = document.getElementById(`servicio-${id}`);
    const lista = fila?.parentElement;
    if (!fila || !lista) return;
    const arriba = fila.offsetTop - lista.offsetTop - (lista.clientHeight - fila.clientHeight) / 2;
    lista.scrollTo({ top: arriba, behavior: this.sinMovimiento ? 'auto' : 'smooth' });
  }

  buscarPorCodPostal(): void {
    const cp = this.codPostal.trim();
    if (!/^\d{5}$/.test(cp)) {
      this.aviso = 'Escribe un código postal de 5 cifras, por ejemplo 28013.';
      return;
    }
    this.aviso = '';
    this.buscando = true;
    const url = `https://nominatim.openstreetmap.org/search?format=json&postalcode=${cp}&country=spain`;

    this.http.get<{ lat: string; lon: string }[]>(url).subscribe({
      next: (res) => {
        this.buscando = false;
        if (!res.length) {
          this.aviso = `No encontramos el código postal ${cp}.`;
          return;
        }
        this.origen = L.latLng(parseFloat(res[0].lat), parseFloat(res[0].lon));
        this.codPostalActivo = cp;
        this.marcaOrigen?.remove();
        this.marcaOrigen = L.circleMarker(this.origen, { radius: 9, color: '#fff', weight: 3, fillColor: '#0b1033', fillOpacity: 1 })
          .addTo(this.mapa);
        this.pintar();
        this.mapa.setView(this.origen, 13, { animate: !this.sinMovimiento });
      },
      error: () => {
        this.buscando = false;
        this.aviso = 'La búsqueda por código postal no responde. Prueba de nuevo en unos segundos.';
      },
    });
  }

  quitarUbicacion(): void {
    this.origen = null;
    this.codPostal = this.codPostalActivo = '';
    this.marcaOrigen?.remove();
    this.pintar();
  }

  private pintar(): void {
    this.grupo.clearLayers();
    this.marcadores.clear();
    this.elegido = null;

    this.visibles = this.servicios
      .filter((s) => this.tipoSeleccionado === 0 || s.id_tipo === this.tipoSeleccionado)
      .map((s) => ({
        ...s,
        metros: this.origen ? this.origen.distanceTo([+s.latitud, +s.longitud]) : undefined,
      }))
      .sort((a, b) => (this.origen ? a.metros! - b.metros! : a.nombre.localeCompare(b.nombre, 'es')));

    for (const s of this.visibles) {
      const marcador = L.marker([+s.latitud, +s.longitud], { icon: ICONOS_SERVICIO[s.id_tipo], title: s.nombre })
        .bindPopup(this.globo(s))
        .on('click', () => {
          this.elegido = s.id;
          this.verEnLista(s.id);
        });
      this.marcadores.set(s.id, marcador);
      this.grupo.addLayer(marcador);
    }
  }

  // Se construye con nodos para que los datos nunca se interpreten como HTML
  private globo(s: Servicio): HTMLElement {
    const caja = document.createElement('div');
    const nombre = document.createElement('b');
    nombre.textContent = s.nombre;
    const direccion = document.createElement('div');
    direccion.textContent = s.direccion;
    caja.append(nombre, direccion);
    if (/^https?:\/\//.test(s.web)) {
      const web = document.createElement('a');
      web.href = s.web;
      web.target = '_blank';
      web.rel = 'noopener';
      web.textContent = 'Visitar web';
      caja.append(web);
    }
    return caja;
  }
}
