# Testes manuais multiplataforma — CEDA

Em 25/12/2026, percorri as seis etapas da versão 1.0.0 em iPhone e Android. Usei VoiceOver e TalkBack nos respectivos aparelhos. Também percorri o fluxo no navegador com resolução de tablet simulada. A demonstração usa dados fictícios e não envia chamados.

## Ambientes

| Ambiente | Configuração | Resultado |
| --- | --- | --- |
| iPhone | iPhone 15 Pro, iOS 26.6.1, Expo Go 58.0.0, VoiceOver | Percurso concluído, sem bloqueios nas ações examinadas. |
| Android | Galaxy A07 SM-A075M/DS, Android 16, Expo Go 58.0.0, TalkBack | Percurso concluído, sem bloqueios nas ações examinadas. |
| Navegador | Resolução de tablet simulada | Estados principais visualizados na configuração utilizada. |

## VoiceOver

| Cenário | Foco e anúncios observados |
| --- | --- |
| Início | CEDA, depois Começar demonstração. Ouvi “Começar demonstração, botão. Inicia o fluxo demonstrativo de seis etapas.” |
| Atendimento | Atendimento de saúde, SAMU, demonstração, depois Continuar. Ouvi “Atendimento de saúde, SAMU demonstração” e “Continuar para a etapa três, botão.” |
| Detalhes | Situação, Gravidade percebida e Continuar. Ouvi “Mal-estar”, “Moderada” e “Continuar para a etapa quatro, botão.” |
| Imagem | Selecionar imagem e Continuar. Ouvi “Selecionar imagem de demonstração. Seleciona apenas imagem fictícia em memória sem acessar imagens do aparelho” e “Continuar para a etapa cinco, botão.” |
| Localização | Usar localização de exemplo. Ouvi “Usar localização de exemplo. Registra a localização fictícia em memória e avança para a revisão.” |
| Revisão e conclusão | O anúncio registrado foi “Concluir demonstração. Exibe a confirmação que a demonstração terminou sem enviar dados.” Ao concluir, ouvi “Demonstração concluída. Nenhum chamado ou informação foi enviado.” |

## TalkBack

| Cenário | Foco e anúncios observados |
| --- | --- |
| Início | CEDA, depois Começar demonstração. Ouvi “Começar demonstração, botão. Inicia o fluxo demonstrativo de seis etapas.” |
| Atendimento | Atendimento de saúde, SAMU, demonstração, depois Continuar. Ouvi “Atendimento de saúde, SAMU demonstração” e “Continuar para a etapa três, botão. Avança para os detalhes da ocorrência.” |
| Detalhes | Situação, Gravidade percebida e Continuar. Ouvi “Mal-estar, botão de opção”, “Moderada, botão de opção” e “Continuar para a etapa quatro, botão. Avança para a tela de apoio.” |
| Imagem | Selecionar imagem e Continuar. Ouvi “Selecionar imagem de demonstração, botão. Seleciona apenas imagem fictícia em memória sem acessar imagens do aparelho” e “Continuar para a etapa cinco, botão. Avança para a localização de exemplo.” |
| Localização | Usar localização de exemplo. Ouvi “Usar localização de exemplo, botão. Registra a localização fictícia em memória e avança para a revisão.” |
| Revisão e conclusão | Registrei o anúncio de Concluir demonstração. Ao concluir, ouvi “Demonstração concluída. Nenhum chamado ou informação foi enviado. Alerta!” |

## Capturas

As 33 imagens estão disponíveis diretamente no [índice de capturas](testes_multiplataforma_2026-12-25/README.md).

- [iPhone](testes_multiplataforma_2026-12-25/iphone/)
- [Android](testes_multiplataforma_2026-12-25/android/)
- [Tablet simulado](testes_multiplataforma_2026-12-25/tablet_simulado/)

As telas 01, 06, 10 e 11 mostram início, escolhas, revisão e conclusão. As capturas registram estados visuais. Os anúncios e a ordem de foco foram anotados durante o percurso. A engrenagem flutuante das capturas móveis não integra os componentes do CEDA.

As cópias dos arquivos de evidência foram organizadas sem metadados de imagem ou arquivos auxiliares do sistema.

## Alcance

Os resultados descrevem as ações percorridas nos aparelhos utilizados. A simulação de tablet representa uma configuração de navegador. Na verificação de 25/12, a ampliação de fontes, o conforto físico do toque e outras dimensões não foram medidos. A avaliação foi técnica e individual.

As verificações posteriores de fonte maior e dos cenários 360 × 800 e 393 × 852 constam no [registro de fontes e dimensões](validacao_fontes_e_telas_2026-12-29.md).
