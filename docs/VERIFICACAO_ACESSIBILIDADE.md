# Roteiro de Verificação Manual de Acessibilidade — CEDA

Este roteiro apoia a verificação técnica manual do aplicativo demonstrativo **CEDA** (versão declarada `1.0.0`) em dispositivos físicos e/ou emuladores (**iOS / iPhone** com **VoiceOver** e **Android** com **TalkBack**), incluindo ampliação de fonte e múltiplas dimensões de tela.

> **Importante:** Este roteiro trata exclusivamente de verificação técnica de interface e acessibilidade. Ele **não** representa validação com pessoas surdas, entrevistas ou testes com participantes.
>
> **Critério de registro:**
> - **Aprovado:** verificado em aparelho/emulador real e funcionando conforme esperado.
> - **Reprovado:** verificado em aparelho/emulador real e apresentou problema (registrar descrição e tela).
> - **Não executado:** ainda não testado em aparelho/emulador real. **Não marcar como aprovado sem executar.**

---

## 1. Registro do Ambiente Testado

Preencher antes de iniciar cada rodada de verificação:

### iOS (VoiceOver)
| Campo | Registro |
| :--- | :--- |
| **Versão do aplicativo** | `1.0.0` (confirmada em `package.json` e `app.json`) |
| **Modelo do aparelho / simulador** | *(ex.: iPhone 13 / iPhone 15)* — Não disponível neste ambiente (sem Xcode `simctl` ou dispositivo físico) |
| **Versão do iOS** | *(ex.: iOS 18.x)* — Não executado |
| **Versão do Expo Go** | *(ex.: SDK 58 / versão do app)* — Não executado |
| **Resolução / categoria de tela** | *(ex.: 393 × 852 pt)* — Não executado |
| **Data da verificação** | *(AAAA-MM-DD)* — Não executado |
| **Responsável** | *(nome)* — Não executado |

### Android (TalkBack)
| Campo | Registro |
| :--- | :--- |
| **Versão do aplicativo** | `1.0.0` (confirmada em `package.json` e `app.json`) |
| **Modelo do aparelho / emulador** | *(ex.: Pixel / Android Emulator)* — Não disponível neste ambiente (`adb` e `emulator` ausentes) |
| **Versão do Android** | *(ex.: Android 14 / 15)* — Não executado |
| **Versão do Expo Go** | *(ex.: SDK 58 / versão do app)* — Não executado |
| **Resolução / densidade de tela** | *(ex.: 360 × 800 dp / 393 × 852 dp)* — Não executado |
| **Data da verificação** | *(AAAA-MM-DD)* — Não executado |
| **Responsável** | *(nome)* — Não executado |

---

## 2. Passos de Verificação no iPhone (iOS)

### A. VoiceOver (Ordem de foco e anúncios)
1. No iPhone, abra **Ajustes → Acessibilidade → VoiceOver** e ative o recurso (ou configure o atalho lateral com triplo clique).
2. Abra o aplicativo CEDA no Expo Go.
3. Deslize para a direita elemento por elemento em **todas as seis etapas** e na **confirmação final** após tocar em “Concluir demonstração”.
4. Verifique em cada tela se:
   - a barra de progresso anuncia `Etapa X de 6`;
   - o título principal é anunciado como cabeçalho (`header`);
   - o selo `DEMO` e o aviso `SIMULAÇÃO ACADÊMICA · NENHUM ENVIO REAL` são anunciados de forma clara;
   - botões e opções de rádio anunciam rótulo, papel e estado (`selecionado` / `desativado`);
   - **iconografia decorativa (etapas 2 e 3):** ícones `medkit-outline`, `lock-closed-outline`, `face-frown`, `person-falling`, `triangle-exclamation`, `ellipsis` e `checkmark-circle` **não** são anunciados separadamente nem geram leitura duplicada do rótulo;
   - na etapa 2, “Outros serviços” é anunciado como desativado;
   - na etapa 3, tentar avançar sem seleção faz o alerta de erro ser anunciado;
   - na etapa 4, alternar a imagem simulada anuncia a mudança de estado;
   - na etapa 6, **cada controle “Alterar”** pode ser focado individualmente (sem ser agrupado/engolido pelo cartão de resumo);
   - tocar em “Concluir demonstração” anuncia o alerta `Demonstração concluída. Nenhum chamado ou informação foi enviado.`.

### B. Texto Ampliado (Dynamic Type)
1. Abra **Ajustes → Acessibilidade → Tela e Tamanho do Texto → Texto Maior**.
2. Ative **Tamanhos Maiores de Acessibilidade** e escolha um nível ampliado (ex.: penúltimo ou máximo).
3. Percorra o fluxo completo da tela 1 até a confirmação final e retorne ao resumo.
4. Verifique se:
   - nenhum texto é cortado ou fica ilegível;
   - os cartões, a ilustração da tela 1 e as opções de situação (com ícone `FontAwesome6` acima do rótulo nas 4 opções) e gravidade crescem ou quebram linha sem sobreposição com o ícone `checkmark-circle` de seleção;
   - a rolagem vertical permite acessar todo o conteúdo;
   - os botões inferiores e o aviso de simulação permanecem acessíveis e sem sobrepor conteúdo.

---

## 3. Passos de Verificação no Android

### A. Execução no Android / Emulador
1. Conecte um dispositivo Android físico com **Expo Go (SDK 58)** ou inicie um emulador Android (AVD) configurado com Android Studio (`adb` e `emulator` no `PATH`).
2. Inicie o projeto com `npm start -- -c` (ou `npm run android`) e abra o aplicativo CEDA.
3. Percorra todas as 6 etapas, validando ausência de erros de renderização, carregamento correto das fontes **Ionicons** e **FontAwesome6** (`solid`, etapas 1–6), navegação pelo botão voltar do sistema e pelo botão “Voltar” do cabeçalho, além do respeito às áreas seguras (barra de status e barra de navegação por gestos/botões).

### B. TalkBack (Ordem de foco, gestos e anúncios)
1. No Android, abra **Configurações → Acessibilidade → TalkBack** e ative o serviço.
2. Abra o CEDA no Expo Go.
3. Use o gesto de **deslizar para a direita** para percorrer elemento por elemento em todas as seis etapas e no estado de conclusão da etapa 6.
4. Confirme se:
   - o foco segue ordem visual lógica (cabeçalho → barra de progresso → botão voltar → título → conteúdo/opções → aviso → botão principal → banner inferior);
   - `accessibilityRole="progressbar"` anuncia o progresso (`Etapa X de 6`);
   - títulos com `accessibilityRole="header"` são reconhecidos na navegação por cabeçalhos do TalkBack;
   - opções de serviço (etapa 2), situação e gravidade (etapa 3) são anunciadas como botão de rádio com estado selecionado / não selecionado / desativado;
   - ícones decorativos com `importantForAccessibility="no"` ou agrupados em `no-hide-descendants` / `accessible={true}` **não** recebem foco separado nem duplicam texto;
   - alertas de validação (etapas 2 e 3) e mudança de imagem (etapa 4) com `accessibilityLiveRegion="polite"` são anunciados automaticamente;
   - na etapa 6, cada botão **“Alterar”** recebe foco individual e aciona com **toque duplo**;
   - o alerta verde de conclusão é anunciado apenas após acionar “Concluir demonstração”.

### C. Ampliação de Fonte e Tamanho de Exibição (Android)
1. Abra **Configurações → Tela → Tamanho da fonte e da tela** (ou **Acessibilidade → Tamanho da fonte**).
2. Aumente o tamanho da fonte (ex.: `130%` ou máximo disponível) e, em uma segunda passagem, aumente também o tamanho de exibição.
3. Percorra as etapas 1–6 e verifique:
   - grade 2×2 da etapa 3 (*Mal-estar*, *Queda*, *Acidente*, *Outro*): sem corte de texto nem colisão entre rótulo e `checkmark-circle` no canto superior direito;
   - linha 1×3 da gravidade (*Baixa*, *Moderada*, *Alta*): quebra de linha limpa sem sobreposição;
   - cartões “Alterar” da etapa 6 mantêm área tocável confortável e separação visual;
   - banner `SIMULAÇÃO ACADÊMICA · NENHUM ENVIO REAL` e botões de rodapé permanecem legíveis e acionáveis.

### D. Dimensões Variadas de Tela (incl. `360 × 800 dp` e `393 × 852 dp`)
1. Teste em pelo menos duas janelas/perfis de tela:
   - **`360 × 800 dp`** (compacto Android comum): verifique largura das duas colunas na etapa 3, linha 1×3 de gravidade (com `minWidth: 96` por botão), botões “Alterar” na etapa 6 e rolagem vertical completa;
   - **`393 × 852 dp`** (padrão moderno): verifique proporções, áreas seguras (entalhe/furo de câmera e barra de gestos), alinhamento de cartões e conforto de alcance.
2. Quando disponível, teste também uma tela maior (ex.: Pro Max / tablet Android) e uma menor (ex.: `320–375 pt`).

---

## 4. Controles “Alterar” e Estado de Conclusão (RF-06)

1. Percorra o fluxo até a etapa 6 (“Revise e conclua”).
2. Confirme que **a mensagem verde de conclusão NÃO aparece** antes de tocar em “Concluir demonstração”.
3. Toque em cada um dos cinco controles **“Alterar”** (Serviço, Situação, Gravidade, Imagem, Local):
   - verifique se o toque é confortável e se os botões têm separação visual clara dos valores e entre si;
   - altere uma resposta e retorne à revisão, confirmando que as demais respostas foram preservadas.
4. Toque em **“Concluir demonstração”** e confirme que o cartão verde aparece.
5. Teste **“Voltar ao resumo”** (tanto pelo botão abaixo do cartão quanto pelo cabeçalho).
6. Conclua novamente, toque em um botão **“Alterar”**, edite uma resposta e volte à etapa 6 — confirme que **é exigida nova confirmação explícita**.
7. Toque em **“Voltar ao início”** e confirme que o fluxo reinicia limpo.

---

## 5. Tabela de Resultados

> Estado atual nesta auditoria: **todos os itens manuais em aparelho/emulador permanecem como Não executado**. Motivo: ambiente de execução macOS 15.7.9 (`arm64`) sem dispositivo físico conectado, sem Xcode completo (`xcrun: error: unable to find utility "simctl"`) e sem ferramentas Android (`adb` e `emulator` não encontrados). Nenhum item foi marcado como aprovado por inspeção de código.

| ID | Plataforma | Item de verificação | Telas | Status | Motivo / Problemas observados |
| :--- | :--- | :--- | :--- | :--- | :--- |
| V-01 | iOS | VoiceOver: ordem de foco e leitura coerente | Etapas 1–6 e Confirmação | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-02 | iOS | VoiceOver: progresso `Etapa X de 6`, selo `DEMO` e avisos anunciados | Etapas 1–6 | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-03 | iOS | VoiceOver: opções de rádio, estado `selecionado` e `desativado` anunciados | Etapas 2 e 3 | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-04 | iOS | VoiceOver: alerta de validação anunciado ao avançar sem seleção | Etapas 2 e 3 | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-05 | iOS | VoiceOver: anúncio ao selecionar/remover imagem simulada | Etapa 4 | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-06 | iOS | VoiceOver: foco individual nos 5 botões “Alterar” | Etapa 6 | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-07 | iOS | VoiceOver: anúncio da confirmação após “Concluir demonstração” | Etapa 6 | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-08 | iOS | VoiceOver: ícones decorativos (`medkit-outline`, situações, `checkmark-circle`) sem anúncio duplicado | Etapas 2 e 3 | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-09 | iOS | Dynamic Type ampliado: sem cortes, sobreposições ou ações inacessíveis | Etapas 1–6 e Confirmação | Não executado | Sem iPhone ou simulador Xcode (`simctl` indisponível) |
| V-10 | iOS / Android | RF-06: revisão inicial sem mensagem de conclusão | Etapa 6 | Não executado | Pendente de execução em aparelho/emulador real |
| V-11 | iOS / Android | RF-06: conclusão exibida apenas após tocar “Concluir demonstração” | Etapa 6 | Não executado | Pendente de execução em aparelho/emulador real |
| V-12 | iOS / Android | RF-06: “Voltar ao resumo” e edição após concluir exigem nova confirmação | Etapa 6 | Não executado | Pendente de execução em aparelho/emulador real |
| V-13 | iOS / Android | RF-06: “Voltar ao início” limpa escolhas e retorna à tela 1 | Etapa 6 → 1 | Não executado | Pendente de execução em aparelho/emulador real |
| V-14 | iOS / Android | Toque e separação visual dos controles acionáveis (incl. 5 “Alterar”, >= 48 × 48 dp) | Etapas 1–6 | Não executado | Pendente de execução em aparelho/emulador real |
| V-15 | Android | Execução nativa Android / Expo Go (renderização, Ionicons e FontAwesome6, voltar do sistema, áreas seguras) | Etapas 1–6 | Não executado | Sem dispositivo Android, `adb` ou `emulator` instalados |
| V-16 | Android | TalkBack: ordem de foco, leitura coerente, progresso e cabeçalhos | Etapas 1–6 e Confirmação | Não executado | Sem dispositivo Android, `adb` ou `emulator` instalados |
| V-17 | Android | TalkBack: opções de rádio, estado selecionado/desativado e ausência de anúncio duplicado nos ícones | Etapas 2 e 3 | Não executado | Sem dispositivo Android, `adb` ou `emulator` instalados |
| V-18 | Android | TalkBack: `accessibilityLiveRegion` nos alertas de validação, imagem e conclusão | Etapas 2, 3, 4 e 6 | Não executado | Sem dispositivo Android, `adb` ou `emulator` instalados |
| V-19 | Android | TalkBack: foco individual e ativação por toque duplo nos 5 botões “Alterar” | Etapa 6 | Não executado | Sem dispositivo Android, `adb` ou `emulator` instalados |
| V-20 | Android | Fonte e tamanho de exibição ampliados no Android: sem cortes ou sobreposições (incl. grade 2×2 e `checkmark-circle`) | Etapas 1–6 e Confirmação | Não executado | Sem dispositivo Android, `adb` ou `emulator` instalados |
| V-21 | Android | Adaptação à tela `360 × 800 dp` com áreas seguras e rolagem completa | Etapas 1–6 | Não executado | Sem dispositivo Android, `adb` ou `emulator` instalados |
| V-22 | iOS / Android | Adaptação à tela `393 × 852 dp` com áreas seguras e rolagem completa | Etapas 1–6 | Não executado | Sem dispositivo físico ou simulador/emulador disponível |
| V-23 | iOS / Android | Adaptação a tela menor (320–375 pt) e tela maior (Pro Max / tablet) | Etapas 1–6 | Não executado | Sem dispositivo físico ou simulador/emulador disponível |

---

## 6. Registro de Evidências Sugeridas (Capturas de Tela)

Capturar no dispositivo/emulador real após executar o roteiro:
1. Etapa 2 exibindo o cartão **“Atendimento de saúde — SAMU · demonstração”** com o ícone `medkit-outline` (em iOS e/ou Android).
2. Etapa 3 exibindo as **4 situações** (*Mal-estar*, *Queda*, *Acidente*, *Outro*) e a **gravidade percebida** (*Baixa*, *Moderada*, *Alta*), antes e depois de selecionar (mostrando o `checkmark-circle` além da cor).
3. Tela 6 em estado de **revisão antes da confirmação** (mostrando resumo e botão “Concluir demonstração”, sem cartão verde).
4. Tela 6 em estado de **confirmação após tocar “Concluir demonstração”** (mostrando cartão verde de não envio e botão “Voltar ao resumo”).
5. **Retorno ao resumo** (após tocar em “Voltar ao resumo” ou após editar uma resposta e voltar).
6. Foco aproximado nos **controles “Alterar”** (com contorno de foco do VoiceOver e/ou TalkBack) evidenciando área de toque e separação visual.
7. Fluxo com **fonte ampliada** (Dynamic Type no iOS e fonte ampliada no Android), especialmente etapas 1, 3 e 6.
8. Execução nas resoluções **`360 × 800 dp`** e **`393 × 852 dp`**, evidenciando alinhamento da grade 2×2 e da linha 1×3.
