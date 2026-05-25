import { Component, signal } from '@angular/core';
import { PesquisarPokemon } from './pesquisar-pokemon/pesquisar-pokemon';

@Component({
  selector: 'app-root',
  imports: [PesquisarPokemon],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
