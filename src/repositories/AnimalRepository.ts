import { IAnimalRepository } from '../interfaces/IAnimalRepository';
import { Animal } from '../models/Animal';
import animaisData from '../data/animais.json';

/**
 * Implementação do repositório de animais
 * Princípio SRP: responsável apenas por carregar e fornecer dados
 * Princípio DIP: implementa a abstração IAnimalRepository
 */
export class AnimalRepository implements IAnimalRepository {
  private animals: Animal[];

  constructor() {
    this.animals = this.loadAnimals();
  }

  private loadAnimals(): Animal[] {
    return animaisData.map(
      (data) =>
        new Animal(
          data.numero,
          data.nome,
          data.dezenas,
          data.significadosPositivos,
          data.significadosNegativos
        )
    );
  }

  getAll(): Animal[] {
    return this.animals;
  }

  findByName(name: string): Animal | undefined {
    return this.animals.find(
      (animal) => animal.nome.toLowerCase() === name.toLowerCase()
    );
  }

  findByNumber(number: number): Animal | undefined {
    return this.animals.find((animal) => animal.numero === number);
  }
}
