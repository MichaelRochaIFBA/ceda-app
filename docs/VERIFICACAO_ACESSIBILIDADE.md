# Verificação de acessibilidade — CEDA

Avaliei a versão 1.0.0 por inspeção do código, testes automatizados e percursos manuais. Em 25/12/2026, percorri a demonstração com VoiceOver no iPhone 15 Pro e TalkBack no Galaxy A07. As fichas com anúncios e ordem de foco estão no [registro multiplataforma](evidencias/registro_testes_multiplataforma_2026-12-25.md).

## Resultados

| Critério | Evidência | Resultado |
| --- | --- | --- |
| Informação visual | Texto, progresso e avisos nas seis etapas | Estados principais identificados nas capturas e na inspeção. |
| Seleção além da cor | Texto, borda e marca de seleção nos componentes | Verificado no código e nas telas examinadas. |
| Contraste | Nove pares do tema em accessibility.test.ts | Todos atingiram pelo menos 4,5:1 nas combinações testadas. |
| Rótulos e papéis | Componentes acessíveis e fichas VoiceOver/TalkBack | Os controles percorridos foram identificados e acionados nos dois aparelhos. |
| Alvos de toque | Estilos dos componentes e appFlow.test.tsx | Mínimo declarado de 48 × 48 unidades lógicas nos controles acionáveis examinados. |
| Dimensões de tela | iPhone, Android, tablet simulado e cenários 360 × 800 e 393 × 852 | Estados registrados nas capturas. O RNF-04 permanece parcial para as dimensões nativas em dp. |
| Ampliação de texto | Fonte normal e “Maior” no iPhone e Android, em 29/12/2026 | Fluxos concluídos. Algumas opções ficaram parcialmente visíveis; resultado parcial. |

As medidas de estilo não medem conforto físico de toque. As capturas registram estados visuais. As falas e a ordem de foco foram anotadas durante os percursos e não são comprovadas pelas imagens. A verificação não constitui certificação integral das WCAG nem avaliação participativa.

## Critério RNF-06

O teste de interface verifica os controles acionáveis das seis etapas, incluindo navegação, opções, imagem, localização, edição e conclusão. Os cinco controles Alterar também declaram 48 × 48 unidades lógicas. Os testes examinam as propriedades renderizadas no ambiente JavaScript, sem depender de hitSlop.

O [registro de fontes e dimensões](evidencias/validacao_fontes_e_telas_2026-12-29.md) reúne os resultados e as 44 capturas.
