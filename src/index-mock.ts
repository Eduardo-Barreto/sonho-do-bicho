import { DreamAnalyzer } from './services/DreamAnalyzer';
import { MockAIService } from './services/MockAIService';
import { AnimalRepository } from './repositories/AnimalRepository';

/**
 * CLI usando MockAIService em vez de GeminiService
 * Demonstração do princípio OCP (Open/Closed)
 *
 * Para usar: npm run dev-mock "seu sonho aqui"
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('');
    console.log('🎰 JOGO DO BICHO - ANÁLISE DE SONHOS (MODO MOCK)');
    console.log('');
    console.log('Uso: ts-node src/index-mock.ts "descrição do seu sonho"');
    console.log('');
    console.log('Este modo usa análise simples por palavras-chave (sem IA)');
    console.log('');
    process.exit(1);
  }

  const dream = args.join(' ');

  try {
    // Dependency Injection com MockAIService
    // Note que DreamAnalyzer funciona EXATAMENTE IGUAL
    // Isso é o princípio Open/Closed em ação!
    const animalRepository = new AnimalRepository();
    const aiService = new MockAIService(); // <-- Única diferença!
    const dreamAnalyzer = new DreamAnalyzer(aiService, animalRepository);

    console.log('');
    console.log('🔮 Analisando seu sonho (modo mock)...');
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
