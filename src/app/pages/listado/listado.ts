import { Component, OnInit, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PokemonBasic, PokemonListResponse } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado.html',
  styleUrl: './listado.css',
})
export class Listado implements OnInit {

  constructor(private pokemonService: PokemonService, private router: Router) {
    effect(() => {
      this.loadPokemons();
    });
  }

  pokemons = signal<PokemonBasic[]>([]);
  limit = signal<number>(20);
  offset = signal<number>(0);

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons(): void {
    this.pokemonService
      .getPokemonPage(this.limit(), this.offset())
      .subscribe((data: PokemonListResponse) => {
        this.pokemons.set(data.results);
      });
  }

  nextPage(): void {
    this.offset.update(val => val + this.limit());
  }

  prevPage(): void {
    if (this.offset() > 0) {
      this.offset.update(val => val - this.limit());
    }
  }

  goDetalle(name: string): void {
    this.router.navigate(['/detalle', name]);
  }

  getPokemonId(url: string): string {
    return url.split('/').filter(Boolean).pop()!;
  }
}