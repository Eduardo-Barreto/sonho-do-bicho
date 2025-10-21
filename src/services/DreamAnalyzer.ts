import { IAIService } from '../interfaces/IAIService';
import { IAnimalRepository } from '../interfaces/IAnimalRepository';
import { Animal } from '../models/Animal';

/**
 * Serviço principal de análise de sonhos
 * Princípio SRP: coordena a análise de sonhos
 * Princípio DIP: depende de abstrações (interfaces), não de implementações concretas
 * Princípio OCP: extensível sem modificação (podemos trocar IA ou repository)
 */
export class DreamAnalyzer {
  constructor(
    private readonly aiService: IAIService,
    private readonly animalRepository: IAnimalRepository
  ) {}

  async analyze(dream: string): Promise<{
    animal: Animal;
    justificativa: string;
    dezenasSugeridas: string[];
  }> {
    if (!dream || dream.trim().length === 0) {
      throw new Error('O sonho não pode estar vazio');
    }

    const animals = this.animalRepository.getAll();

    if (animals.length === 0) {
      throw new Error('Nenhum animal disponível no repositório');
    }

    const result = await this.aiService.analyzeDream(dream, animals);

    return {
      animal: result.animal,
      justificativa: result.justificativa,
      dezenasSugeridas: result.animal.dezenas,
    };
  }
}
