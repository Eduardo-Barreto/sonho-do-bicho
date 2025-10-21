import { Animal } from '../models/Animal';

/**
 * Interface para serviços de IA
 * Princípio ISP (Interface Segregation): interface focada
 * Princípio OCP (Open/Closed): permite trocar implementação (Gemini, GPT, etc)
 */
export interface IAIService {
  /**
   * Analisa um sonho e retorna o animal mais relevante
   * @param dream - Descrição do sonho
   * @param animals - Lista de animais disponíveis
   * @returns Animal recomendado com justificativa
   */
  analyzeDream(dream: string, animals: Animal[]): Promise<{
    animal: Animal;
    justificativa: string;
  }>;
}
