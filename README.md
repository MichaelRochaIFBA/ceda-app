# CEDA — interface móvel demonstrativa

Aplicativo acadêmico de front-end para demonstrar o fluxo redesenhado do CEDA. A versão declarada é **1.0.0**, em React Native, Expo e TypeScript.

O fluxo utiliza dados fictícios, mantém as escolhas em memória e encerra a demonstração após confirmação explícita. Não envia chamados, não se conecta ao SAMU, não realiza triagem e não acessa câmera, galeria ou GPS.

## Fluxo

| Etapa | Interação |
| --- | --- |
| 1. Início | Apresentação do escopo e início da demonstração. |
| 2. Atendimento | Seleção do atendimento de saúde demonstrativo. Outros serviços estão desativados. |
| 3. Detalhes | Seleção de situação e gravidade percebida, com texto, ícones e indicação de seleção. |
| 4. Imagem | Seleção, remoção ou omissão de uma imagem simulada em memória. |
| 5. Localização | Confirmação de localização fictícia em mapa estático. |
| 6. Revisão | Edição das escolhas, conclusão explícita e retorno ao resumo ou ao início. |

## Instalação e execução

Com Node.js e npm instalados, abra a pasta que contém package.json e execute

~~~bash
npm ci
npm start
~~~

Abra o QR Code no Expo Go compatível com o SDK do projeto. O computador e o aparelho precisam conseguir acessar o servidor de desenvolvimento. Para abrir a versão web, execute npm run web.

## Verificações

~~~bash
npm test -- --verbose
npm run typecheck
~~~

Na execução de 25/12/2026, quatro suítes aprovaram 41 testes. Em 29/12/2026, repeti os testes com execução sequencial e obtive novamente 41 aprovações, sem falhas. A checagem de tipos terminou sem erros nas duas datas. Os registros da segunda execução estão em [testes automatizados](docs/evidencias/testes_automatizados_2026-12-29.txt) e [TypeScript](docs/evidencias/typecheck_2026-12-29.txt).

| Suíte | Casos | Escopo |
| --- | ---: | --- |
| appFlow.test.tsx | 12 | Renderização das seis telas, navegação, validações, edição, confirmação, reinício, iconografia e dimensões declaradas dos controles. |
| accessibility.test.ts | 12 | Contrastes de nove pares de cores, dimensão mínima declarada e mensagens de simulação. |
| validation.test.ts | 9 | Regras de avanço e escolhas obrigatórias em cada etapa. |
| flowState.test.ts | 8 | Transições do estado local, confirmação, retorno à revisão e limpeza do fluxo. |

O TypeScript verifica os tipos com tsc --noEmit. Os testes Jest e React Native Testing Library executam a lógica e a renderização JavaScript com simulações das interfaces nativas. Os percursos com leitores de tela foram realizados separadamente em aparelhos físicos.

## Acessibilidade e evidências

Em 25/12/2026, percorri o fluxo com VoiceOver no iPhone 15 Pro e TalkBack no Galaxy A07. Também examinei uma resolução de tablet simulada no navegador. As fichas registram os anúncios, a sequência de foco e o resultado observado.

- [Verificação de acessibilidade](docs/VERIFICACAO_ACESSIBILIDADE.md)
- [Registro multiplataforma e capturas](docs/evidencias/registro_testes_multiplataforma_2026-12-25.md)
- [Auditoria técnica](docs/evidencias/auditoria_tecnica_ceda.md)

As verificações de 29/12/2026 com fonte maior e as capturas dos cenários 360 × 800 e 393 × 852 estão no [registro de fontes e dimensões](docs/evidencias/validacao_fontes_e_telas_2026-12-29.md). As fichas registram opções parcialmente visíveis, com conclusão do fluxo nos dois aparelhos.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| app/ | Rotas do Expo Router e telas do fluxo. |
| src/components/ | Controles, cabeçalho, progresso, avisos, resumo e mapa ilustrativo. |
| src/context/ | Estado local, redutor e regras de avanço. |
| src/constants/ | Tema, opções e dados fictícios. |
| src/types/ | Tipos do fluxo. |
| __tests__/ | Suítes automatizadas. |
| docs/ | Registros de avaliação e evidências. |

Utilizei o Google Antigravity como apoio à implementação e aos ajustes do código. As decisões técnicas e a verificação dos resultados integram o desenvolvimento do trabalho.
