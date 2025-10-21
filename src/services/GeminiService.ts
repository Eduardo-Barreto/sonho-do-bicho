import { GoogleGenerativeAI } from '@google/generative-ai';
import { IAIService } from '../interfaces/IAIService';
import { Animal } from '../models/Animal';

/**
 * Implementação do serviço de IA usando Gemini
 * Princípio SRP: responsável apenas por interagir com a API do Gemini
 * Princípio OCP: pode ser substituído por outra implementação de IAIService
 */
export class GeminiService implements IAIService {
  private genAI: GoogleGenerativeAI;
  private model;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }

  async analyzeDream(
    dream: string,
    animals: Animal[]
  ): Promise<{ animal: Animal; justificativa: string }> {
    const prompt = this.buildPrompt(dream, animals);

    try {
      const result = await this.model.generateContent(prompt);
      const response = result.response.text();

      return this.parseResponse(response, animals);
    } catch (error) {
      throw new Error(
        `Erro ao analisar sonho com Gemini: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
      );
    }
  }

  private buildPrompt(dream: string, animals: Animal[]): string {
    const animalList = animals
      .map((a) => {
        const meanings = [
          ...a.significadosPositivos.map((s) => `+ ${s}`),
          ...a.significadosNegativos.map((s) => `- ${s}`),
        ].join(', ');
        return `${a.numero}. ${a.nome}: ${meanings || 'Sem significados'}`;
      })
      .join('\n');

    return `Você é um especialista em interpretação de sonhos para o jogo do bicho.

ANIMAIS DISPONÍVEIS E SEUS SIGNIFICADOS:
${animalList}

SONHO DO USUÁRIO:
"${dream}"

Analise o sonho e escolha O ANIMAL MAIS ADEQUADO da lista acima.
Considere:
- Animais mencionados diretamente no sonho
- Significados simbólicos que correspondem aos elementos do sonho
- Emoções e contexto do sonho

Responda EXATAMENTE neste formato JSON (sem markdown, sem backticks):
{
  "numero": <número do animal>,
  "justificativa": "<explicação de 1-2 frases do por quê este animal foi escolhido>"
}`;
  }

  private parseResponse(
    response: string,
    animals: Animal[]
  ): { animal: Animal; justificativa: string } {
    try {
      // Remove possíveis markdown code blocks
      const cleanResponse = response
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();

      const parsed = JSON.parse(cleanResponse);

      const animal = animals.find((a) => a.numero === parsed.numero);

      if (!animal) {
        throw new Error(`Animal com número ${parsed.numero} não encontrado`);
      }

      return {
        animal,
        justificativa: parsed.justificativa,
      };
    } catch (error) {
      // Fallback: se não conseguir parsear, retorna um animal aleatório
      console.error('Erro ao parsear resposta:', error);
      const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
      return {
        animal: randomAnimal,
        justificativa:
          'Não foi possível analisar o sonho adequadamente. Animal escolhido aleatoriamente.',
      };
    }
  }
}
