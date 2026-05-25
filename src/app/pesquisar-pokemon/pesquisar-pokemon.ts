import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PokemonService } from '../services/pokemon-service';

@Component({
  selector: 'app-pesquisar-pokemon',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pesquisar-pokemon.html',
  styleUrl: './pesquisar-pokemon.css',
})
export class PesquisarPokemon {
  nomePokemon: string = '';
  pokemon: any = null;
  erro: string = '';

  constructor(private pokemonService: PokemonService) {}

  pesquisar() {
    this.erro = '';

    if (!this.nomePokemon.trim()) {
      this.erro = 'Digite o nome de um Pokémon';
      return;
    }

    this.pokemonService.buscarPokemon(this.nomePokemon)
      .subscribe({
        next: (dados) => {
          this.pokemon = dados;
        },
        error: () => {
          this.erro = 'Pokémon não encontrado';
          this.pokemon = null;
        }
      });
  }
}