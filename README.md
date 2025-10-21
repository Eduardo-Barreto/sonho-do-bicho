# 🎰 Jogo do Bicho AI - Análise de Sonhos

Sistema CLI em TypeScript que usa IA (Gemini) para analisar sonhos e recomendar números do jogo do bicho.

## 🏗️ Arquitetura SOLID

Este projeto demonstra os princípios SOLID:

### Single Responsibility Principle (SRP)
- `Animal`: apenas dados do domínio
- `AnimalRepository`: apenas carrega e fornece dados
- `GeminiService`: apenas comunica com API Gemini
- `DreamAnalyzer`: apenas coordena análise

### Open/Closed Principle (OCP)
- Extensível via interfaces
- Pode-se trocar `GeminiService` por `OpenAIService` sem alterar código
- Pode-se trocar `AnimalRepository` por uma implementação de BD

### Liskov Substitution Principle (LSP)
- Qualquer implementação de `IAIService` pode substituir `GeminiService`
- Qualquer implementação de `IAnimalRepository` pode substituir `AnimalRepository`

### Interface Segregation Principle (ISP)
- Interfaces pequenas e focadas (`IAIService`, `IAnimalRepository`)
- Clientes dependem apenas do que precisam

### Dependency Inversion Principle (DIP)
- `DreamAnalyzer` depende de abstrações (interfaces), não de classes concretas
- Dependency Injection no Composition Root (`index.ts`)

## 📁 Estrutura do Projeto

```
src/
├── models/              # Entidades de domínio
│   └── Animal.ts
├── interfaces/          # Contratos (abstrações)
│   ├── IAIService.ts
│   └── IAnimalRepository.ts
├── services/            # Lógica de negócio
│   ├── GeminiService.ts
│   └── DreamAnalyzer.ts
├── repositories/        # Acesso a dados
│   └── AnimalRepository.ts
├── data/                # Dados estáticos
│   └── animais.json
└── index.ts             # CLI e Composition Root
```

## 🚀 Como usar

### 1. Instalar dependências

```bash
cd jogo-bicho-ai
npm install
```

### 2. Configurar API Key do Gemini

```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione sua chave:
```
GEMINI_API_KEY=sua_chave_aqui
```

Obtenha sua chave gratuita em: https://aistudio.google.com/apikey

### 3. Executar

```bash
npm start "Sonhei com um leão dourado rugindo na floresta"
```

ou use ts-node para desenvolvimento:

```bash
npm run dev "Sonhei com uma cobra preta no jardim"
```

## 📝 Exemplo de saída

```
🔮 Analisando seu sonho...

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 ANIMAL RECOMENDADO: Leão
📊 Número: 16
🎲 Dezenas sugeridas: 61, 62, 63, 64

💭 Justificativa:
   O leão dourado rugindo representa força e poder espiritual.

✨ Significados positivos:
   • Jesus
   • O Leão de Judá
   • Ser espiritual forte
   • Coragem

⚠️  Significados negativos:
   • O inimigo

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## 🧪 Testando diferentes implementações

Exemplo de como trocar o serviço de IA (OCP em ação):

```typescript
// Em vez de:
const aiService = new GeminiService(apiKey);

// Você poderia usar:
const aiService = new OpenAIService(apiKey);
// ou
const aiService = new ClaudeService(apiKey);

// O DreamAnalyzer continua funcionando!
const dreamAnalyzer = new DreamAnalyzer(aiService, animalRepository);
```

## 📦 Animais Disponíveis

18 animais do jogo do bicho:
- Águia (2)
- Burro (3)
- Borboleta (4)
- Cachorro (5)
- Cabra (6)
- Cobra (9)
- Coelho (10)
- Cavalo (11)
- Elefante (12)
- Gato (14)
- Jacaré (15)
- Leão (16)
- Macaco (17)
- Porco (18)
- Tigre (22)
- Urso (23)
- Veado (24)
- Vaca (25)

## 🛠️ Scripts

- `npm run build` - Compila TypeScript para JavaScript
- `npm start` - Compila e executa
- `npm run dev` - Executa com ts-node (desenvolvimento)

## 📚 Tecnologias

- TypeScript
- Google Generative AI (Gemini)
- Node.js
- dotenv
