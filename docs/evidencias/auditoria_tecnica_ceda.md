# Auditoria técnica do CEDA

## Versão e escopo

Avaliei o front-end demonstrativo 1.0.0, declarado em package.json e app.json. O código está organizado em rotas do Expo Router, componentes reutilizáveis, constantes e estado local. A demonstração usa dados fictícios e não envia chamados.

## Redesign e iconografia

| Interface original | Alteração | Fundamentação |
| --- | --- | --- |
| Brasões na seleção de serviços | Cartão de atendimento de saúde com ícone, texto e marca de seleção | O rótulo identifica o serviço e o estado selecionado. |
| Pictogramas de situações com rótulos pequenos | Grade com ícones e rótulos visíveis para Mal-estar, Queda, Acidente e Outro | A combinação facilita o reconhecimento das opções. |
| Formulário com campos e imagem na mesma tela | Etapas de detalhes, imagem simulada e localização fictícia | O progresso e a divisão das ações tornam o percurso identificável. |
| Mensagem de envio na confirmação | Revisão editável e conclusão explícita da demonstração | O estado final informa que nenhum chamado foi enviado. |

As telas originais e a arquitetura estão em [comparação](interface_original.png) e [arquitetura](../arquitetura_ceda.png).

| Componente ou opção | Ícone | Tratamento |
| --- | --- | --- |
| Atendimento de saúde | Ionicons medkit-outline | Texto visível e estado de seleção. |
| Mal-estar | FontAwesome6 face-frown | Rótulo visível e estado de seleção. |
| Queda | FontAwesome6 person-falling | Rótulo visível e estado de seleção. |
| Acidente | FontAwesome6 triangle-exclamation | Rótulo visível e estado de seleção. |
| Outro | FontAwesome6 ellipsis | Rótulo visível e estado de seleção. |
| Seleção | Ionicons checkmark-circle | Marca visual decorativa, com estado acessível no controle. |
| Edição | Ionicons pencil-outline | Rótulo Alterar e ícone decorativo. |

Os ícones decorativos são ocultados da árvore de acessibilidade nos componentes que os apresentam. As opções usam rótulos e estado acessível. A gravidade percebida é apresentada em texto, sem símbolos clínicos de triagem.

## Alvos de toque

O requisito RNF-06 considera os controles acionáveis das seis etapas. O código e o teste de interface verificam as dimensões mínimas declaradas de 48 × 48 unidades lógicas para navegação, seleção, imagem, localização, revisão e conclusão. O cartão de atendimento usa largura integral e altura mínima de 64. As opções de situação usam altura mínima de 76 e as de gravidade, largura mínima de 96 e altura mínima de 48. Os cinco controles Alterar declaram pelo menos 48 × 48. O teste considera as propriedades de estilo, sem depender de hitSlop. Conforto físico do toque não foi medido.

## Verificações e resultados

| Verificação | Procedimento | Resultado |
| --- | --- | --- |
| RF-06 | Revisão, conclusão explícita e edição posterior | Atendido nos caminhos automatizados. |
| RNF-03 | Rótulos e papéis no código, testes de interface e percursos com leitores | Atendido nos percursos registrados em [VoiceOver e TalkBack](registro_testes_multiplataforma_2026-12-25.md). |
| RNF-04 | Capturas de iPhone, Android, tablet e cenários 360 × 800 e 393 × 852 | Parcial. Os cenários foram registrados; a área útil nativa em dp não foi medida. |
| RNF-06 | Estilos e teste de todos os controles acionáveis | Atendido nas dimensões declaradas. |
| A-10, ampliação de fontes | Percursos com fonte “Maior” no iPhone e Android | Parcial. As ações foram concluídas e algumas opções ficaram parcialmente visíveis. |
| Contraste | Nove pares de cores reais do tema | Todos atingiram pelo menos 4,5:1. |

Em 25/12/2026, quatro suítes aprovaram 41 testes. Em 29/12/2026, repeti a execução com runInBand e obtive 41 aprovações em quatro suítes. O TypeScript terminou sem erros nas duas execuções. Os registros de 29/12 estão em [testes](testes_automatizados_2026-12-29.txt) e [typecheck](typecheck_2026-12-29.txt).

## O que os testes verificam

| Arquivo | Casos | Alcance |
| --- | ---: | --- |
| appFlow.test.tsx | 12 | Renderização e interação nas seis telas, edição, confirmação, reinício, ícones, rótulos e dimensões declaradas. |
| accessibility.test.ts | 12 | Contrastes de nove pares, constante mínima de toque e mensagens de simulação. |
| validation.test.ts | 9 | Regras de avanço, campos obrigatórios e imagem opcional. |
| flowState.test.ts | 8 | Estado inicial, escolhas, confirmação, reabertura e limpeza. |

O comando npm run typecheck executa tsc --noEmit e verifica tipos sem gerar arquivos. Jest e React Native Testing Library executam a lógica e a renderização JavaScript com simulações de interfaces nativas. Os leitores de tela e os aparelhos foram examinados nos percursos manuais. A avaliação foi individual e não mediu compreensão com pessoas surdas ou operação de um serviço de emergência.

Os resultados manuais e as capturas estão no [registro de fontes e dimensões](validacao_fontes_e_telas_2026-12-29.md).
