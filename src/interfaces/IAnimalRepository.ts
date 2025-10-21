import { Animal } from '../models/Animal';

/**
 * Interface para repositório de animais
 * Princípio ISP (Interface Segregation): interface focada e coesa
 * Princípio DIP (Dependency Inversion): dependemos de abstração, não implementação
 */
export interface IAnimalRepository {
  /**
   * Retorna todos os animais do jogo do bicho
   */
  getAll(): Animal[];

  /**
   * Busca um animal pelo nome
   */
  findByName(name: string): Animal | undefined;

  /**
   * Busca um animal pelo número
   */
  findByNumber(number: number): Animal | undefined;
}
