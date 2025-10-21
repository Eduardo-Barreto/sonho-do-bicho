# 🧪 Como Testar o Sistema

## 1. Configurar a API Key

Primeiro, você precisa de uma chave da API do Gemini (gratuita):

1. Acesse: https://aistudio.google.com/apikey
2. Clique em "Get API Key" / "Create API Key"
3. Copie a chave gerada

Depois, crie o arquivo `.env`:

```bash
cd jogo-bicho-ai
cp .env.example .env
```

Edite o `.env` e cole sua chave:
```
GEMINI_API_KEY=sua_chave_aqui
```

## 2. Exemplos de Sonhos para Testar

### Teste 1: Leão
```bash
npm start "Sonhei com um leão dourado rugindo na selva"
```

**Resultado esperado**: Animal Leão (16) - dezenas: 61, 62, 63, 64

### Teste 2: Cobra
```bash
npm start "Sonhei que uma cobra preta estava no meu jardim"
```

**Resultado esperado**: Animal Cobra (9) - dezenas: 33, 34, 35, 36

### Teste 3: Cavalo
```bash
npm start "Sonhei com cavalos brancos correndo em um campo aberto"
```

**Resultado esperado**: Animal Cavalo (11) - dezenas: 41, 42, 43, 44

### Teste 4: Cachorro
```bash
npm start "Meu cachorro de estimação apareceu no sonho me protegendo"
```

**Resultado esperado**: Animal Cachorro (5) - dezenas: 17, 18, 19, 20

### Teste 5: Borboleta
```bash
npm start "Vi várias borboletas coloridas voando em transformação"
```

**Resultado esperado**: Animal Borboleta (4) - dezenas: 13, 14, 15, 16

### Teste 6: Simbolismo complexo
```bash
npm start "Sonhei que estava em uma situação difícil e alguém muito poderoso me ajudou"
```

**Resultado possível**: Elefante (12) ou Leão (16) - dependendo da análise da IA

## 3. Verificar a Saída

A saída deve mostrar:
- ✅ Animal recomendado
- ✅ Número do animal
- ✅ Dezenas para jogar
- ✅ Justificativa da IA
- ✅ Significados positivos/negativos

## 4. Compilar (Opcional)

Se quiser testar a compilação:

```bash
npm run build
node dist/index.js "seu sonho aqui"
```

## 5. Troubleshooting

### Erro: "GEMINI_API_KEY não configurada"
- Certifique-se de que criou o arquivo `.env`
- Verifique se a chave está correta
- Execute no mesmo diretório onde está o `.env`

### Erro: "Erro ao analisar sonho com Gemini"
- Verifique sua conexão com internet
- Confirme se a API key é válida
- Tente novamente em alguns segundos

### Erro de TypeScript
```bash
npm run build
```
Verifique se há erros de compilação
