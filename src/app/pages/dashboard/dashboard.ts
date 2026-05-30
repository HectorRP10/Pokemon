import { Component, OnInit, signal } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonBasic, PokemonListResponse } from '../../models/pokemon.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  pokemons = signal<PokemonBasic[]>([]);

  constructor(
    private pokemonService: PokemonService,
    private router: Router
  ) {}

  goDetalle(name: string): void {
    this.router.navigate(['/detalle', name]);
  }

  ngOnInit(): void {
    this.pokemonService.getPokemonList().subscribe((data: PokemonListResponse) => {

      const shuffled = [...data.results].sort(() => 0.5 - Math.random());

      this.pokemons.set(shuffled.slice(0, 10));

      console.log(this.pokemons());
    });
  }

  getPokemonId(url: string): string {
    return url.split('/').filter(Boolean).pop()!;
  }

}
