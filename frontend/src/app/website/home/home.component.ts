import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Evento } from 'src/app/interfaces/events-list.interface';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  eventos: Evento[] = [];
  mostrarTodosEventos = false;

  constructor ( private http: HttpClient ) {
  }

  ngOnInit(): void {
    this.http.get<Evento[]>('assets/json/events-list.json')
      .subscribe(data => this.eventos = data);
  }

  categorias: (number | 'all')[] = ['all', 2025, 2026, 2027];
  filtroActual: number | 'all' = 'all';

  get eventosFiltrados(): Evento[] {
    if (this.filtroActual === 'all') {
      return this.eventos;
    }
    return this.eventos.filter(e => e.categoria === this.filtroActual);
  }

  cambiarFiltro(categoria: number | 'all') {
    this.filtroActual = categoria;
  }

}
