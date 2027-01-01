import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { HeaderComponent } from '../../components/header/header.component';


@Component({
  selector: 'app-registro-exito',
  imports: [RouterLink, HeaderComponent],
  templateUrl: './registro-exito.component.html',
  styleUrl: './registro-exito.component.css'
})
export class RegistroExitoComponent {

}
