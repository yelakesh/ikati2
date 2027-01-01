import { AvisoService } from '../../../../services/aviso.service';
import { urlImagen } from '../../../../utils/imagen-url';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MarcaService } from '../../../../services/marca.service';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-marca-input',
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
  ],
  templateUrl: './marca-input.component.html',
  styleUrl: './marca-input.component.css',
})
export class MarcaInputComponent {
  private aviso = inject(AvisoService);
    imagenesBase = environment.imagenesBase;
    urlImagen = urlImagen;

  constructor(private marcaService: MarcaService) {}

  @Input() modo!: string;
  @Input() id_marca_padre: number = 0;
  @Output() IdMarca = new EventEmitter<number>();

  marcasSelect: { id_marca: number; nombre: string; imagen: string }[] = [];
  marcasFiltrados: { id_marca: number; nombre: string; imagen: string }[] = [];
  nombreMarca = '';

  async ngOnInit(): Promise<void> {
    await this.cargar();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['modo']) {
      this.id_marca_padre = 0;
      this.nombreMarca = '';
    }
    if (changes['id_marca_padre']) {
      if (this.id_marca_padre == 0) {
        this.nombreMarca = '';
      } else {
        this.obtenerNombre();
      }
    }
  }

  cambiarIdMarca(id: number) {
    this.id_marca_padre = id;
    this.IdMarca.emit(id);
  }

  async cargar() {
    this.marcasSelect = [];
    this.marcaService.obtenerTodas().subscribe({
      next: (respuesta) => {
        if (respuesta.ok) {
          
          respuesta.marcas.forEach(
            (a: { id_marca: number; nombre: string; imagen: string }) => {
              this.marcasSelect.push({
                id_marca: a.id_marca,
                nombre: a.nombre,
                imagen: a.imagen,
              });
            }
          );
        }
        this.marcasFiltrados = this.marcasSelect;
      },
      error: () => {
        this.aviso.mostrar('Error en la carga de marcas');
      },
    });
  }

  obtenerNombre() {

    const marca = this.marcasSelect.find(
      (a) => a.id_marca === this.id_marca_padre
    );
    if (marca) {
      this.nombreMarca = marca?.nombre;
      
      
    }
  }

  filtrar() {
    this.marcasFiltrados = this.marcasSelect.filter((f) =>
      f.nombre.toLowerCase().includes(this.nombreMarca.toLowerCase())
    );
  }
}
