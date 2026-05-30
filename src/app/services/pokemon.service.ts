import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PokemonDetail, PokemonListResponse } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  constructor(private http: HttpClient) {}

  getPokemonList() {
    return this.http.get<PokemonListResponse>('https://pokeapi.co/api/v2/pokemon?limit=1000');
  }

  getPokemonPage(limit: number, offset: number) {
    return this.http.get<PokemonListResponse>(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
  }

  getPokemonByName(name: string) {
    return this.http.get<PokemonDetail>(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
  }

}