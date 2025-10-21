import { IAIService } from '../interfaces/IAIService';
import { Animal } from '../models/Animal';

/**
 * Implementação Mock do serviço de IA
 * Útil para testes e demonstração do princípio OCP
 * Pode substituir GeminiService sem alterar DreamAnalyzer
 */
export class MockAIService implements IAIService {
  async analyzeDream(
    dream: string,
    animals: Animal[]
  ): Promise<{ animal: Animal; justificativa: string }> {
    // Análise simples baseada em palavras-chave
    const dreamLower = dream.toLowerCase();

    // Procura por menções diretas de animais
    for (const animal of animals) {
      if (dreamLower.includes(animal.nome.toLowerCase())) {
        return {
          animal,
          justificativa: `O animal "${animal.nome}" foi mencionado diretamente no sonho.`,
        };
      }
    }

    // Análise por palavras-chave simbólicas
    const keywords = {
      leão: ['força', 'poder', 'coragem', 'rei', 'majestade', 'dourado'],
      cobra: ['medo', 'traição', 'mentira', 'perigo', 'veneno'],
      cavalo: ['velocidade', 'liberdade', 'corrida', 'movimento', 'energia'],
      cachorro: ['amigo', 'fiel', 'proteção', 'companheiro', 'leal'],
      águia: ['voar', 'alto', 'visão', 'liberdade', 'profético'],
      elefante: ['grande', 'força', 'memória', 'importante', 'impacto'],
      borboleta: ['transformação', 'mudança', 'beleza', 'liberdade', 'leve'],
      gato: ['independente', 'mistério', 'noite', 'precioso'],
      urso: ['abraço', 'conforto', 'hibernar', 'protetor'],
      coelho: ['rápido', 'crescimento', 'multiplicação', 'fertilidade'],
    };

    // Busca por palavras-chave
    for (const [animalName, words] of Object.entries(keywords)) {
      for (const word of words) {
        if (dreamLower.includes(word)) {
          const animal = animals.find(
            (a) => a.nome.toLowerCase() === animalName
          );
          if (animal) {
            return {
              animal,
              justificativa: `O sonho contém elementos simbólicos relacionados a "${animal.nome}" (palavra-chave: "${word}").`,
            };
          }
        }
      }
    }

    // Fallback: retorna animal aleatório
    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
    return {
      animal: randomAnimal,
      justificativa:
        'Não foi possível identificar um animal específico. Animal escolhido por intuição.',
    };
  }
}
