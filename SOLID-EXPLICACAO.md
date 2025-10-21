# 📚 Explicação Detalhada dos Princípios SOLID

Este documento explica como cada princípio SOLID foi aplicado no projeto.

---

## 🎯 S - Single Responsibility Principle (SRP)

> "Uma classe deve ter apenas uma razão para mudar"

### Exemplos no projeto:

**✅ Animal.ts**
- **Responsabilidade única**: Representa os dados de um animal
- **Mudaria apenas se**: A estrutura de dados de um animal mudar
```typescript
export class Animal {
  constructor(
    public readonly numero: number,
    public readonly nome: string,
    // ...
  ) {}

  // Apenas métodos relacionados aos dados do animal
  hasPositiveMeanings(): boolean
  hasNegativeMeanings(): boolean
}
```

**✅ AnimalRepository.ts**
- **Responsabilidade única**: Carregar e fornecer dados de animais
- **Mudaria apenas se**: A fonte de dados mudar (JSON → Banco de dados)

**✅ GeminiService.ts**
- **Responsabilidade única**: Comunicar com a API do Gemini
- **Mudaria apenas se**: A API do Gemini mudar

**✅ DreamAnalyzer.ts**
- **Responsabilidade única**: Coordenar a análise de sonhos
- **Mudaria apenas se**: A lógica de análise mudar

---

## 🔓 O - Open/Closed Principle (OCP)

> "Aberto para extensão, fechado para modificação"

### Como aplicamos:

**Interface IAIService permite trocar implementação:**

```typescript
// Podemos adicionar novas implementações SEM modificar código existente

// Implementação 1: Gemini
const aiService = new GeminiService(apiKey);

// Implementação 2: Mock (para testes)
const aiService = new MockAIService();

// Implementação 3: OpenAI (futura)
const aiService = new OpenAIService(apiKey);

// Implementação 4: Claude (futura)
const aiService = new ClaudeService(apiKey);

// DreamAnalyzer continua funcionando sem alterações!
const analyzer = new DreamAnalyzer(aiService, repository);
```

**Demonstração prática:**
- `src/index.ts` → usa `GeminiService`
- `src/index-mock.ts` → usa `MockAIService`
- Ambos funcionam perfeitamente porque dependem da **interface**, não da implementação

---

## 🔄 L - Liskov Substitution Principle (LSP)

> "Objetos de uma superclasse devem poder ser substituídos por objetos de suas subclasses"

### Como aplicamos:

**Qualquer implementação de IAIService pode substituir outra:**

```typescript
interface IAIService {
  analyzeDream(dream: string, animals: Animal[]): Promise<{
    animal: Animal;
    justificativa: string;
  }>;
}

// GeminiService implementa o contrato
class GeminiService implements IAIService {
  async analyzeDream(...) { /* usa API */ }
}

// MockAIService implementa o MESMO contrato
class MockAIService implements IAIService {
  async analyzeDream(...) { /* usa lógica simples */ }
}
```

**Teste de substituição:**
```typescript
// Funciona com Gemini
const analyzer1 = new DreamAnalyzer(new GeminiService(key), repo);
await analyzer1.analyze("meu sonho"); // ✅

// Funciona com Mock
const analyzer2 = new DreamAnalyzer(new MockAIService(), repo);
await analyzer2.analyze("meu sonho"); // ✅

// Comportamento consistente!
```

---

## 🎨 I - Interface Segregation Principle (ISP)

> "Clientes não devem depender de interfaces que não usam"

### Como aplicamos:

**Interfaces pequenas e focadas:**

**❌ Ruim (interface "gorda"):**
```typescript
interface IService {
  analyzeDream(): void;
  getAnimals(): void;
  saveToDatabase(): void;
  sendEmail(): void;
  generateReport(): void;
  // Muitas responsabilidades!
}
```

**✅ Bom (interfaces segregadas):**
```typescript
// Interface focada apenas em IA
interface IAIService {
  analyzeDream(dream: string, animals: Animal[]): Promise<Result>;
}

// Interface focada apenas em dados
interface IAnimalRepository {
  getAll(): Animal[];
  findByName(name: string): Animal | undefined;
  findByNumber(number: number): Animal | undefined;
}
```

**Benefício:**
- `GeminiService` implementa apenas `IAIService`
- `AnimalRepository` implementa apenas `IAnimalRepository`
- Nenhuma classe é forçada a implementar métodos desnecessários

---

## 🔌 D - Dependency Inversion Principle (DIP)

> "Dependa de abstrações, não de implementações concretas"

### Como aplicamos:

**❌ Ruim (dependência concreta):**
```typescript
class DreamAnalyzer {
  private gemini: GeminiService; // ❌ Depende de classe concreta
  private repo: AnimalRepository; // ❌ Depende de classe concreta

  constructor() {
    this.gemini = new GeminiService(); // ❌ Cria internamente
    this.repo = new AnimalRepository(); // ❌ Cria internamente
  }
}
```

**✅ Bom (dependência de abstração):**
```typescript
class DreamAnalyzer {
  constructor(
    private readonly aiService: IAIService,      // ✅ Interface
    private readonly repository: IAnimalRepository // ✅ Interface
  ) {}
  // Dependências injetadas via construtor
}
```

**Dependency Injection (Composition Root):**
```typescript
// index.ts - único lugar onde criamos instâncias concretas
const repository = new AnimalRepository();
const aiService = new GeminiService(apiKey);
const analyzer = new DreamAnalyzer(aiService, repository);
```

**Benefícios:**
1. **Testabilidade**: Podemos injetar mocks nos testes
2. **Flexibilidade**: Fácil trocar implementações
3. **Desacoplamento**: Classes não conhecem detalhes de implementação

---

## 🧪 Testabilidade

Os princípios SOLID tornam o código facilmente testável:

```typescript
// Teste unitário de DreamAnalyzer
describe('DreamAnalyzer', () => {
  it('deve analisar sonho corretamente', async () => {
    // Arrange: Cria mocks
    const mockAI: IAIService = {
      analyzeDream: async () => ({
        animal: mockAnimal,
        justificativa: 'teste'
      })
    };

    const mockRepo: IAnimalRepository = {
      getAll: () => [mockAnimal],
      findByName: () => undefined,
      findByNumber: () => undefined
    };

    // Act: Injeta mocks
    const analyzer = new DreamAnalyzer(mockAI, mockRepo);
    const result = await analyzer.analyze('sonho teste');

    // Assert
    expect(result.animal).toBe(mockAnimal);
  });
});
```

---

## 🎓 Resumo dos Benefícios

| Princípio | Benefício Principal |
|-----------|-------------------|
| **SRP** | Código mais coeso e fácil de entender |
| **OCP** | Extensível sem quebrar código existente |
| **LSP** | Implementações intercambiáveis |
| **ISP** | Interfaces simples e focadas |
| **DIP** | Código desacoplado e testável |

---

## 🚀 Como Estender o Sistema

### Adicionar novo serviço de IA (ex: OpenAI):

1. Crie `OpenAIService.ts`:
```typescript
export class OpenAIService implements IAIService {
  async analyzeDream(dream: string, animals: Animal[]) {
    // Implementação usando OpenAI API
  }
}
```

2. Use no index.ts:
```typescript
const aiService = new OpenAIService(apiKey); // Só isso!
const analyzer = new DreamAnalyzer(aiService, repository);
```

### Adicionar banco de dados:

1. Crie `DatabaseRepository.ts`:
```typescript
export class DatabaseRepository implements IAnimalRepository {
  getAll(): Animal[] {
    // Busca do banco
  }
}
```

2. Use no index.ts:
```typescript
const repository = new DatabaseRepository(); // Só isso!
const analyzer = new DreamAnalyzer(aiService, repository);
```

**Nenhuma outra classe precisa ser modificada!** 🎉
