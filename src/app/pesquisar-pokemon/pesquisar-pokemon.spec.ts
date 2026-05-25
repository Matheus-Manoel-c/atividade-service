import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PesquisarPokemon } from './pesquisar-pokemon';

describe('PesquisarPokemon', () => {
  let component: PesquisarPokemon;
  let fixture: ComponentFixture<PesquisarPokemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PesquisarPokemon],
    }).compileComponents();

    fixture = TestBed.createComponent(PesquisarPokemon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
