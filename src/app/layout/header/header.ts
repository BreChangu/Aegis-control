import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  userName = "Fernando Arzate"; // Aquí luego podrías inyectar el usuario logueado
}