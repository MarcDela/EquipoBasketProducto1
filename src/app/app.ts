import { Component, signal } from '@angular/core';
import { JugadoresComponent } from './jugadores/jugadores';

@Component({
  selector: 'app-root',
  template: ` 
    <header class="header">   
      <h1 class="titulo">
        <span class="header1">Equipo</span>
        <span class="header2">Basket</span>
      </h1>
    </header>
    
    <app-jugadores></app-jugadores>`,
    
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [JugadoresComponent]
})

export class App {
  protected readonly title = signal('equipo_basket');
}
