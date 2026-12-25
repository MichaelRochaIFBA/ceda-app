# CEDA — Chamadas Emergenciais para Deficientes Auditivos (Front-End Mobile)

Aplicativo mobile front-end desenvolvido em **React Native**, **Expo** (SDK 58) e **TypeScript** para a demonstração acadêmica do projeto **CEDA** (versão declarada `1.0.0` em `package.json` e `app.json`; pasta sem metadados Git).

---

## 1. Objetivo e Limitações do Protótipo

> **Aviso:** Este aplicativo é uma **demonstração acadêmica de front-end mobile**.
>
> - **Não é um serviço de emergência** e não presta socorro.
> - **Não realiza chamadas**, não se conecta ao SAMU ou a qualquer órgão oficial e não envia dados pela rede.
> - **Não usa back-end**, autenticação, banco de dados, notificações ou analytics.
> - **Não usa câmera, galeria ou seletor de arquivos** (a inclusão de imagem alterna apenas um estado booleano em memória).
> - **Não usa GPS, permissões de localização ou SDK de mapas** (o mapa é uma ilustração estática local e o endereço de Eunápolis · BA é fictício).
> - **Não faz triagem médica**, diagnóstico ou orientação clínica.

O banner **`SIMULAÇÃO ACADÊMICA · NENHUM ENVIO REAL`** permanece visível nas seis etapas. Ao reiniciar a demonstração, o estado temporário em memória é limpo.

---

## 2. Fluxo das 6 Etapas

`Início → Atendimento → Detalhes → Imagem → Localização → Revisão / Confirmação`

1. **Etapa 1 — Início e orientação (`app/index.tsx`):** marca CEDA, selo `DEMO`, barra de progresso (`Etapa 1 de 6`), aviso acadêmico, ilustração fictícia e botão **“Começar demonstração”**.
2. **Etapa 2 — Seleção do atendimento (`app/step2.tsx`):** opção selecionável **“Atendimento de saúde — SAMU · demonstração”** (ícone `medkit-outline` da família Ionicons), seção desativada **“Outros serviços”** e aviso de que não há conexão real. Impede avançar sem seleção.
3. **Etapa 3 — Detalhes ilustrativos (`app/step3.tsx`):** opções de situação usando a família `FontAwesome6` (`solid`) de `@expo/vector-icons` (*Mal-estar* com `face-frown`, *Queda* com `person-falling`, *Acidente* com `triangle-exclamation`, *Outro* com `ellipsis`) e gravidade percebida (*Baixa*, *Moderada*, *Alta*, sem ícones fixos para evitar conotação de triagem), com aviso de que não é triagem nem orientação médica. Mantém `checkmark-circle` (Ionicons) como indicador de seleção além da cor. Impede avançar sem ambas as seleções.
4. **Etapa 4 — Imagem de apoio (`app/step4.tsx`):** botão **“Selecionar imagem (simulado)”** / **“Remover imagem simulada”** que alterna apenas estado em memória, além de **“Pular esta etapa”**.
5. **Etapa 5 — Localização de exemplo (`app/step5.tsx`):** ilustração local estática de mapa com marcador, cartão `Região central — Eunápolis · BA (local fictício)` e botão **“Usar localização de exemplo”**.
6. **Etapa 6 — Revisão e conclusão (`app/step6.tsx`, RF-06):**
   - **Estado de revisão (inicial ao chegar à etapa 6):** exibe o resumo das cinco categorias com controles **“Alterar”** (mínimo `48 × 48` unidades lógicas no próprio `Pressable`, sem depender de `hitSlop`) e o botão **“Concluir demonstração”**, **sem** exibir a mensagem de conclusão.
   - **Estado de conclusão (somente após tocar em “Concluir demonstração”):** exibe o cartão verde **“Demonstração concluída — Nenhum chamado ou informação foi enviado.”**, o aviso de que o protótipo não presta socorro, não faz triagem e não substitui canais oficiais, o botão **“Voltar ao resumo”** (no corpo da tela e no cabeçalho) e o botão **“Voltar ao início”** (limpa o estado e retorna à etapa 1).
   - **Edição após concluir:** tocar em **“Alterar”** ou alterar qualquer escolha invalida `completed` automaticamente, retornando ao estado de revisão e exigindo nova confirmação explícita para concluir novamente.

---

## 3. Requisitos e Execução

- **Node.js:** testado localmente com `v22.23.5` (e `npm 10.9.9`).
- **Dependências principais (`package.json`):** `expo ~58.1.4`, `expo-router ~58.1.1`, `expo-constants ~58.0.16`, `expo-linking ~58.0.17`, `expo-status-bar ~58.0.6`, `react 19.3.0`, `react-dom 19.3.0`, `react-native 0.88.2`, `react-native-safe-area-context ~5.11.1`, `react-native-screens ~4.31.0`, `react-native-web ^0.21.4`, `@expo/vector-icons ^15.1.1` (e `fsevents ^2.3.3` opcional para macOS).
- **Dependências de teste:** `jest ^29.7.0`, `jest-expo ~58.0.17`, `@testing-library/react-native ^14.1.1`, `babel-preset-expo ~58.0.31`, `ts-jest ^29.1.2`, `typescript ^5.7.0`.

```bash
# Instalar dependências
npm install

# Iniciar o servidor Expo limpando o cache (no macOS, npm start já eleva o ulimit)
npm start -- -c
# ou: npx expo start -c

# Executar testes automatizados
npm test

# Executar testes detalhados e salvar o registro em arquivo (opcional)
npm test -- --verbose | tee registro-testes.txt

# Executar checagem estrita de tipos TypeScript
npm run typecheck
```

> **Nota sobre Expo Go no iOS:** o projeto está configurado em **Expo SDK 58** (`sdkVersion: 58.0.0`), compatível com o Expo Go atual da App Store. Caso apareça aviso de login no iOS, entre com a mesma conta gratuita do Expo no computador (`npx expo login`) e no aplicativo Expo Go do iPhone. Se uma porta antiga já estiver em execução com SDK 51, finalize-a com `Ctrl + C` e rode `npm start -- -c`.

---

## 4. Testes Automatizados e Cobertura Real

Os testes utilizam **Jest (`jest-expo ~58.0.17`)** e **React Native Testing Library (`^14.1.1`)** exercitando o código real da aplicação (`DemoFlowProvider`, `flowReducer`, `validateFlowStep`, componentes e as seis telas), com mocks mínimos apenas em fronteiras nativas/de navegação (`expo-router`, `@expo/vector-icons`, `react-native-safe-area-context` e `expo-status-bar`).

Resultado da execução direta mais recente na pasta do projeto, em 25/12/2026: `npm test -- --verbose` — código de saída `0`, 4 suítes aprovadas, 41 testes aprovados, 0 falhas, `3.394 s`; `npm run typecheck` (`tsc --noEmit`) — código de saída `0`, 0 erros. Detalhes em [`docs/evidencias/auditoria_tecnica_ceda.md`](docs/evidencias/auditoria_tecnica_ceda.md):

| Arquivo de teste | Quantidade de testes | O que cobre |
| :--- | :---: | :--- |
| `__tests__/appFlow.test.tsx` | **12** | Renderização e interação real das 6 telas, validações com alertas, separação revisão vs. conclusão (RF-06), retorno ao resumo (corpo e cabeçalho), edição via cada controle “Alterar” com preservação de respostas e exigência de nova confirmação, imagem simulada (selecionar/remover/pular), localização fictícia sem GPS, reinício limpo, papéis/rótulos acessíveis, ícones das etapas 2 e 3 (ocultos da árvore acessível) e dimensões mínimas declaradas `>= 48` sem `hitSlop` de todos os controles acionáveis. |
| `__tests__/accessibility.test.ts` | **12** | Constante `minTouchTarget >= 48`, cálculo matemático de contraste WCAG 2.1 AA para 9 combinações de cores reais do tema e presença das mensagens obrigatórias de simulação e localização fictícia. |
| `__tests__/validation.test.ts` | **9** | Regras reais da função `validateFlowStep` exportada de `src/context/DemoFlowContext.tsx` para todas as 6 etapas. |
| `__tests__/flowState.test.ts` | **8** | Redutor real `flowReducer` e `initialFlowState`: seleção, alternância de imagem, conclusão explícita, reabertura do resumo, invalidação automática de `completed` após qualquer edição e reinício. |
| **Total** | **41** | **4 suítes aprovadas, 0 falhas (`tsc --noEmit`: 0 erros).** |

### O que os testes automatizados **não** cobrem
- Comportamento real de **VoiceOver** (iOS) ou **TalkBack** (Android) em dispositivo físico.
- Renderização visual com **Dynamic Type / fonte ampliada** do sistema operacional.
- Sobreposições, cortes e ergonomia de toque em **múltiplos tamanhos físicos de tela** (320 pt, padrão, Pro Max/tablet).
- Avaliação com pessoas surdas ou participantes (esta etapa permanece exclusivamente como verificação técnica).

---

## 5. Acessibilidade e Verificação Manual

### Razões de contraste verificadas sobre `src/constants/theme.ts` (WCAG 2.1 AA >= 4.5:1)

| Uso | Combinação | Contraste calculado |
| :--- | :--- | :---: |
| Texto primário sobre fundo | `#142640` sobre `#F5F8FC` | **14.28:1** |
| Texto secundário sobre fundo | `#4B5B73` sobre `#F5F8FC` | **6.48:1** |
| Aviso acadêmico (âmbar) | `#7A4B04` sobre `#FFF6E5` | **6.90:1** |
| Selo `DEMO` | `#7A4B04` sobre `#FEF3D6` | **6.70:1** |
| Confirmação de conclusão (verde) | `#146333` sobre `#E6F7EC` | **6.60:1** |
| Erro de validação (vermelho) | `#991B1B` sobre `#FEE2E2` | **6.80:1** |
| Botão primário | `#FFFFFF` sobre `#1768D2` | **5.32:1** |
| Botões “Alterar” | `#1768D2` sobre `#EBF3FC` | **4.75:1** |
| Badge “Selecionado” | `#035A8C` sobre `#E0F2FE` | **6.43:1** |

O roteiro manual completo para **iOS (VoiceOver e Dynamic Type)** e **Android (TalkBack, ampliação de fonte e telas `360 × 800 dp` / `393 × 852 dp`)** está em [`docs/VERIFICACAO_ACESSIBILIDADE.md`](docs/VERIFICACAO_ACESSIBILIDADE.md), com todos os itens em aparelho/emulador marcados como **Não executado**. O consolidado técnico da auditoria (iconografia, tabela RNF-06, testes, comparação com a versão antiga e arquitetura Mermaid) está em [`docs/evidencias/auditoria_tecnica_ceda.md`](docs/evidencias/auditoria_tecnica_ceda.md).

---

## 6. Estrutura Principal

```text
CEDA APP/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx        # Etapa 1 — Início e orientação
│   ├── step2.tsx        # Etapa 2 — Seleção do atendimento
│   ├── step3.tsx        # Etapa 3 — Detalhes ilustrativos
│   ├── step4.tsx        # Etapa 4 — Imagem de apoio (simulada)
│   ├── step5.tsx        # Etapa 5 — Localização de exemplo (sem GPS)
│   └── step6.tsx        # Etapa 6 — Revisão e conclusão (RF-06)
├── src/
│   ├── components/      # Cabeçalho, barra de progresso, cartões, botões, resumo e mapa estático
│   ├── constants/       # theme.ts e mockData.ts
│   ├── context/         # DemoFlowContext.tsx (initialFlowState, flowReducer, validateFlowStep)
│   └── types/           # flow.ts
├── __tests__/
│   ├── accessibility.test.ts
│   ├── appFlow.test.tsx
│   ├── flowState.test.ts
│   └── validation.test.ts
├── docs/
│   ├── VERIFICACAO_ACESSIBILIDADE.md
│   └── evidencias/
│       └── auditoria_tecnica_ceda.md
├── jest.config.js
├── jest.setup.ts
└── README.md
```
