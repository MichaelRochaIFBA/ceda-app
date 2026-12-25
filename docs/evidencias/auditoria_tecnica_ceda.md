# Auditoria Técnica — Iconografia, Alvos de Toque e Verificações do App CEDA

**Data da auditoria:** 2026-12-25  
**Projeto:** `ceda-app` (CEDA — Chamadas Emergenciais para Deficientes Auditivos)  
**Versão declarada:** `1.0.0` (confirmada em `package.json` e `app.json`)  
**Controle de versão (Git):** esta pasta **não** possui metadados Git (`.git` ausente). Portanto, não há commit, branch, tag ou URL de repositório remoto verificáveis neste diretório.  
**Biblioteca de ícones:** `@expo/vector-icons` (`^15.1.1`) — família `Ionicons` na interface geral/seleção e família `FontAwesome6` (`solid`) nas 4 opções de situação da etapa 3 (nenhuma outra biblioteca instalada).  
**Escopo:** front-end demonstrativo em React Native / Expo SDK 58 / TypeScript, sem envio real de chamados, sem integração com SAMU, sem back-end, sem GPS, sem câmera/galeria e sem armazenamento persistente.

---

## 1. Ambiente de Verificação

| Item | Valor observado |
| :--- | :--- |
| **Sistema operacional** | macOS `15.7.9` (build `24G830`), arquitetura `arm64` |
| **Node.js / npm** | `v22.23.5` / `10.9.9` |
| **Ferramentas iOS** | `xcode-select -p` → `/Library/Developer/CommandLineTools` (`xcrun simctl` indisponível) |
| **Ferramentas Android** | `adb` e `emulator` não encontrados no `PATH` |
| **Dispositivos físicos** | Nenhum conectado neste ambiente |
| **Observação sobre OneDrive** | Dentro de `node_modules/` na pasta sincronizada do OneDrive, arquivos como `node_modules/typescript/lib/lib.dom.d.ts` e `node_modules/@types/jest/index.d.ts` apresentavam atributo `compressed,dataless` (Files On-Demand), causando `ETIMEDOUT` e erros `TS6053` na execução direta na pasta original. |

---

## 2. Iconografia Avaliada e Decisões (`Ionicons` e `FontAwesome6`)

Todos os nomes de glifos foram conferidos diretamente nos mapas locais `node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/Ionicons.json` e `FontAwesome6Free.json` (com validação de estilo em `FontAwesome6Free_meta.json`: `face-frown` existe em `regular` e `solid`; `person-falling`, `triangle-exclamation` e `ellipsis` existem em `solid` no pacote Free — por isso o componente passa explicitamente `solid`).

### 2.1 Mudanças aplicadas e avaliações solicitadas

| Tela / Etapa | Texto atual | Família | Ícone aplicado / decisão | Acessibilidade (leitor de tela) | Justificativa |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Etapa 2** (`app/step2.tsx`) | `Atendimento de saúde` / `SAMU · demonstração` | `Ionicons` | **`medkit-outline`** (substitui `add`) | Oculto (`accessibilityElementsHidden={true}` e `importantForAccessibility="no"` no ícone; contêiner com `no-hide-descendants`). | O sinal genérico `+` sugeria “adicionar item”. `medkit-outline` comunica atendimento de saúde de forma neutra, sem usar brasão/marca oficial do SAMU, e segue o traço `-outline` do restante da interface. |
| **Etapa 3 — Situação** (`src/constants/mockData.ts`) | `Mal-estar` | `FontAwesome6` (`solid`) | **`face-frown`** | Oculto (`accessibilityElementsHidden={true}` e `importantForAccessibility="no"`). | Expressa desconforto geral sem estreitar para sintoma específico nem sugerir diagnóstico médico. Unificado em `FontAwesome6` (`solid`) para consistência na grade 2×2. |
| **Etapa 3 — Situação** (`src/constants/mockData.ts`) | `Queda` | `FontAwesome6` (`solid`) | **`person-falling`** | Oculto (`accessibilityElementsHidden={true}` e `importantForAccessibility="no"`). | O conjunto `Ionicons` não continha pictograma inequívoco de queda; `FontAwesome6Free` (já incluído em `@expo/vector-icons`) fornece `person-falling`, mantendo clareza visual imediata. |
| **Etapa 3 — Situação** (`src/constants/mockData.ts`) | `Acidente` | `FontAwesome6` (`solid`) | **`triangle-exclamation`** | Oculto (`accessibilityElementsHidden={true}` e `importantForAccessibility="no"`). | Sinaliza ocorrência que requer atenção sem restringir o conceito a colisão de trânsito. Distingue-se do aviso acadêmico, que usa `information` em círculo âmbar. |
| **Etapa 3 — Situação** (`src/constants/mockData.ts`) | `Outro` | `FontAwesome6` (`solid`) | **`ellipsis`** | Oculto (`accessibilityElementsHidden={true}` e `importantForAccessibility="no"`). | Convenção visual consolidada para “outras opções”, sem conotar dúvida nem configurações. |
| **Etapa 3 — Gravidade percebida** (`src/constants/mockData.ts`) | `Baixa`, `Moderada`, `Alta` | — | **Sem ícone fixo** (mantém `checkmark-circle` de `Ionicons` apenas ao selecionar) | `checkmark-circle` oculto (`accessibilityElementsHidden={true}` e `importantForAccessibility="no"`). | Metáforas de escala podem remeter a sinal de rede, bateria, métricas ou alerta clínico/triagem. Como a própria tela reforça *“não é triagem”*, manter apenas rótulo + seleção não cromática evita sugerir avaliação médica. |

### 2.2 Ícones existentes preservados

| Componente / Tela | Ícone | Função | Ocultação para leitores de tela |
| :--- | :--- | :--- | :--- |
| `CedaHeader.tsx` (Etapas 1–6) | `chatbubble-outline` | Marca visual do cabeçalho CEDA | Contêiner `View` com `accessibilityElementsHidden={true}` e `importantForAccessibility="no"` |
| `CedaHeader.tsx` (Etapas 2–6) | `chevron-back` | Seta decorativa do botão “Voltar” | Direto no `Ionicons` (`accessibilityElementsHidden={true}`, `importantForAccessibility="no"`) |
| `AcademicDisclaimerCard.tsx` (Etapas 1, 3, 4, 6) | `information` | Indicador de aviso acadêmico | Contêiner `View` com `accessibilityElementsHidden={true}` e `importantForAccessibility="no"` |
| `Screen1Intro.tsx` (`app/index.tsx`) | `person` | Avatar de cenário fictício | Dentro de `View` com `accessible={true}` e `accessibilityRole="image"` (agrupado como imagem única) |
| `SelectableCard.tsx` (Etapa 2) | `lock-closed-outline` | Indica opção “Outros serviços” desativada | Direto no `Ionicons` + contêiner com `no-hide-descendants` |
| `SelectableOptionGroup.tsx` (Etapa 3) | `checkmark-circle` | Indicador de seleção além da cor | Direto no `Ionicons` (`accessibilityElementsHidden={true}`, `importantForAccessibility="no"`) |
| `Screen4Image.tsx` (`app/step4.tsx`) | `camera-outline` / `checkmark-circle` | Ilustração de estado simulado da imagem | Dentro de `View` com `accessible={true}` e `accessibilityRole="image"` (agrupado como imagem única) |
| `StaticMapIllustration.tsx` (Etapa 5) | `location` | Marcador do mapa estático ilustrativo | Dentro de `View` com `accessible={true}` e `accessibilityRole="image"` (agrupado como imagem única) |
| `Screen5Location.tsx` (`app/step5.tsx`) | `location` | Ícone do cartão de endereço fictício | Contêiner `View` com `accessibilityElementsHidden={true}` e `importantForAccessibility="no"` |
| `SummaryCard.tsx` (Etapa 6) | `pencil-outline` | Ícone decorativo dos 5 botões “Alterar” | Direto no `Ionicons` (`accessibilityElementsHidden={true}`, `importantForAccessibility="no"`) |
| `Screen6Review.tsx` (`app/step6.tsx`) | `checkmark` | Confirmação visual de conclusão local | Contêiner `View` com `accessibilityElementsHidden={true}` e `importantForAccessibility="no"` |

**Observações visuais e de acessibilidade aplicadas:**
- **Seleção além da cor preservada:** na grade 2×2 da etapa 3, o item selecionado exibe borda mais espessa (`2` vs. `1.5`), fundo `#F0F6FF`, fonte em negrito (`700` vs. `600`), ícone `checkmark-circle` no canto superior direito, `accessibilityState={{ selected: true }}` e sufixo `, selecionado` no `accessibilityLabel`.
- **Contraste dos novos ícones (calculado sobre o tema):** `#4B5B73` sobre `#FFFFFF` (não selecionado) = **`6.90:1`**; `#1768D2` sobre `#F0F6FF` (selecionado) = **`4.90:1`** (ambos ≥ `4.5:1`, WCAG 2.1 AA).
- **Rótulos sempre visíveis:** nenhuma opção depende exclusivamente do pictograma ou da cor.
- **Pequena melhoria colateral em `SelectableCard.tsx`:** o valor padrão enganoso `iconName = 'add'` foi removido; se `iconName` não for passado, o `iconBox` não é renderizado e o recuo do badge “Selecionado” é ajustado para `0`.

---

## 3. Verificação de Alvos de Toque (RNF-06)

Critério do projeto: mínimo de **`48 × 48` unidades lógicas** (`spacing.minTouchTarget = 48` em `src/constants/theme.ts`), sem depender de `hitSlop`.  
Nenhuma falha de dimensão mínima declarada foi observada no código existente; portanto, nenhum botão já conforme teve seu tamanho alterado artificialmente. Na grade 2×2 de situação (etapa 3), `minHeight` passou de `48` para `76` exclusivamente para acomodar o layout vertical de ícone + rótulo com folga visual.

| Controle | Tela | Componente | Tamanho declarado no estilo | `hitSlop` | Método de verificação | Resultado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Começar demonstração` | Etapa 1 (`app/index.tsx`) | `PrimaryButton` (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 52` | Indefinido | Inspeção + teste RNTL (`StyleSheet.flatten`) | **Aprovado (declarado)** |
| `Voltar` | Etapa 2 (`app/step2.tsx`) | `CedaHeader` (`Pressable`) | `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Atendimento de saúde — SAMU · demonstração` | Etapa 2 (`app/step2.tsx`) | `SelectableCard` (`TouchableOpacity`) | `width: '100%'`, `minHeight: 64` | Indefinido | Inspeção + teste RNTL (`allowFullWidth`) | **Aprovado (declarado)**\* |
| `Outros serviços` *(desativado)* | Etapa 2 (`app/step2.tsx`) | `SelectableCard` (`TouchableOpacity`) | `width: '100%'`, `minHeight: 64` | Indefinido | Inspeção + teste RNTL (`allowFullWidth`) | **Desativado (≥ 64 alt.)**\* |
| `Continuar` (→ etapa 3) | Etapa 2 (`app/step2.tsx`) | `PrimaryButton` (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 52` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Voltar` | Etapa 3 (`app/step3.tsx`) | `CedaHeader` (`Pressable`) | `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Mal-estar`, `Queda`, `Acidente`, `Outro` | Etapa 3 (`app/step3.tsx`) | `SelectableOptionGroup` (`Pressable`, grid) | `flexBasis: '47%'`, `flexGrow: 1`, `minWidth: 48`, `minHeight: 76` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Baixa`, `Moderada`, `Alta` | Etapa 3 (`app/step3.tsx`) | `SelectableOptionGroup` (`Pressable`, row) | `flexGrow: 1`, `minWidth: 96`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Continuar` (→ etapa 4) | Etapa 3 (`app/step3.tsx`) | `PrimaryButton` (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 52` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Voltar` | Etapa 4 (`app/step4.tsx`) | `CedaHeader` (`Pressable`) | `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Selecionar imagem (simulado)` | Etapa 4 (`app/step4.tsx`) | `SecondaryButton` outline (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Remover imagem simulada` | Etapa 4 (`app/step4.tsx`) | `SecondaryButton` outline (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Pular esta etapa` | Etapa 4 (`app/step4.tsx`) | `SecondaryButton` text (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Continuar` (→ etapa 5) | Etapa 4 (`app/step4.tsx`) | `PrimaryButton` (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 52` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Voltar` | Etapa 5 (`app/step5.tsx`) | `CedaHeader` (`Pressable`) | `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Usar localização de exemplo` | Etapa 5 (`app/step5.tsx`) | `PrimaryButton` (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 52` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Voltar` (estado revisão) | Etapa 6 (`app/step6.tsx`) | `CedaHeader` (`Pressable`) | `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Alterar` × 5 (Serviço, Situação, Gravidade, Imagem, Local) | Etapa 6 (`app/step6.tsx`) | `SummaryCard` (`Pressable`) | `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL (existente) | **Aprovado (declarado)** |
| `Concluir demonstração` | Etapa 6 (`app/step6.tsx`) | `PrimaryButton` (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 52` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Voltar ao resumo` (cabeçalho, estado concluído) | Etapa 6 (`app/step6.tsx`) | `CedaHeader` (`Pressable`) | `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Voltar ao resumo` (corpo, estado concluído) | Etapa 6 (`app/step6.tsx`) | `SecondaryButton` outline (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 48` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |
| `Voltar ao início` (estado concluído) | Etapa 6 (`app/step6.tsx`) | `PrimaryButton` (`Pressable`) | `width: '100%'`, `minWidth: 48`, `minHeight: 52` | Indefinido | Inspeção + teste RNTL | **Aprovado (declarado)** |

\* *Observação:* `SelectableCard` declara `width: '100%'` e `minHeight: 64`, sem `minWidth` explícito. Em uma tela de `360 dp` com `paddingHorizontal: 16` de cada lado, a largura resultante é `328 dp` (cálculo geométrico estático, ainda não medido em tela real).  
*Nota metodológica:* os testes automatizados verificam **estilos declarados** via `StyleSheet.flatten`, não a geometria final medida pelo motor de layout nativo em iOS/Android.

---

## 4. Execução Real dos Testes Automatizados e Typecheck

**Data:** 2026-12-24  
**Ambiente:** macOS `15.7.9` (`arm64`), Node `v22.23.5`, npm `10.9.9`.

### 4.1 Linha de base executada diretamente na pasta do OneDrive (falha de infraestrutura)

| Comando | Status | Saída resumida |
| :--- | :--- | :--- |
| `npm test` | **Falha (exit 1)** | `4 failed, 4 total` — `ETIMEDOUT: connection timed out, read` em `node_modules/@babel/core/lib/config/resolve-targets.js` (latência/evicção do OneDrive Files On-Demand). |
| `npm run typecheck` | **Falha (exit 2)** | `Found 31 errors` — `TS6053: File '.../node_modules/typescript/lib/lib.dom.d.ts' not found` e `@types/*` ausentes na leitura local (confirmados como stubs `compressed,dataless`). |

### 4.2 Verificação final do código atualizado (execução direta na pasta do projeto)

Após a reinstalação limpa de `node_modules/` na pasta do projeto (`npm ci --offline --no-audit --no-fund`, `0` arquivos `dataless` restantes) e a atualização das 4 opções de situação da etapa 3 para `FontAwesome6` (`solid`), os comandos foram executados diretamente em `CEDA APP/` em **2026-12-25**:

| Comando (direto em `CEDA APP/`) | Status | Resultado |
| :--- | :--- | :--- |
| `npm test -- --verbose` | **Aprovado (exit 0)** | **`Test Suites: 4 passed, 4 total` · `Tests: 41 passed, 41 total` · `Time: 3.394 s`** |
| `npm run typecheck` (`tsc --noEmit`) | **Aprovado (exit 0)** | **0 erros de TypeScript** (com tipagem estrita `FontAwesome6IconName` derivada de `FontAwesome6Free.json`) |

> **Histórico da execução anterior:** na primeira rodada após criar os testes de iconografia (ainda em cópia offline `scratch/ceda_verify/`), `getByTestId` do RNTL v14 ignorou nós ocultos da árvore acessível por padrão (confirmando a ocultação real, corrigido com `{ includeHiddenElements: true }`) e `tsc` apontou 5 erros no helper `assertTouchTarget` (corrigido com `StyleProp<ViewStyle>`).

### 4.3 Cobertura e limitações por suíte

| Suíte | Testes | O que cobre | O que **não** cobre |
| :--- | :---: | :--- | :--- |
| `__tests__/appFlow.test.tsx` | **12** | Renderização e interação real das 6 telas (com mock mínimo de `expo-router`), bloqueios de validação com alerta, RF-06 (revisão vs. conclusão, retorno ao resumo, edição via os 5 “Alterar” exigindo nova confirmação), imagem simulada, localização fictícia, reinício limpo, ícones das etapas 2 (`Ionicons`: `medkit-outline`, sem `add`) e 3 (`FontAwesome6`: `face-frown`, `person-falling`, `triangle-exclamation`, `ellipsis`; ausência de ícone fixo em gravidade; `checkmark-circle` ao selecionar; ocultação na árvore acessível via `includeHiddenElements`), dimensões mínimas declaradas (`>= 48`) sem `hitSlop` de **todos** os controles acionáveis. | Anúncio real do **VoiceOver** e **TalkBack**; carregamento real das fontes Ionicons e FontAwesome6 no runtime nativo; geometria renderizada pelo Yoga; cortes/sobreposições com fonte ampliada ou em `360 × 800 dp` / `393 × 852 dp`. |
| `__tests__/accessibility.test.ts` | **12** | Constante `spacing.minTouchTarget >= 48`, cálculo matemático de contraste WCAG 2.1 AA para 9 pares de cores de `theme.ts` e presença das strings obrigatórias de simulação e localização fictícia. | Contraste efetivo com transparências, estados `pressed`/desativado ou calibração física da tela; contraste dos ícones novos (verificados separadamente via script Python acima, não neste arquivo). |
| `__tests__/validation.test.ts` | **9** | Regras puras da função `validateFlowStep` para as etapas 1–6. | Comportamento visual dos banners de erro na UI ou foco de leitor de tela. |
| `__tests__/flowState.test.ts` | **8** | Redutor puro `flowReducer` e `initialFlowState` (seleções, imagem simulada, conclusão explícita, reabertura da revisão, invalidação de `completed` ao editar e `RESET_FLOW`). | Persistência (inexistente por escopo) ou comportamento do ciclo de vida nativo do app. |

---

## 5. Verificações Manuais Executadas e Pendentes

O roteiro ampliado com instruções específicas para **iOS/VoiceOver** e **Android/TalkBack** está em [`docs/VERIFICACAO_ACESSIBILIDADE.md`](../VERIFICACAO_ACESSIBILIDADE.md).

| Verificação manual | Status | Motivo |
| :--- | :--- | :--- |
| VoiceOver em iOS | **Não executado** | Sem dispositivo iOS físico ou simulador Xcode (`xcrun simctl` indisponível). |
| TalkBack em Android ou emulador | **Não executado** | Sem dispositivo Android, `adb` ou `emulator` instalados. |
| Ampliação de fonte (Dynamic Type / Android) | **Não executado** | Depende de simulador/emulador ou dispositivo físico. |
| Dimensão `360 × 800 dp` | **Não executado** | Depende de emulador/dispositivo Android. |
| Dimensão `393 × 852 dp` | **Não executado** | Depende de simulador/emulador ou dispositivo físico. |
| Execução em Android (Expo Go / nativo) | **Não executado** | Sem dispositivo Android, `adb` ou `emulator` instalados. |

Nenhum item manual foi marcado como aprovado com base em inspeção de código ou testes JavaScript.

---

## 6. Comparação Textual: Versão Antiga (`TELA_01`–`TELA_05`) vs. Versão Atual

As capturas de referência da pasta irmã `VERSÃO ANTIGA APP` (também fornecidas em anexo) foram inspecionadas **visualmente**. A tabela abaixo distingue explicitamente o que é **observação visual** do que é **resultado testado**.

| Aspecto | Versão antiga (observação visual em `TELA_01.png`–`TELA_05.png`) | Versão atual (etapas 1–6) | Base da evidência |
| :--- | :--- | :--- | :--- |
| **Estrutura e navegação** | 5 telas com barra azul-marinho e ícone de menu hambúrguer (“Chamados Emergenciais”), sem indicador de progresso numérico. | 6 etapas lineares (`Início → Atendimento → Detalhes → Imagem → Localização → Revisão / Confirmação`) com barra de progresso `ETAPA X DE 6` e botão `Voltar`. | Observação visual das capturas + **resultado testado** (`appFlow.test.tsx`). |
| **Sinalização de protótipo/demo** | Na tela inicial (`TELA_01.png`), sem selo `DEMO` visível; avisos pequenos apenas no rodapé de `TELA_04.png` (*“Câmera e localização estão simuladas.”*) e `TELA_05.png` (*“Resultado simulado para visualização...”*). | Selo `DEMO` no cabeçalho e banner `SIMULAÇÃO ACADÊMICA · NENHUM ENVIO REAL` nas 6 etapas, além de cartões de aviso acadêmico nas etapas 1, 3, 4 e 6. | Observação visual das capturas + **resultado testado** (`accessibility.test.ts` e `appFlow.test.tsx`). |
| **Serviços (`TELA_02.png` vs. Etapa 2)** | Grade 2×2 com **4 órgãos** e brasões oficiais: *SAMU*, *Polícia Militar*, *Corpo de Bombeiros* e *Delegacia da Mulher*. | Apenas **`Atendimento de saúde — SAMU · demonstração`** selecionável (agora com `medkit-outline`); cartão *Outros serviços* explicitamente desativado (*“Fora do escopo desta versão”*). Escopo mantido restrito ao SAMU demonstrativo. | Observação visual das capturas + **resultado testado** (`appFlow.test.tsx`). |
| **Situações (`TELA_03.png` vs. Etapa 3)** | Grade 2×4 com 8 círculos azuis, pictogramas brancos e texto em caixa alta dentro do círculo: *COM SANGUE*, *COM DOR*, *SEM MOVIMENTOS*, *COM FRATURAS*, *COM QUEIMADURA*, *COM TONTURA*, *COM FEBRE* e *COM DOR NO PEITO*. | Grade 2×2 com apenas **4 opções** do escopo atual, todas em `FontAwesome6` (`solid`): *Mal-estar* (`face-frown`), *Queda* (`person-falling`), *Acidente* (`triangle-exclamation`) e *Outro* (`ellipsis`), com rótulos em caixa mista e indicação de seleção além da cor (`checkmark-circle`). | Observação visual das capturas + **resultado testado** (presença/ocultação dos ícones e seleção). |
| **Detalhes / Gravidade e formulário (`TELA_04.png` vs. Etapa 3)** | Formulário com rádio *Clínico*/*Acidente*, campos *Nome*, *Número*, *Descrição*, *Ponto de Referência* e ação *Capturar imagem do Acidente*. | Sem campos de texto livre ou dados pessoais; inclui **gravidade percebida** (*Baixa*, *Moderada*, *Alta*, sem ícones fixos) com aviso *“não é triagem”* e validação que impede avançar sem ambas as escolhas. | Observação visual das capturas + **resultado testado** (`validation.test.ts` e `appFlow.test.tsx`). |
| **Imagem e localização** | Botão rosa de câmera embutido em `TELA_04.png`; sem tela dedicada de mapa nas capturas antigas. | Etapas próprias: **Etapa 4** (alternância booleana em memória: selecionar/remover/pular, câmera inativa) e **Etapa 5** (ilustração estática local de mapa, endereço fictício de Eunápolis · BA, sem GPS). | Observação visual das capturas + **resultado testado** (`flowState.test.ts` e `appFlow.test.tsx`). |
| **Revisão e confirmação (`TELA_05.png` vs. Etapa 6)** | Cartão com seta verde de sucesso e título **“Chamado Enviado com Sucesso!”**, texto *“O chamado foi registrado...”* e botão *VOLTAR AO INÍCIO*, sem etapa de revisão prévia ou controles “Alterar”. | Separa **revisão inicial** (resumo com 5 botões *Alterar* ≥ `48 × 48` e sem mensagem verde) de **confirmação local** (exibida somente após *Concluir demonstração*, dizendo *“Nenhum chamado ou informação foi enviado.”*), com *Voltar ao resumo* e exigência de nova confirmação após edição (RF-06). | Observação visual das capturas + **resultado testado** (`flowState.test.ts` e `appFlow.test.tsx`). |

> **Distinção importante:** a legibilidade real, o conforto visual, a ergonomia de toque e a ausência de sobreposição nas novas telas **ainda não** foram verificados visualmente em dispositivo físico/emulador (ver seção 5). A comparação acima baseia-se nas capturas antigas e na leitura/testes automatizados do código atual.

---

## 7. Arquitetura Atual do Aplicativo

```mermaid
flowchart TD
    Root["app/_layout.tsx (SafeAreaProvider + DemoFlowProvider + Stack)"]
    Ctx["src/context/DemoFlowContext.tsx (initialFlowState, flowReducer, validateFlowStep)"]
    Data["src/constants/mockData.ts & src/types/flow.ts"]
    Theme["src/constants/theme.ts"]

    Root --> Ctx
    Root --> S1["app/index.tsx (Etapa 1: Início)"]
    Root --> S2["app/step2.tsx (Etapa 2: Atendimento)"]
    Root --> S3["app/step3.tsx (Etapa 3: Detalhes)"]
    Root --> S4["app/step4.tsx (Etapa 4: Imagem simulada)"]
    Root --> S5["app/step5.tsx (Etapa 5: Localização fictícia)"]
    Root --> S6["app/step6.tsx (Etapa 6: Revisão e Conclusão / RF-06)"]

    S1 --> S2 --> S3 --> S4 --> S5 --> S6
    S6 -- "Alterar (step 2–5) + reopenReview()" --> S2
    S6 -- "Voltar ao início + resetFlow()" --> S1

    S2 -.-> Ctx
    S3 -.-> Ctx
    S4 -.-> Ctx
    S5 -.-> Ctx
    S6 -.-> Ctx
    S3 -.-> Data
    S5 -.-> Data
    S6 -.-> Data

    subgraph Comp["src/components/"]
        SC["ScreenContainer + SimulationBottomBanner"]
        CH["CedaHeader + StepProgressBar"]
        BTN["PrimaryButton / SecondaryButton"]
        CRD["AcademicDisclaimerCard / SelectableCard / SelectableOptionGroup"]
        SUM["SummaryCard"]
        MAP["StaticMapIllustration"]
    end

    S1 & S2 & S3 & S4 & S5 & S6 --> SC & CH & BTN
    S1 & S3 & S4 & S6 --> CRD
    S2 --> CRD
    S5 --> MAP
    S6 --> SUM
    Comp -.-> Theme
```

Todos os dados trafegam exclusivamente em memória via `DemoFlowContext` (`useReducer`), sem camada de rede, API, GPS, câmera, galeria ou armazenamento persistente.
