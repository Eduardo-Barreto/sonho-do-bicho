import * as dotenv from 'dotenv';
import { DreamAnalyzer } from './services/DreamAnalyzer';
import { GeminiService } from './services/GeminiService';
import { AnimalRepository } from './repositories/AnimalRepository';

// Carrega variáveis de ambiente
dotenv.config();

/**
 * CLI principal
 * Demonstra Dependency Injection manual (Composition Root)
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('');
    console.log('🎰 JOGO DO BICHO - ANÁLISE DE SONHOS COM IA');
    console.log('');
    console.log('Uso: npm start "descrição do seu sonho"');
    console.log('');
    console.log('Exemplo: npm start "Sonhei com um leão dourado rugindo na floresta"');
    console.log('');
    process.exit(1);
  }

  const dream = args.join(' ');

  // Validação da API key
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('');
    console.error('❌ Erro: GEMINI_API_KEY não configurada');
    console.error('');
    console.error('1. Copie o arquivo .env.example para .env');
    console.error('2. Adicione sua chave da API do Gemini');
    console.error('3. Obtenha sua chave em: https://aistudio.google.com/apikey');
    console.error('');
    process.exit(1);
  }

  try {
    // Dependency Injection (Composition Root)
    const animalRepository = new AnimalRepository();
    const aiService = new GeminiService(apiKey);
    const dreamAnalyzer = new DreamAnalyzer(aiService, animalRepository);

    console.log('');
    console.log('🔮 Analisando seu sonho...');
    console.log('');

    const result = await dreamAnalyzer.analyze(dream);

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
    console.log(`🎯 ANIMAL RECOMENDADO: ${result.animal.nome}`);
    console.log(`📊 Número: ${result.animal.numero}`);
    console.log(`🎲 Dezenas sugeridas: ${result.dezenasSugeridas.join(', ')}`);
    console.log('');
    console.log(`💭 Justificativa:`);
    console.log(`   ${result.justificativa}`);
    console.log('');

    if (result.animal.hasPositiveMeanings()) {
      console.log(`✨ Significados positivos:`);
      result.animal.significadosPositivos.forEach((sig) => {
        console.log(`   • ${sig}`);
      });
      console.log('');
    }

    if (result.animal.hasNegativeMeanings()) {
      console.log(`⚠️  Significados negativos:`);
      result.animal.significadosNegativos.forEach((sig) => {
        console.log(`   • ${sig}`);
      });
      console.log('');
    }

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
  } catch (error) {
    console.error('');
    console.error('❌ Erro ao analisar sonho:');
    console.error(error instanceof Error ? error.message : 'Erro desconhecido');
    console.error('');
    process.exit(1);
  }
}

main();
