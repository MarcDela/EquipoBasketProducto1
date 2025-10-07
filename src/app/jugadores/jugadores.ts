import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-jugadores',
  imports: [CommonModule],
  templateUrl: './jugadores.html',
  styleUrls: ['./jugadores.css'],
  standalone: true,
})
export class JugadoresComponent {
  jugadores = [
    { nombre: 'Luka Doncic', posicion: 'Base', foto: '/jugadores/luka.jpg' },
    { nombre: 'Austin Reeves', posicion: 'Escolta', foto: '/jugadores/austin.jpg' },
    { nombre: 'Lebron James', posicion: 'Alero', foto: '/jugadores/bron.jpg' },
    { nombre: 'Rui Hachimura', posicion: 'Ala-Pívot', foto: '/jugadores/rui.jpg' },
    { nombre: 'Deandre Ayton', posicion: 'Pívot', foto: '/jugadores/ayton.jpg' },
    // Agregar mas jugadores si queremos
  ];
}