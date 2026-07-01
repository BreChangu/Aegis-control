import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Sidebar } from './layout/sidebar/sidebar';
import    { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Sidebar, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('pest-control-tower');
}
