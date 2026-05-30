import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonBasic, PokemonListResponse } from '../../models/pokemon.model';

@Component({
  selector: 'app-busqueda',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './busqueda.html',
  styleUrl: './busqueda.css',
})
export class Busqueda implements OnInit {

  constructor(private pokemonService: PokemonService) {}

  allPokemons = signal<PokemonBasic[]>([]);
  search = signal<string>('');

  results = computed(() => {
    const term = this.search().toLowerCase().trim();
    if (term.length < 3) return [];
    return this.allPokemons().filter(p => p.name.toLocaleLowerCase().includes(term)).slice(0, 20);
  });

  ngOnInit(): void {
    this.pokemonService.getPokemonList().subscribe((data: PokemonListResponse) => {
      this.allPokemons.set(data.results);
    });
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.search.set(value);
  }

  getPokemonId(url: string): string {
    return url.split('/').filter(Boolean).pop()!;
  }
}
