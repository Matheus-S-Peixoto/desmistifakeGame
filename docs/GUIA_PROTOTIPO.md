# Jogo Desmistifake — Guia de desenvolvimento do primeiro protótipo

Versão 1.0 · 30/11/2026

### Fechar consultas, balões no círculo e devolução — solicitação do autor em 01/12/2026

- Clicar ou tocar no fundo externo de uma janela fecha a consulta, incluindo caderno, fichas e mochila, pelo mesmo comando de Fechar. Cliques no conteúdo da janela não a fecham. A ação só cancela a consulta/seleção; itens e configuração ficam preservados. Falas do mentor continuam avançando pelo botão.
- A primeira montagem da fase 1 recebe um balão com uma seta para o próximo alvo: abrir gaveta, examinar frasco e círculo, guardar cada item, abrir mochila, escolher item, usar, colocar no suporte, encaixar a peça, selecionar a montagem, conferir no leitor e retirar a peça. A orientação acompanha o estado atual, inclusive uso pela mochila vinculada ao suporte. Consultas opcionais orientam fechar para continuar. Balões não bloqueiam cliques e deixam de aparecer quando começa a rodada independente da estrela. Os textos ficam em `data/fase1.json`.
- Ao selecionar um item na mochila, **Devolver item** o devolve diretamente ao lugar de origem: gaveta na fase 1, lugar próprio da prateleira na fase 3, mesmo estando em outra sala. A mochila permanece aberta, limpa a consulta ao item e mantém os outros espaços fixos. Na fase 1, a gaveta fica aberta para permitir recolher o item. A devolução pode ser repetida após nova coleta, mas um clique repetido não move outro objeto.
- Arquitetura: `itemHome` nos dados indica a localização de origem de cada fase. A nova ação compartilhada reutiliza `move`, que atualiza conjuntamente localização, espaço da mochila e invalidação de aprovação. A devolução pelo cenário usa a mesma localização. Não há cópia de objetos nem novo estado para registrar origens.

### Mochila com quatro espaços fixos — solicitação do autor

A organização deixa de compactar os itens após cada coleta ou uso. `inventorySlots` guarda quatro IDs ou valores `null`, nas posições da grade. Cada objeto permanece no mesmo espaço até sair da mochila. Novas coletas e recuperações ocupam o primeiro espaço vazio, sem mover os vizinhos. Inspecionar, selecionar e cancelar não alteram posições; ações recusadas preservam os espaços.

A transferência compartilhada atualiza conjuntamente `locations` e `inventorySlots`. O array de posições registra a organização, e cada objeto continua com uma localização física única. Entrada ou reinício de fase limpa os quatro espaços. Mochila cheia continua recusando a transferência sem consumir o item. Os invariantes são verificados nas sequências aleatórias das duas fases.

A versão anterior está preservada no commit `88c5c30`. A apresentação da mochila, os comandos, o tamanho dos alvos e as regras das fases permanecem os mesmos.

### Hover apenas nas placas visíveis e caderno mais largo — esclarecimento do autor

O contorno do hover se aplica somente aos painéis e placas visíveis com texto: ferramentas, ações, abas, placas de porta, nomes na prateleira e títulos das bandejas. Alvos transparentes sobre gaveta, suporte, frascos, documentos e superfície de bandeja não recebem moldura no hover. O destaque automático do tutorial também deixa de desenhar a caixa invisível dos objetos; dicas e instruções continuam disponíveis. Seleção de objetos e foco do teclado preservam seu feedback próprio. A geometria dos alvos permanece igual.

O caderno continua com o estilo escuro compartilhado, ampliado para até 940px, respeitando a largura disponível. O espaçamento das entradas foi reduzido para aproveitar a janela sem cortar o conteúdo. A versão anterior está no commit `b4905fa`.

### Caderno uniforme e hover por contorno — solicitação do autor

O autor pediu retornar ao caderno escuro anterior, integrado ao mesmo estilo das janelas, retirando o tratamento de papel e a disposição em duas páginas. O conteúdo educativo e a paginação permanecem disponíveis na janela comum. A versão anterior foi preservada no commit `ef812e7`.

O hover dos botões passa a realçar somente o contorno, sem clarear fundos ou aplicar filtros à imagem/div inteira. O feedback usa `outline`, sem alterar bordas, dimensões, posições ou alvos de clique. O foco do teclado mantém seu contorno próprio. Essa mudança nos alvos é somente de CSS.

### Leitor integrado, papel café e explicações — ajuste pontual solicitado pelo autor

O estado visual aprovado antes desta alteração foi preservado no commit `9c64fd1`. Bandejas, posições, capacidade, gaveta e regras de aprovação permanecem as da revisão anterior.

- O painel flutuante do leitor é substituído pelo conteúdo dentro da tela física da ilustração. A área útil está em `data/fase1.json`, `readerScreen`, com coordenadas do PNG original. Um `foreignObject` no mesmo SVG faz monitor e aparelho escalarem juntos em qualquer proporção de tela, sem modificar a imagem.
- A tela usa fonte monoespaçada local, cores contidas de terminal, pedido/marca do frasco e estados curtos: pronto, lendo, frasco vazio, rever peça, confere e testar de novo. O retorno completo permanece na mensagem compartilhada. Tocar na tela abre a inspeção do leitor com a explicação e o último resultado, identificado como antigo se a montagem mudou. A entrada do leitor mantém o gesto anterior.
- O caderno mantém páginas, dobra, abas, posições e tipografia. O papel passa a bege de café menos luminoso, com tinta escura e linhas em marrom suave.
- A fase 1 se apresenta explicitamente como tutorial dos comandos de montagem, mochila, teste e correção. Frasco e peças são modelos fictícios; o leitor compara marcas e não avalia vacinas reais ou ensina produção/aplicação.
- Na fase 3, o retrato fala como Médico. A introdução explica proteção e preparo das defesas, nomes simplificados, avaliação prévia da equipe, papel do caderno e procedimento de revisão do plano. Após a entrega, o médico comenta a possibilidade de aproveitar a visita e a razão do intervalo no caso de Lia. As explicações retomam `CIENCIA_E_MITOS.md`, Público e foco e Nível 3, e a fundamentação já registrada; não alteram indicações ou regras clínicas.

### Bancada, caderno e gaveta — refinamento visual solicitado pelo autor

Esta revisão substitui a capacidade anterior de quatro frascos por bandeja. O estado aprovado antes do refinamento está no commit `be41627`.

- Cada bandeja tem **três posições**, visíveis na nova ilustração vetorial `assets/items/visitas/bandeja-3.svg`. A capacidade lógica também é três. Um quarto frasco é recusado e permanece com o jogador; as duas soluções do plano de Lia continuam válidas. A mochila mantém quatro espaços.
- As bandejas sobem de 69% para 63% da altura da cena; ficha e caderno sobem para 52%. Os frascos da sala de materiais mantêm o apoio nas prateleiras. Na fase 1, cartão, suporte e leitor também sobem. O objetivo é apoiar as bases nas superfícies, com folga antes da borda da bancada.
- O caderno aberto usa papel claro, divisão em duas páginas, margem, linhas discretas e abas físicas simples. A página esquerda mantém o caso de Lia e o modo de consulta; a direita mostra a categoria escolhida. O conteúdo continua em JSON e a interface em HTML/CSS. A janela e os controles de fechar/folhear seguem o template compartilhado.
- A gaveta preserva a posição fechada e recebe deslocamento vertical somente no estado aberto, compensando a altura adicional da imagem aberta (3,38vw no enquadramento horizontal) e avançando mais 1vh, com transição curta. Os itens e os alvos acompanham o movimento. A preferência por movimento reduzido remove a animação, preservando o deslocamento final.
- A arte PNG anterior da bandeja fica preservada como material de produção. A nova bandeja é SVG determinístico, com três encaixes explícitos; não foi feita geração de bitmap. O caderno foi refinado como interface, sem nova imagem gerada.

### Correção de proporções e conclusão — revisão após teste do autor

Antes de editar, foram revisados todos os módulos JS, CSS, dados e testes existentes. A revisão identificou escala independente entre texto e frasco, áreas de clique sobrepostas, comandos ocultos durante seleção e seletores de interface antiga sem uso. O estado testado foi preservado no commit `5527f3a`.

- O rótulo continua sendo texto de interface em JSON, composto em SVG sobre a imagem original e nas mesmas coordenadas. Ilustração, faixa de cor e texto escalam juntos na prateleira, na inspeção, na mochila e na bandeja. `vialLabel` e `labelLines` descrevem a geometria e as quebras de linha. Não há texto gravado no PNG.
- As bandejas preservam a proporção da arte. Os frascos têm proporção fixa e tamanho intermediário; a distribuição usa três posições ou quatro quando necessário, sem reduzir os três frascos do plano correto à escala de quatro posições. A frente e o centro da bandeja permanecem livres para clique/toque.
- Superfície e rótulo de bandeja são controles separados com o mesmo destino. Ambos abrem a mochila ou recebem o objeto selecionado. Cada frasco mantém sua própria seleção para mover ou recuperar.
- Conferir plano e Entregar plano continuam visíveis durante a seleção. A entrega fica desabilitada enquanto a organização não estiver aprovada. Guardar aparece junto do frasco selecionado para recuperar sem substituir os comandos de conferência e entrega.
- A janela de conferência aprovada oferece Entregar plano diretamente; erros e resultados antigos não permitem essa entrega. Voltar às bandejas fecha a consulta. As ações ficam num rodapé visível da janela; somente o conteúdo do resultado rola, mantendo a entrega acessível no celular horizontal. Alterações continuam exigindo nova conferência. O retorno aprovado explica explicitamente como concluir.
- A refatoração removeu o processamento recursivo do uso contextual, reuniu cancelamento comum e retirou CSS duplicado ou sem elementos correspondentes. Regras científicas e soluções válidas foram preservadas.

### Uma criança, quatro proteções e mochila por destino · Solicitação do autor em 30/11/2026

Esta é a revisão vigente. Substitui o modelo anterior de dois atendimentos, duas proteções por pedido e capacidade de dois frascos por bandeja. As revisões anteriores abaixo documentam o histórico. Origem: feedback do autor solicitando uma única criança e organização de quatro proteções a partir do caderno.

- **Uso pelo destino nas duas fases:** tocar no suporte da fase 1 ou numa bandeja da fase 3, sem objeto selecionado, abre a mochila vinculada àquele destino. Selecionar só consulta; **Usar** fecha a janela e aplica o objeto diretamente, passando pelas mesmas validações do uso manual. Fechar cancela o destino sem transferir nada. A mochila aberta pelo botão continua permitindo selecionar um objeto e usá-lo depois no cenário. O frasco já montado no suporte mantém o clique de seleção para o leitor; clicar no suporte permite escolher uma peça.
- **Caso único:** Lia, criança fictícia de 12 meses, em atualização de rotina, com doses pendentes já avaliadas e indicadas pela equipe: Gripe, Poliomielite (produto inativado), Sarampo (proteção também contra caxumba e rubéola) e Febre amarela. Sem emergência epidemiológica nem doses recentes que interfiram no exercício. É um recorte de organização, não um calendário completo.
- **Investigação:** a ficha apresenta as quatro proteções, a idade e o contexto, sem distribuir os frascos entre as visitas. O mural e as dicas apontam para consulta. O caderno explica que Gripe e Poliomielite podem acompanhar as outras proteções e contextualiza a separação de Sarampo e Febre amarela em menores de 2 anos na rotina. O objetivo é aproveitar hoje para as doses que não precisam aguardar.
- **Validação:** Gripe e Poliomielite em Hoje; Sarampo e Febre amarela em visitas diferentes, aceitando ambas as ordens. O resultado final tem três frascos em Hoje e um no retorno após 30 dias. A conferência informa faltas, opções fora do pedido e necessidade de rever o caderno. A combinação aparece comentada pelo mentor depois da entrega.
- **Capacidade:** mochila com quatro espaços; seis opções na sala de materiais (incluindo Hepatite B e Catapora como opções fora desta ficha). Cada bandeja aceita quatro frascos separados para permitir experimentar distribuições e evitar que o limite físico revele a solução. Coleta, devolução e movimentação preservam os objetos. Mudar ou recuperar um frasco invalida aprovação.
- **Encerramento:** uma única entrega registra o plano das quatro proteções e encerra a fase. Não há transição para outra criança nem reposição intermediária de materiais. O resumo reproduz todos os destinos escolhidos; reiniciar limpa tudo. O HUD mostra o número de proteções pedidas que já estão na bancada.
- **Aceitação:** testar mochila vazia por destino, cancelar sem transferir, Usar direto, cliques repetidos e objeto incompatível no suporte; conferir as 16 distribuições de quatro frascos entre duas bandejas; aceitar somente as duas soluções previstas; permitir corrigir e recuperar os quatro objetos; preservar consulta, aprovação vigente, interface compartilhada e fluxo completo da fase 1.

**Base científica reconsultada:** [PNI 2026](https://www.gov.br/saude/pt-br/vacinacao/publicacoes/instrucao-normativa-que-instrui-o-calendario-nacional-de-vacinacao-2026.pdf), administração simultânea de pólio inativada (p. 16), influenza inativada (p. 27) e febre amarela/Quadro 5 (p. 35). As regras de coadministração fundamentam o exercício; a preferência por aproveitar a visita de hoje é o objetivo pedagógico informado na ficha, não uma afirmação de que gripe e pólio sejam proibidas em outra data.

### Revisão educativa e interface compartilhada · Solicitação do autor em 30/11/2026

Esta revisão substitui, para a fase 3, as decisões anteriores de dois produtos disponíveis por atendimento, nomes técnicos nos rótulos, primeiro caso pentavalente/VIP aos 2 meses, retorno oculto no primeiro caso e controles em posições diferentes por fase. As tabelas da versão original abaixo ficam como histórico onde divergirem deste bloco. Origem: feedback do autor após jogar a fase 3 e autorização para pesquisar e implementar um novo modelo com nomes de doenças.

- **Interface independente:** `src/interface.js` monta uma única vez o template de HUD, ferramentas, mochila e diálogos. As cenas ocupam um contêiner separado e fornecem conteúdo e ações ao template. Mapa, Dica e Mochila mantêm os mesmos lugares nas fases 1 e 3. Caderno acrescenta um botão à esquerda das ferramentas. A interface continua sobre o cenário em tela inteira. O acabamento em CSS é compartilhado; imagens e regras da fase 1 permanecem preservadas.
- **Objetivo de aprendizagem:** ler o pedido, distinguir proteções disponíveis, buscar uma referência e comparar combinação, idade e contexto antes de decidir as visitas. Não exigir memorização de nomes de produtos. O mural orienta a investigação sem fornecer o plano pronto.
- **Seis opções em ambos os atendimentos:** Gripe, Hepatite B, Poliomielite, Catapora, Sarampo e Febre amarela. Os seis frascos usam a mesma imagem com rótulos em HTML. Podem ser coletados, devolvidos aos seus lugares e colocados em qualquer bandeja, incluindo escolhas que não pertencem à ficha. A conferência recusa itens extras e explica a diferença. Mochila com quatro espaços; cada bandeja comporta dois frascos.
- **Caderno:** acessível pelo objeto na bancada e pela ferramenta em qualquer sala. Página “Na mesma visita” reúne Gripe + Hepatite B, Poliomielite + Hepatite B e Sarampo + Catapora, quando indicadas pela equipe. Página “Quando há retorno” contextualiza Sarampo + Febre amarela para menores de 2 anos em rotina. Consultar e mudar página não alteram a organização nem a aprovação. A última página fica selecionada durante a fase.
- **Atendimento 1:** criança fictícia de 8 anos, com proteção contra Gripe e Hepatite B pendente e já indicada pela equipe. Selecionar essas duas opções entre seis e colocar ambas em Hoje. Ambas as bandejas estão disponíveis desde o início: adiar sem necessidade requer correção. São doses separadas, sem misturar frascos.
- **Atendimento 2:** criança fictícia de 12 meses, em rotina, sem emergência epidemiológica ou doses recentes que interfiram no exercício; proteção contra Sarampo e Febre amarela pendente e indicada pela equipe. Uma em Hoje e outra em Próxima visita, após 30 dias. Ambas as ordens são aceitas. “Sarampo” identifica no treino a proteção que também cobre caxumba e rubéola; isso consta na inspeção e no contexto.
- **Entrega e recuperação:** entregar registra o plano uma única vez. Após o primeiro atendimento, o mentor explica que os materiais reutilizáveis de treino retornaram aos seis lugares na prateleira; pedido, contexto, bandejas, mochila e aprovação mudam juntos. A segunda entrega encerra a fase. Alterar ou recuperar qualquer frasco da organização aprovada exige conferir de novo. O jogo não aplica doses nem simula mistura de líquidos.
- **Conteúdo em dados:** `data/fase3.json` reúne textos, casos, caderno, posições e fontes. `clinicalProduct` registra a correspondência técnica para revisão, sem aparecer no rótulo infantil. Não há recomendação de calendário completo: a equipe já fez a indicação nos casos fictícios.

**Fundamentação consultada:** [Instrução normativa do PNI 2026](https://www.gov.br/saude/pt-br/vacinacao/publicacoes/instrucao-normativa-que-instrui-o-calendario-nacional-de-vacinacao-2026.pdf), seções de administração simultânea de hepatite B (p. 8), pólio inativada (p. 16), influenza inativada (p. 27), febre amarela/Quadro 5 (p. 35), varicela (p. 45) e Quadro 7 (p. 58). A orientação de rotina sobre febre amarela e tríplice viral em menores de 2 anos não é uma proibição universal: há exceções avaliadas pela equipe. O exemplo com catapora admite aplicação no mesmo dia; em dias diferentes, vacinas atenuadas podem exigir intervalo. [FAQ do Ministério da Saúde](https://www.gov.br/saude/pt-br/composicao/svsa/pni/faq/faq/vacinas/aplicar-mais-de-uma-vacina) fundamenta o esclarecimento de que várias proteções na mesma visita não sobrecarregam as defesas.

**Aceitação adicional desta revisão:** seis escolhas disponíveis; frasco errado recuperável; limite de quatro respeitado; caderno acessível nas duas salas; duas bandejas desde o início; correções nas duas fichas; duas ordens válidas do segundo caso; entrega única; reentrada limpa; mesmos elementos de HUD e mochila preservados ao trocar de fase, com geometria constante das ferramentas comuns.

### Implementação da fase 3 · Nova solicitação do autor

Após jogar e aprovar o fluxo da fase 1, o autor autorizou desenvolver a fase 3. Pediu testar um traço menos associado ao acabamento de IA, seguindo ART_GUIDE.md, e uma interface próxima da linguagem dos jogos de 2017. A variação fica restrita à fase 3; o fundo, as imagens, os textos e a apresentação da fase 1 são preservados. O mapa libera a fase 3, e Próxima fase no encerramento da fase 1 passa a abri-la.

- As novas imagens usam contornos coloridos mais controlados, regiões de sombra mais definidas, reflexos contidos e menos suavização. Duas salas e seis camadas independentes foram produzidas para essa variação: frasco fechado, bandeja, cartão, caderneta, quadro e retrato do mesmo mentor. Os quatro produtos compartilham o novo frasco. Os rótulos continuam em HTML. Esta variação amplia a lista mínima inicial, sem substituir os arquivos usados na fase 1.
- A interface da fase 3 usa molduras firmes, cantos discretos e relevo leve nos botões, com regras de CSS próprias. O cenário preenche a janela. A mochila, a inspeção, os diálogos e os gestos permanecem compartilhados.
- Conferir atendimento abre a janela central compartilhada, com o destino de cada frasco e o retorno. Nos erros do segundo atendimento, aparecem também a explicação, a idade e o contexto de rotina do caso. Fechar mantém as bandejas e permite corrigir diretamente. A última conferência pode ser consultada novamente; alterações identificam esse resultado como anterior e exigem nova conferência.
- Pedido e caderneta ficam na parte esquerda da bancada, próximos de 27%/57% e 36%/57%, para separar seus alvos dos frascos das bandejas. A porta, o quadro, a prateleira e as bandejas seguem os centros de referência abaixo, com ajustes responsivos de tamanho e legibilidade.
- O resumo da segunda entrega reproduz a ordem escolhida pelo jogador, incluindo o retorno após 30 dias. As duas ordens continuam válidas no modelo didático. Os textos científicos e as condições dos casos aprovados abaixo foram mantidos.
- Os dados da nova fase estão em `data/fase3.json`; os prompts e a produção ficam em `assets/producao-fase3.json`. A arte ainda é provisória e depende do feedback do autor.

### Entrega incremental da fase 1 · Solicitação do autor em 30/11/2026

O autor aprovou `assets/rooms/primeiro-dia/background.png` como arte provisória e pediu implementar somente a fase 1, para jogar e dar feedback antes da fase 3. O escopo completo abaixo permanece como referência para a continuação.

- Nesta entrega, o mapa abre a fase 1 e identifica a fase 3 como disponível em uma próxima etapa. O encerramento oferece Voltar ao mapa e Jogar de novo; Próxima fase é apenas uma indicação de continuação, sem navegação para uma fase ainda não implementada.
- As falas do mentor foram ampliadas, a pedido do autor, para receber o aprendiz, contextualizar os materiais fictícios e comentar a diferença entre uma peça que encaixa e uma que corresponde ao pedido. Os textos usados ficam em `data/fase1.json`, incluindo instruções, dicas e retornos.
- Fundo aprovado preservado em PNG de 1672×941. Os objetos e o retrato são PNGs separados com alfa, provisórios e substituíveis. `assets/producao.json` registra os prompts. O enquadramento das margens de produção fica nos dados, sem modificar os originais.
- As fontes IBM Plex Sans e Source Sans 3 acompanham o projeto em WOFF2, com as licenças SIL OFL, sem carregamento externo.
- Não há persistência, conta, áudio ou dependências de execução além do navegador e de um servidor HTTP local. A fase 3 aguarda feedback e nova autorização do autor.

### Interface integrada à cena · Feedback do autor após o primeiro teste

O autor pediu que a bancada preencha a janela e que os controles façam parte da tela de jogo. Esta atualização substitui o enquadramento com margens da primeira entrega da fase 1.

- A cena ocupa toda a área disponível. O fundo usa preenchimento proporcional (`cover`), com recorte de bordas conforme a tela, sem deformar a pintura. Os objetos independentes usam posições relativas à área visível e preservam suas proporções e alvos de interação.
- O nome da fase e o pedido ficam em um pequeno painel sobre o canto superior esquerdo. Mapa, Dica e Mochila ficam em controles flutuantes no canto inferior direito. Não há faixas externas de cabeçalho ou rodapé reservando espaço fora do cenário.
- Mensagens e seleção aparecem sobre o canto inferior esquerdo. As ações de correção, recuperação e entrega continuam junto à região da bancada. Inspeção, mochila e diálogos mantêm as janelas previstas no guia.
- O fundo aprovado e os objetos provisórios foram preservados. Os ajustes de arte apontados pelo autor ficam para revisão posterior, conforme seu feedback. As regras das duas rodadas permanecem as mesmas.

## Recorte aprovado

Uma dificuldade inicial, pensada para crianças de cerca de 10 anos, e duas fases jogáveis. A numeração abaixo é a da história completa.

| Nível | Recorte | O que o teste deve verificar |
| --- | --- | --- |
| 1 · Primeiro dia | Tutorial pulável de bancada, com uma montagem guiada e uma escolha independente na segunda rodada. | A criança consegue inspecionar, coletar, usar a mochila, montar, testar, corrigir e entregar. |
| 3 · Hoje ou na próxima visita? | Dois pedidos de atendimento, com transporte de itens entre duas salas e organização de bandejas por visita. | A criança usa a mochila entre salas e consegue explicar, com suas palavras, por que um frasco ficou para outra visita no caso apresentado. |

Esta escolha fecha o recorte que constava em aberto em HISTORIA.md e dá forma às duas fases de GAME_DESIGN.md §2. As demais fases, o clímax e as outras dificuldades ficam para o jogo completo. O protótipo oferece mapa sem conta e acesso direto às duas fases, com o mesmo estado inicial da mochila em cada entrada. Ao terminar o nível 1, **Próxima fase** abre diretamente o nível 3. O gancho narrativo para o nível 2 pertence à sequência completa. A transição direta foi aprovada para o protótipo.

## Autonomia para os textos do primeiro protótipo · Aprovada em 30/11/2026

O autor autorizou o assistente a redigir e aprovar os textos deste primeiro protótipo, sem consultas individuais de redação e sem encaminhamento ao grupo para esta etapa. Isso inclui nomes, inspeções, instruções, falas e retornos das interações já definidas. Escolhas de mecânicas e mudanças de escopo continuam sendo discutidas com o autor, um ponto por vez.

Em 30/11/2026, o autor ampliou a autonomia para completar fichas, estados, regras, textos, lista de arte e conteúdos dos atendimentos, usando CIENCIA_E_MITOS.md como base e revisando o guia. As escolhas realizadas por delegação estão registradas nas seções de consolidação. A revisão especializada prevista para publicação permanece distinta da preparação deste teste interno.

## Onde consultar as especificações

| Assunto | Documento e seção |
| --- | --- |
| Recorte aprovado e critérios do protótipo | GUIA_PROTOTIPO.md |
| Enredo, mentor, tarefas e continuidade | HISTORIA.md, Premissa e estrutura, §§1 e 3 |
| Loop, testes de montagem e recuperação de peças | GAME_DESIGN.md §§2–4 |
| Mapa, salas, mochila, entrada e encerramento | GAME_DESIGN.md §§5 e 8 |
| Objetivos científicos, exemplos, frases e fontes | CIENCIA_E_MITOS.md, Público e foco e Nível 3 |
| Cenário 2D, perspectiva, paleta e objetos | ART_GUIDE.md §§2–7 |
| Interface, inspeção, mochila e diálogo | ART_GUIDE.md §§8–13 |
| Resolução, formatos e conferência visual | ART_GUIDE.md §§14–17 |
| Stack, organização, dados e revisão de saúde | CLAUDE.md §§2, 6, 7, 9 e 10 |
| Ideias exploratórias | IDEIAS_DESMISTIFAKE.md. A regra de três tentativas fica fora deste primeiro protótipo. |

## Nível 1 · Primeiro dia

Uma bancada com gaveta, frasco vazio, peças ilustradas, cartão do pedido, suporte e leitor. O mentor guia da primeira inspeção até o primeiro teste. O jogador abre a gaveta, coleta o frasco e a peça, usa os dois no suporte e leva a montagem ao leitor. O resultado confronta o símbolo do pedido com o da montagem. A segunda rodada oferece duas peças. A criança usa a pista visível para escolher e pode desfazer a última combinação para corrigir uma escolha. A entrega do frasco ao mentor encerra a tarefa.

A montagem é simbólica e o leitor confere as correspondências do modelo. O tutorial ensina as interações sem apresentar um mito. Os pedidos deste protótipo usam as marcas de círculo e estrela. A associação entre vacina e doença fica para outros recortes.

### Interação de encaixe e retirada · Aprovada em 30/11/2026

- Com mouse ou toque, a criança abre a mochila e seleciona a peça para consultar seus detalhes. Ao acionar **Usar**, a mochila fecha e uma pequena imagem da peça permanece visível como indicação de seleção para uso.
- Com o frasco no suporte da bancada, clicar ou tocar nele encaixa a peça com uma animação curta.
- Clicar ou tocar em uma área neutra, fora do item selecionado e dos alvos de uso, cancela a seleção da peça e mantém o objeto disponível. O clique no frasco executa o encaixe.
- Depois do encaixe, o botão **Retirar peça**, junto ao suporte, devolve a peça à mochila e permite escolher outra.
- Na rodada guiada, o mentor ensina essa sequência com indicações visuais. Na segunda rodada, a criança usa o mesmo gesto e escolhe entre duas peças.

Referências gerais: HISTORIA.md §1, GAME_DESIGN.md §§2–4 e ART_GUIDE.md §§11 e 13. Esta seção especifica o gesto aprovado para a bancada do protótipo, resolvendo nesse recorte a alternativa entre arrastar e selecionar mencionada em CLAUDE.md §4 e ART_GUIDE.md §11.2.

### Retorno do leitor · Aprovado em 30/11/2026

- O painel do leitor mostra lado a lado **Pedido** e **Seu frasco**, mantendo a bancada visível.
- Quando a peça encaixa mas diverge do pedido, os campos mostram os respectivos símbolos e uma frase curta descreve a diferença. No segundo pedido, se o frasco contiver a peça com círculo, o leitor mostra **“O pedido tem uma estrela. Seu frasco ficou com um círculo.”**
- O frasco retorna ao suporte com a peça encaixada. A criança pode usar **Retirar peça**, escolher outra e testar novamente.
- A comparação permanece no leitor até o próximo teste, permitindo consultá-la durante a correção.
- Quando a montagem corresponde ao pedido, os dois campos mostram o mesmo símbolo e a mensagem **“Seu frasco corresponde ao pedido!”**
- Os símbolos definitivos são círculo e estrela, conforme a seção Símbolos e pista do pedido.

Referências gerais — HISTORIA.md §1 e GAME_DESIGN.md §3. Esta seção detalha a comparação e a recuperação após o teste no nível 1.

### Gesto de teste · Aprovado em 30/11/2026

- A criança clica ou toca no frasco montado no suporte para selecioná-lo.
- O frasco ganha um contorno e sua miniatura aparece como indicação de seleção.
- Clicar ou tocar na entrada do leitor move o frasco até ele e inicia o teste automaticamente.
- O leitor apresenta a comparação descrita em Retorno do leitor e devolve o frasco ao suporte.
- Clicar ou tocar em uma área neutra, fora do item selecionado e dos alvos de uso, cancela a seleção e mantém o frasco no suporte. O clique no leitor executa o teste.
- Na rodada guiada, o mentor indica o frasco e depois o leitor. Na segunda rodada, a criança repete a ação sozinha.

O cancelamento por clique ou toque fora vale tanto para a peça quanto para o frasco. Esta decisão atualiza o cancelamento anteriormente descrito como tocar novamente na miniatura.

Referências gerais — HISTORIA.md §1, GAME_DESIGN.md §3 e ART_GUIDE.md §11.2.

### Entrega ao mentor · Aprovada em 30/11/2026

Após o teste correto da segunda rodada, aparece junto ao suporte o botão **Entregar ao mentor**. Ao clicar ou tocar nele, o frasco sai do suporte e o retrato do mentor aparece com uma confirmação curta, encerrando a tarefa.

Referências gerais — HISTORIA.md §1, GAME_DESIGN.md §8 e ART_GUIDE.md §12. O texto da confirmação será redigido pelo assistente conforme a autorização para os textos do primeiro protótipo.

A entrega exige que a montagem atual corresponda à montagem aprovada pelo leitor. Se a criança retirar a peça ou alterar a montagem após o teste, deve testá-la novamente antes da entrega.

### Inspeção e coleta da gaveta · Aprovadas em 30/11/2026

- Clicar ou tocar na gaveta abre e revela os objetos.
- Clicar ou tocar em um objeto abre uma janela central com imagem ampliada, nome e descrição curta.
- **Guardar na mochila** coleta o objeto, fecha a janela e mostra uma indicação breve de coleta.
- Fechar a janela sem guardar mantém o objeto na gaveta. Após a coleta, o espaço que ele ocupava fica vazio.
- Na primeira rodada, o mentor orienta a inspeção e coleta do frasco e da peça. Na segunda, a criança repete a interação sozinha.

Referências gerais — HISTORIA.md §1 e ART_GUIDE.md §§10–11.

### Apresentação da mochila · Reafirmada em 30/11/2026

A mochila segue ART_GUIDE.md §11.1 — janela central, grade de itens à esquerda e painel de detalhes à direita, com nome, imagem ampliada, descrição e ações contextuais. O cenário fica levemente escurecido enquanto ela está aberta. A sugestão de barra inferior de itens foi encerrada. A seleção e o uso seguem a seção Interação de encaixe e retirada deste guia.

### Reutilização de imagens · Consolidada por delegação em 30/11/2026

Reutilizar a imagem do objeto no cenário, na inspeção e na mochila, ajustando tamanho e proporção por CSS. Usar resolução suficiente para a maior exibição e conferir a legibilidade das marcas em miniatura. Estados de montagem podem combinar as camadas do frasco e da peça. ART_GUIDE.md §§6.2, 14 e 16 orienta os arquivos independentes e sua produção.

### Colocação do frasco vazio no suporte · Aprovada em 30/11/2026

- Na mochila, a criança seleciona o frasco vazio e aciona **Usar**.
- A mochila fecha e o frasco aparece como item selecionado.
- Clicar ou tocar no suporte coloca o frasco nele e retira o objeto da mochila.
- Se a criança tentar usar a peça no suporte vazio, aparece **“Coloque primeiro o frasco no suporte.”** A peça continua disponível.
- Clicar ou tocar numa área vazia cancela a seleção.
- Na rodada guiada, o mentor indica essa sequência.

Referências gerais — HISTORIA.md §1 e ART_GUIDE.md §11.2.

### Passagem entre rodadas · Aprovada em 30/11/2026

- Após o primeiro teste correto, o frasco retorna ao suporte.
- O mentor orienta **“Agora vamos trocar o pedido. Retire a peça e escolha a que combina com o novo cartão.”**
- A criança usa **Retirar peça**, praticando a retirada antes de precisar corrigir um erro. A peça retorna à mochila.
- O cartão passa a mostrar o segundo pedido e uma segunda peça fica disponível na gaveta. A primeira peça continua disponível na mochila.
- A criança pode inspecionar e coletar a segunda peça conforme a interação da gaveta já aprovada.
- O mesmo frasco é reaproveitado. A segunda rodada começa com ele vazio no suporte e duas opções de peça disponíveis.
- A criança escolhe, encaixa e testa sozinha. A entrega ao mentor ocorre após a aprovação da montagem da segunda rodada.

Referências gerais — HISTORIA.md §1 e GAME_DESIGN.md §§2–4. Esta seção detalha a transição entre as duas rodadas do protótipo.

### Símbolos e pista do pedido · Aprovados em 30/11/2026

As peças são componentes físicos fictícios de um modelo didático de treino. As duas têm o mesmo formato externo para encaixar no frasco de vidro de treino. Uma traz um círculo impresso na superfície e a outra uma estrela. As marcas identificam as peças, sem significado científico atribuído. O nível 1 ensina as interações e apresenta a atividade como modelo de demonstração do laboratório.

| Elemento | Rodada guiada | Segunda rodada |
| --- | --- | --- |
| Cartão | **Monte o frasco com a marca ●** | **Monte o frasco com a marca ★** |
| Peças disponíveis | Peça com círculo | Peça com círculo e peça com estrela |
| Escolha correta | Círculo | Estrela |

A marca fica visível na peça, na inspeção e no leitor. O cartão permanece visível na bancada durante a escolha. O leitor mostra a marca da peça colocada no frasco. A associação entre vacina e doença mencionada na apresentação geral fica como possibilidade futura, sem integrar os pedidos aprovados deste tutorial.

Referências gerais — HISTORIA.md §1, GAME_DESIGN.md §§1–4 e CIENCIA_E_MITOS.md, Público e foco. Esta seção fecha a representação e os pedidos concretos do nível 1.

### Tentativas incompletas · Aprovadas em 30/11/2026

| Tentativa | Retorno |
| --- | --- |
| Levar o frasco vazio ao leitor | O leitor mostra **“O frasco está vazio. Encaixe uma peça antes de testar.”** e devolve o frasco ao suporte. |
| Usar outra peça no frasco já ocupado | A peça permanece na mochila e aparece **“Retire a peça do frasco antes de colocar outra.”** O botão **Retirar peça** recebe um destaque breve. |

As mensagens aparecem junto ao equipamento e permitem continuar a ação assim que a criança entender o que falta. Os itens permanecem disponíveis para correção.

Referências gerais — GAME_DESIGN.md §3 e ART_GUIDE.md §11.2.

### Consulta e uso de itens na mochila · Aprovados em 30/11/2026

- Clicar ou tocar em um item da grade mostra sua imagem ampliada, nome e descrição no painel à direita.
- A mochila permanece aberta para consultar e comparar os itens.
- Acionar **Usar** fecha a mochila e deixa o item selecionado para aplicar no cenário.
- Fechar a mochila sem acionar **Usar** retorna à bancada sem um item selecionado para uso.
- O botão **Usar** se aplica ao frasco e às peças. Esta decisão atualiza a descrição anterior em que selecionar a peça já fechava a mochila.

Referências gerais — ART_GUIDE.md §§11.1–11.2. A seção Interação de encaixe e retirada deste guia foi ajustada para seguir esse comportamento.

### Textos de inspeção dos itens coletáveis · Aprovados por delegação em 30/11/2026

Os mesmos textos aparecem na inspeção da gaveta e nos detalhes da mochila, acompanhados da imagem ampliada.

| Nome | Descrição |
| --- | --- |
| Frasco de treino | Um frasco usado nas atividades de treino do laboratório. Coloque-o no suporte para encaixar uma peça. |
| Peça com círculo | Uma peça de treino com um círculo desenhado. Compare sua marca com a do pedido. |
| Peça com estrela | Uma peça de treino com uma estrela desenhada. Compare sua marca com a do pedido. |

## Nível 3 · Hoje ou na próxima visita?

A bancada e a sala de materiais têm papéis distintos. O mentor apresenta dois pedidos. A criança examina a caderneta, inspeciona os frascos na outra sala, consulta o quadro de orientações, transporta os itens na mochila e monta as bandejas.

- **Primeiro pedido.** As duas vacinas indicadas para o caso vão na bandeja Hoje, em doses separadas.
- **Segundo pedido.** No caso de rotina apresentado, a orientação indica uma vacina em cada visita. As bandejas Hoje e Próxima visita mostram a diferença. O retorno aponta qual frasco precisa mudar de lugar e permite corrigir sem refazer toda a montagem.
- **Conclusão.** A criança entrega as bandejas prontas. O quadro clicável explica a orientação e o motivo com linguagem curta e pistas visuais. O livreto opcional pode aprofundar a diferença entre decisões de intervalo e decisões sobre a apresentação de uma vacina.

CIENCIA_E_MITOS.md, Nível 3, fornece a base científica. A seção Conteúdo dos atendimentos deste guia fecha os exemplos do protótipo por delegação, com conferência documental em fontes oficiais. A revisão especializada antes de publicação permanece indicada por CLAUDE.md §7.

### Salas e percurso · Aprovados em 30/11/2026

| Sala | Conteúdo e função |
| --- | --- |
| Sala de atendimento | Pedido, caderneta, quadro de orientações e bancada com as bandejas. É o ponto inicial do nível. |
| Sala de materiais | Frascos disponíveis para inspecionar, coletar e transportar na mochila. |

Uma porta visível conecta as duas salas. A circulação é livre desde o início. A criança começa no atendimento, consulta o pedido, busca os frascos na sala de materiais e retorna para organizar as bandejas. A mochila acompanha o jogador nas duas salas.

Referências gerais — HISTORIA.md §3 e GAME_DESIGN.md §5. Esta seção fecha a distribuição espacial e o percurso básico do nível 3 no protótipo.

### Ordem dos atendimentos · Aprovada em 30/11/2026

Os pedidos são apresentados um por vez, em sequência.

1. A criança recebe o primeiro pedido, busca os frascos e organiza a bandeja **Hoje**.
2. Confere e entrega essa bandeja.
3. O mentor apresenta o segundo pedido, com as bandejas **Hoje** e **Próxima visita**.
4. A criança consulta a nova orientação, busca os frascos e organiza as duas visitas.

A segunda tarefa começa após a entrega da primeira. A primeira tarefa apresenta a organização de dois frascos para a mesma visita. A segunda acrescenta a distribuição entre visitas.

Referências gerais — HISTORIA.md §3 e CIENCIA_E_MITOS.md, Nível 3.

### Colocação e movimentação dos frascos nas bandejas · Aprovadas em 30/11/2026

- Para colocar um frasco, a criança o seleciona na mochila, aciona **Usar** e clica ou toca na bandeja. O frasco sai da mochila e aparece nela.
- Para trocar de bandeja, a criança clica ou toca no frasco já colocado para selecioná-lo e depois na outra bandeja. O frasco se move diretamente entre as bandejas.
- Clicar ou tocar numa área vazia cancela a seleção e mantém o frasco onde estava.
- Cada frasco ocupa uma posição própria na bandeja, mantendo os dois frascos visíveis e separados.

Referências gerais — HISTORIA.md §3, GAME_DESIGN.md §§3 e 5 e ART_GUIDE.md §11.2.

### Disposição e capacidade das bandejas · Aprovadas em 30/11/2026

No segundo atendimento, as bandejas ficam lado a lado na bancada — **Hoje** à esquerda e **Próxima visita** à direita. Os nomes permanecem visíveis e as duas recebem o mesmo destaque visual.

Cada bandeja comporta os dois frascos, em posições separadas. A criança pode colocar ambos na mesma bandeja e depois corrigir a distribuição a partir da conferência. A capacidade física permite experimentar a escolha antes de validar a orientação do caso.

A interface reutiliza o mesmo componente de bandeja, com rótulos e regras de conferência definidos nos dados da tarefa.

### Conferência e entrega das bandejas · Aprovadas em 30/11/2026

1. A criança organiza os itens e aciona **Conferir atendimento**, junto à bancada.
2. A conferência mostra o que precisa corrigir ou confirma o acerto. Se faltar um frasco, o retorno indica qual falta. Se um frasco estiver na visita errada, recebe destaque e uma explicação curta baseada na orientação do caso. A criança pode mover o frasco e conferir novamente.
3. Com o resultado correto, libera **Entregar atendimento**.
4. Alterar os itens após a conferência exige conferir novamente antes de entregar.
5. A entrega do primeiro atendimento inicia o segundo. A entrega do segundo encerra a fase.

A lógica de conferência, retorno e liberação da entrega deve ser compartilhada com o nível 1 quando compatível, mantendo os critérios e textos de cada tarefa nos dados.

Referências gerais — HISTORIA.md §3, GAME_DESIGN.md §§3 e 8 e a diretriz Reaproveitamento e manutenção deste guia.

### Disponibilidade dos frascos por atendimento · Aprovada em 30/11/2026

- Cada atendimento disponibiliza somente os dois frascos do pedido na sala de materiais.
- Após a primeira entrega, os frascos entregues saem da tarefa e os dois frascos do segundo pedido ficam disponíveis nos mesmos lugares da sala de materiais.
- A inspeção e coleta reutilizam o comportamento dos objetos do nível 1.
- A escolha principal é a visita que recebe cada frasco.
- O primeiro pedido usa pentavalente e pólio inativada, conforme Conteúdo dos atendimentos deste guia.

Referências gerais — HISTORIA.md §3 e a diretriz Reaproveitamento e manutenção deste guia.

### Consulta das orientações · Aprovada em 30/11/2026

- Pedido e caderneta apresentam o atendimento e os nomes dos dois frascos necessários.
- O quadro de orientações apresenta a regra daquele caso, com imagens dos frascos e uma explicação curta.
- Esses objetos ficam na sala de atendimento e podem ser consultados novamente a qualquer momento durante a tarefa.
- A consulta reutiliza a janela de inspeção já definida para os objetos.
- Ao fechar a consulta, as bandejas permanecem como a criança as deixou, permitindo organizar, consultar e corrigir no próprio ritmo.

Referências gerais — HISTORIA.md §3, CIENCIA_E_MITOS.md, Nível 3, e ART_GUIDE.md §10.

## Regras de interação e interface

- Explorar, inspecionar, coletar, combinar quando necessário, testar e concluir com o uso ou a entrega do item.
- Mostrar o resultado do teste na bancada. Uma incompatibilidade mantém os itens acessíveis. Uma escolha que encaixa e produz a montagem incorreta mostra o que divergiu do pedido.
- Permitir corrigir o último encaixe e recuperar itens essenciais. A mochila acompanha o jogador entre as salas da fase. Pontos de apoio do cenário permitem guardar e recuperar objetos.
- **Dica** é um botão disponível durante a tarefa. Ao clicar ou tocar nele, a criança recebe uma orientação curta relacionada à etapa atual. Neste primeiro protótipo, a ajuda é acionada pelo jogador, sem contagem de erros, destaque após tentativas ou sequência de dicas progressivas. Este recorte simplifica GAME_DESIGN.md §4 para o teste inicial.
- Usar o estilo 2D investigativo do ART_GUIDE.md, com perspectiva frontal elevada e interface em paisagem, adaptável a desktop e celular. Inspeção e mochila abrem em janela central. O feedback combina elementos visuais com rótulos breves.
- A mochila usa seleção por clique ou toque. O encaixe na bancada do nível 1 segue a seção Interação de encaixe e retirada. Objetos que mudam de estado ou de posição precisam de arte separada. Hotspots podem tornar objetos fixos clicáveis.
- O protótipo encerra cada fase com consequência visível, acesso ao mapa e opção de avançar quando aplicável. GAME_DESIGN.md §8 define este recorte sem estrelas ou pontuação.

### Capacidade da mochila · Aprovada para o protótipo em 30/11/2026

A mochila tem **quatro espaços**, com um objeto por espaço, nas duas fases deste primeiro protótipo. No nível 1, comporta o frasco e as duas peças durante as correções. No nível 3, comporta os dois frascos de cada atendimento em uma única viagem. O limite fica configurável para ajustes após o teste. Esta decisão vale para o recorte do protótipo. A capacidade do jogo completo será avaliada com seu fluxo de objetos.

Referências gerais — GAME_DESIGN.md §5 e ART_GUIDE.md §11.4.

## Entrada, salto do tutorial e retomada · Aprovados em 30/11/2026

- **Pular tutorial** abre diretamente o mapa de níveis.
- O salto não conclui o nível 1. Pelo mapa, o jogador pode escolher qualquer uma das duas fases do protótipo.
- O protótipo começa pelo mapa a cada nova sessão. Cada entrada em uma fase usa o estado inicial definido para ela.
- O andamento da fase fica no estado da sessão em execução. O protótipo não oferece retomada automática do ponto onde o jogador parou após fechar e abrir o jogo.
- A proposta de pular diretamente para a segunda rodada com frasco e peças preparados foi descartada.

Referências gerais — GAME_DESIGN.md §5 e HISTORIA.md, Premissa e estrutura.

Esclarecimento registrado em 30/11/2026 — CLAUDE.md §2 prevê localStorage com tolerância a falhas, e §10 sugere um módulo de armazenamento. O documento também previa salvamento de estrelas no aparelho. Essas previsões não especificam retomada automática do nível ao reabrir o jogo. O autor aceita localStorage se já previsto, sem ampliar agora o planejamento além do guia. Para este recorte, continua valendo o fluxo aprovado de Pular tutorial para o mapa. Uma mudança de destino ou retomada persistente permanece fora das decisões atuais.

## Encerramento e navegação · Aprovados em 30/11/2026

| Fase concluída | Retorno e ações |
| --- | --- |
| Nível 1 | Confirmação do mentor, **Próxima fase** e **Voltar ao mapa**. Próxima fase abre diretamente o nível 3. |
| Nível 3 | Confirmação do mentor e **Voltar ao mapa**. Pelo mapa, o jogador pode abrir qualquer uma das duas fases novamente. |

As duas fases reutilizam a mesma tela de encerramento, com texto e botões definidos nos dados da fase. Cada nova entrada usa o estado inicial já definido. Referência geral — GAME_DESIGN.md §8.

## Arte do primeiro teste jogável · Direção aprovada em 30/11/2026

O primeiro protótipo usa cenários e objetos provisórios, seguindo a direção do ART_GUIDE.md e mantendo os itens móveis separados. O objetivo desta etapa é observar o fluxo do jogo, as interações e o funcionamento conjunto das telas.

Na segunda versão, o autor pretende revisar e produzir imagem por imagem, orientando o resultado com suas próprias preferências. As imagens provisórias serão tratadas como substituíveis, com referências nos dados e integração que permita trocar os arquivos preservando as interações.

O assistente prepara a lista mínima de imagens e as instruções de geração a partir das decisões do guia. A geração de ilustrações depende da ferramenta de imagens disponível na sessão. O agente de desenvolvimento integra os arquivos, posiciona objetos e hotspots e implementa a interface e os estados definidos. O autor não precisa escrever prompts individuais para a arte provisória.

Referências gerais — ART_GUIDE.md §§6, 14–16 e diretriz Reaproveitamento e manutenção deste guia.

## Base técnica

Página estática independente com HTML, CSS e JavaScript em módulos ES. Sem backend ou engine. Usar caminhos relativos e servidor HTTP local para carregar módulos e JSON. Separar conteúdo em JSON, lógica do jogo e interface. Manter o estado serializável. Qualquer uso de localStorage deve tolerar falha. Testar com mouse e toque. A arquitetura sugerida e os nomes de pastas estão em CLAUDE.md §§2, 6 e 10. Os módulos necessários seguem o recorte acima.

### Reaproveitamento e manutenção · Diretriz aprovada em 30/11/2026

Antes de propor ou implementar uma interação, verificar se ela pode usar comportamentos já definidos. O autor prioriza código modular, enxuto, legível e fácil de manter, com apenas o necessário para o recorte.

- Reutilizar a lógica de seleção, cancelamento, uso de itens, movimentação, botões, inspeção, dicas e retornos quando os comportamentos forem compatíveis.
- Os níveis compartilham o fluxo de preparar, conferir, corrigir e entregar. As regras e mensagens específicas de cada tarefa ficam nos dados do nível.
- Reaproveitar componentes e funções existentes antes de criar outros. Criar especializações apenas quando houver uma diferença real de comportamento.
- Manter regras do jogo, dados e interface separados, conforme CLAUDE.md §§6 e 10. Modularidade deve apoiar responsabilidades claras e evitar duplicação e abstrações desnecessárias.
- Reduzir código preservando clareza e correção, sem compactar a escrita para diminuir linhas.
- A conferência e entrega das bandejas foram aprovadas em seção própria e seguem essa diretriz de reaproveitamento.

## Consolidação para implementação · Concluída por delegação em 30/11/2026

O desenho jogável do recorte está pronto para implementação. As fichas abaixo organizam as decisões aprovadas e completam detalhes operacionais sob a autonomia concedida. Os IDs são convenções técnicas para dados e referências de arte. O conteúdo e os comportamentos das seções anteriores continuam aplicáveis.

### Compatibilidade entre documentos

| Referência | Aplicação neste protótipo |
| --- | --- |
| HISTORIA.md, Premissa e estrutura, §§1 e 3 | Aprendiz, mentor, bancada e dois atendimentos. A escolha das duas fases está fechada neste guia. |
| GAME_DESIGN.md §§2–5 e 8 | Loop, mochila, teste, correção e entrega. A ajuda usa somente o botão Dica e a mochila tem quatro espaços. |
| CIENCIA_E_MITOS.md, Público e foco e Nível 3 | Modelos simbólicos e exemplos científicos. O par inicialmente em aberto é fechado abaixo para o teste interno. |
| ART_GUIDE.md §§6, 10–15 | Cenário 2D, objetos móveis separados, inspeção central, mochila central e personagens por eventos. |
| CLAUDE.md §§2, 6, 9 e 10 | HTML, CSS, JavaScript modular, dados separados, estado serializável e tolerância a falhas de armazenamento. |
| Disposições antigas de CLAUDE.md §§3–5 | O recorte específico usa seleção e Usar, mapa livre e duas fases. Estrelas, contagem regressiva, surto e três faixas pertencem ao planejamento amplo e ficam fora deste teste. |

Para implementar as duas fases, aplicar as especificações concretas deste guia nos pontos em que ele registra atualização aprovada. Os outros Markdown mantêm o planejamento do jogo completo. Esta consolidação atualiza somente GUIA_PROTOTIPO.md.

### Estado inicial e regras compartilhadas

- Cada entrada pelo mapa ou por Próxima fase inicia a fase desde o começo, com mochila vazia, nenhuma seleção e conferência pendente. O nível 3 começa no atendimento 1, na sala de atendimento.
- Um objeto físico tem uma única localização de cada vez. Pode estar no cenário, mochila, suporte, bandeja, montagem ou entregue. Selecionar um objeto não muda sua localização.
- Todo uso verifica origem e destino antes de alterar o estado. Uso recusado mantém os objetos. Repetir clique em Guardar, testar ou entregar durante uma transição não duplica objetos ou entregas.
- Apenas um objeto fica selecionado para uso. Abrir mochila ou inspeção e atravessar uma porta limpa essa seleção. A inspeção mantém a sala e a organização das bancadas.
- No cenário, clicar em uma área vazia cancela a seleção. Clicar em um alvo incompatível mostra “Esse objeto não pode ser usado aqui.” e mantém o item disponível. Selecionar outro item troca a seleção.
- Ações que alteram a montagem ou a distribuição nas bandejas invalidam a aprovação anterior. Abrir inspeções, consultar dicas e mudar de sala preservam a aprovação, pois mantêm os objetos nas mesmas posições.
- O resultado do leitor continua visível até o próximo teste. Quando o objeto muda, uma legenda “Resultado do último teste” identifica a comparação anterior. A entrega considera a montagem atual.
- Guardar é mostrado apenas para itens coletáveis presentes. Com a mochila cheia, o objeto fica na origem e aparece “A mochila está cheia.” O fluxo aprovado comporta todos os itens necessários.
- As janelas têm botão Fechar. Fechar uma janela limpa a seleção de uso, preservando objetos. O avanço de falas usa Continuar. As animações são breves e os estados finais também funcionam com movimento reduzido.
- Botão Mapa durante a fase abre confirmação “Voltar ao mapa? Ao entrar novamente, a fase começa do início.” com Voltar ao mapa e Continuar jogando. Esse botão reutiliza a navegação do encerramento.
- A ajuda usa a mesma janela de texto da inspeção, com orientação da etapa atual. Fechar e reabrir repete a dica dessa etapa.

### Ficha de objetos do nível 1

| ID | Objeto e posição | Estados | Ações e destino |
| --- | --- | --- | --- |
| l1_gaveta | Gaveta abaixo da bancada, à esquerda | Fechada ou aberta | Clique abre. Com aberta, clique na frente da gaveta fecha. Itens independentes aparecem apenas quando aberta e presentes. |
| l1_frasco | Frasco de treino, dentro da gaveta | Na gaveta, na mochila, no suporte vazio ou montado, em teste, entregue | Inspecionar e Guardar. Na mochila, Usar e clicar no suporte. No suporte, clique seleciona para o leitor. |
| l1_peca_circulo | Peça com círculo, na gaveta | Na gaveta, mochila ou encaixada | Inspecionar, Guardar e Usar no frasco vazio. Retirar peça a devolve à mochila. |
| l1_peca_estrela | Peça com estrela, no segundo lugar da gaveta | Indisponível, na gaveta, mochila ou encaixada | Surge após a retirada na transição de rodada. Usa os mesmos comportamentos da peça com círculo. |
| l1_suporte | Suporte no centro da bancada | Vazio ou ocupado pelo frasco | Recebe o frasco vazio. Mantém visível o botão Retirar peça quando houver componente encaixado. |
| l1_pedido | Cartão acima do suporte | Rodada círculo ou rodada estrela | Marca e instrução ficam visíveis. Clique abre inspeção para ampliar o mesmo pedido. |
| l1_leitor | Leitor à direita do suporte | Pronto, testando, vazio, divergente ou correspondente | Recebe o frasco selecionado, confere e devolve ao suporte. Painel mostra as duas marcas e a mensagem. |
| l1_mentor | Retrato de evento | Oculto ou em fala | Introdução, orientação inicial, transição e confirmação de entrega. Nome exibido “Mentor”. |

A montagem preserva a identidade do frasco e referencia a peça encaixada. O frasco montado é representado visualmente por duas camadas. A retirada move a mesma peça de volta à mochila. Entregar transfere o frasco e sua peça para o estado entregue.

### Sequência de estados do nível 1

| Etapa | Situação e avanço |
| --- | --- |
| l1_inicio | Mentor apresenta o treino. Pular tutorial abre o mapa. Continuar abre a bancada com cartão círculo, frasco e peça com círculo na gaveta. |
| l1_guiada | Destaques acompanham a próxima ação necessária — gaveta, inspeção/coleta dos dois itens, mochila, frasco/Usar/suporte, peça/Usar/frasco e frasco/leitor. A criança pode consultar e corrigir sem perder itens. |
| l1_transicao | Primeiro resultado correto retorna o frasco ao suporte e abre a fala de troca de pedido. Após Continuar, destaca Retirar peça. Retirar devolve círculo à mochila, muda cartão para estrela, limpa o resultado da rodada anterior e disponibiliza estrela na gaveta. |
| l1_livre | Frasco vazio no suporte. Círculo disponível na mochila e estrela na gaveta. A criança inspeciona, coleta, escolhe, monta e testa. |
| l1_aprovada | Teste de estrela libera Entregar ao mentor. Alteração da montagem retorna à etapa livre. |
| l1_concluida | Entrega remove o frasco do suporte, encerra interações da tarefa e abre a confirmação, seguida da tela de encerramento. |

### Matriz de ações da bancada do nível 1

| Ação | Condição | Consequência e retorno |
| --- | --- | --- |
| Frasco no suporte | Suporte vazio e frasco na mochila | Move ao suporte. “Frasco no suporte.” |
| Peça no frasco | Frasco vazio no suporte | Move a peça da mochila para o frasco. “Peça encaixada. Leve o frasco ao leitor.” |
| Peça no suporte vazio | Frasco ausente | Mantém peça. “Coloque primeiro o frasco no suporte.” |
| Peça no frasco ocupado | Já existe peça encaixada | Mantém ambas. “Retire a peça do frasco antes de colocar outra.” Realce breve em Retirar peça. |
| Frasco vazio no leitor | Frasco selecionado | Testa e devolve. “O frasco está vazio. Encaixe uma peça antes de testar.” |
| Frasco com marca diferente | Teste concluído | Devolve e compara marcas. No segundo pedido, “O pedido tem uma estrela. Seu frasco ficou com um círculo.” |
| Frasco com marca correspondente | Teste concluído | Devolve e mostra “Seu frasco corresponde ao pedido!” Na rodada 1 inicia transição. Na rodada 2 libera entrega. |
| Retirar peça | Frasco no suporte e peça encaixada | Devolve peça à mochila, mantém frasco e invalida conferência. |
| Entregar ao mentor | Rodada 2 e montagem atual aprovada | Transfere frasco e peça, uma única vez, e conclui a fase. |

### Textos e dicas do nível 1

| Evento ou objeto | Texto |
| --- | --- |
| Introdução | “Bem-vindo! Vamos treinar com um frasco e peças de demonstração. Abra a gaveta para começar.” |
| Gaveta | “Aqui ficam os materiais de treino.” |
| Suporte | “Segura o frasco durante a montagem.” |
| Leitor | “Compara a marca do frasco com a marca do pedido.” |
| Transição | “Agora vamos trocar o pedido. Retire a peça e escolha a que combina com o novo cartão.” |
| Entrega | “Você conferiu o pedido e entregou o frasco certo. Vamos ao próximo trabalho!” |
| Dica de coleta | “Abra a gaveta, toque em um objeto e escolha Guardar na mochila.” |
| Dica de colocação | “Na mochila, escolha o frasco e toque em Usar. Depois toque no suporte.” |
| Dica de montagem | “Compare a marca da peça com a do cartão. Use a peça no frasco.” |
| Dica de teste | “Toque no frasco e depois na entrada do leitor.” |
| Dica de correção | “Use Retirar peça para trocar a marca. Depois teste novamente.” |
| Dica de entrega | “O frasco foi conferido. Toque em Entregar ao mentor.” |

Os textos de inspeção do frasco e das peças permanecem os já registrados na seção própria. O destaque guiado usa a mesma indicação visual da seleção com intensidade ajustada. O botão Dica permanece manual.

### Conteúdo dos atendimentos do nível 3

Escolhas fechadas por delegação e conferidas documentalmente em 30/11/2026. A conferência documental fecha a pendência do exemplo para o teste interno. A revisão especializada para publicação é uma etapa posterior.

| Campo | Atendimento 1 | Atendimento 2 |
| --- | --- | --- |
| Identificador | l3_atendimento_1 | l3_atendimento_2 |
| Personagem da ficha | Bebê fictício de 2 meses | Criança fictícia de 12 meses |
| Situação da ficha | Primeiras doses dos dois produtos selecionados, indicadas pela equipe | Rotina, com as duas vacinas indicadas e pendentes, sem doses recentes que interfiram no exercício e sem emergência epidemiológica |
| Frascos | Pentavalente e pólio inativada (VIP) | Febre amarela e tríplice viral |
| Bandejas | Hoje | Hoje e Próxima visita |
| Validação | Os dois frascos em Hoje | Um frasco em cada bandeja, aceitando ambas as ordens |
| Intervalo no quadro | Mesma visita, doses separadas | Retorno após 30 dias, representado pelo destino Próxima visita |

A ordem do atendimento 2 é uma liberdade do modelo didático. O cenário foi construído sem condição que priorize um dos produtos. O jogo aceita as duas distribuições e adapta o resumo da entrega. A regra verificada é a separação das visitas. O planejamento real depende da avaliação da equipe de vacinação.

O primeiro atendimento é um recorte de dois produtos de uma visita. A ficha traz a nota “Estamos organizando dois frascos deste atendimento.”, evitando apresentar um calendário completo. Os frascos são materiais de treino, com rótulos escritos pela interface. O jogador organiza as bandejas e entrega um planejamento simbólico. Os frascos permanecem fechados.

Na arte, usar o mesmo modelo de frasco de treino para os quatro produtos. Identificar por nome completo e abreviação, com faixas de cor auxiliares. Círculo e estrela pertencem ao treino do nível 1. Rótulos do nível 3 identificam as vacinas pelo nome.

### Fundamentação científica dos exemplos

A instrução normativa do PNI de 2026 lista pentavalente e VIP aos 2 meses e permite sua administração simultânea. Para febre amarela e tríplice viral em menores de 2 anos, a orientação de rotina é separar por 30 dias, com exceções epidemiológicas. A explicação da resposta menor já consta em CIENCIA_E_MITOS.md, Nível 3. A organização do exercício usa essas condições específicas.

Fontes consultadas em 30/11/2026, com referências para revisão de conteúdo.

- Ministério da Saúde, Instrução normativa do calendário nacional de vacinação 2026, seções 5 e 6 e Quadro 5 na seção da vacina febre amarela, páginas impressas 13–16 e 35. [Documento oficial](https://www.gov.br/saude/pt-br/vacinacao/publicacoes/instrucao-normativa-que-instrui-o-calendario-nacional-de-vacinacao-2026.pdf)
- Ministério da Saúde, orientação sobre aplicação de várias vacinas. [Pergunta frequente do PNI](https://www.gov.br/saude/pt-br/composicao/svsa/pni/faq/faq/vacinas/aplicar-mais-de-uma-vacina)
- Referência interna de objetivos, simplificações e explicação do segundo caso. CIENCIA_E_MITOS.md, Público e foco e Nível 3.

### Ficha de objetos do nível 3

| ID | Objeto e posição | Estados | Ações e destino |
| --- | --- | --- | --- |
| l3_pedido | Cartão na bancada de atendimento | Pedido 1 ou 2 | Inspeção do objetivo atual e nomes dos dois frascos. |
| l3_caderneta | Caderneta ao lado do cartão | Atendimento 1 ou 2 | Inspeção da idade e situação fictícia. Atualiza após a entrega. |
| l3_quadro | Quadro na parede da sala de atendimento | Orientação do pedido ativo | Inspeção da regra e resumo visual. |
| l3_hoje | Bandeja à esquerda | Zero, um ou dois frascos | Recebe item selecionado. Seleção direta de frasco nela permite mover para outra bandeja. |
| l3_proxima | Bandeja à direita | Oculta no pedido 1, zero, um ou dois frascos no pedido 2 | Mesmo componente e interações de Hoje. Legenda adicional “Retorno após 30 dias” no pedido 2. |
| l3_material_1 | Primeiro lugar da prateleira na sala de materiais | Ocupado ou vazio | Frasco pentavalente no pedido 1, febre amarela no pedido 2. Inspeção e Guardar. |
| l3_material_2 | Segundo lugar da prateleira | Ocupado ou vazio | Frasco VIP no pedido 1, tríplice viral no pedido 2. Mesmas ações. |
| l3_frasco_penta | Frasco de treino, pedido 1 | Prateleira, mochila, bandeja ou entregue | Usar em Hoje. |
| l3_frasco_vip | Frasco de treino, pedido 1 | Prateleira, mochila, bandeja ou entregue | Usar em Hoje. |
| l3_frasco_fa | Frasco de treino, pedido 2 | Prateleira, mochila, bandeja ou entregue | Usar em Hoje ou Próxima visita, mover entre elas. |
| l3_frasco_scr | Frasco de treino, pedido 2 | Prateleira, mochila, bandeja ou entregue | Mesmas ações do frasco de febre amarela. |
| l3_porta_atendimento | Porta da sala de atendimento | Disponível | Clique atravessa para materiais, preservando objetos e tarefa. |
| l3_porta_materiais | Porta da sala de materiais | Disponível | Clique retorna ao atendimento. |
| l3_balcao | Área da bancada de atendimento | Conferência pendente ou aprovada | Botões Conferir atendimento e, quando aprovado, Entregar atendimento. |

Pedido, caderneta, quadro, portas e bandejas são fixos. O suporte/bandeja guarda itens usados no cenário. Para recuperar um frasco colocado, selecionar o frasco e usar a ação contextual **Guardar na mochila**, reutilizando a coleta. Na sala de materiais, selecionar um frasco na mochila e usar seu lugar de origem o devolve à prateleira. No nível 1, a mesma recuperação do frasco no suporte fica disponível após a rodada guiada. Se estiver montado, Retirar peça libera sua recuperação como frasco vazio. Os destinos de devolução usam os mesmos IDs de origem.

A recuperação é uma ação auxiliar visível ao selecionar o objeto. Clicar na outra bandeja mantém a movimentação direta aprovada. Essa solução completa a regra de recuperar itens essenciais e usa as ações existentes de guardar, selecionar e usar.

### Sequência de estados do nível 3

| Etapa | Situação e avanço |
| --- | --- |
| l3_inicio | Mentor apresenta tarefa e dois nomes do primeiro pedido. Mochila vazia, duas salas acessíveis, Hoje vazia e Próxima visita oculta. |
| l3_pedido_1 | Consultar, buscar dois frascos e usar em Hoje. Permitir consultas e travessias livres. |
| l3_conferido_1 | Exatamente os dois frascos em Hoje libera entrega. Mudança de posição invalida aprovação. |
| l3_transicao | Entrega transfere os dois objetos ao estado entregue, esvazia bancada e inicia pedido 2. Atualiza pedido, caderneta e quadro, exibe Próxima visita e repõe os dois lugares da prateleira com os novos frascos. |
| l3_pedido_2 | Coletar e distribuir febre amarela e tríplice viral, com uma em cada bandeja. Aceitar ambas as ordens. |
| l3_conferido_2 | As duas vacinas presentes, uma por bandeja, libera entrega. Alteração invalida aprovação. |
| l3_concluido | Entrega resume o plano Hoje/Próxima visita, remove os frascos e encerra a fase. |

O pedido muda em uma única transição de estado. A entrega depende da presença física dos dois frascos nas bandejas, portanto não deixa sobras do atendimento anterior na mochila. Itens futuros aparecem somente com seu pedido ativo.

### Retornos da conferência do nível 3

| Situação | Retorno e estado |
| --- | --- |
| Duas bandejas vazias | “Busque os dois frascos do pedido na sala de materiais.” |
| Um frasco ausente das bandejas | “Falta colocar [nome] na bancada.” Se estiver na mochila, acrescentar “Ele está na sua mochila.” Se na prateleira, “Ele está na sala de materiais.” |
| Pedido 1 correto | “Os dois frascos estão organizados para hoje. Pode entregar.” |
| Pedido 2 com ambos em Hoje | Destacar os dois como grupo. “Neste atendimento, organize uma vacina para cada visita. Mova um dos frascos para Próxima visita.” |
| Pedido 2 com ambos em Próxima visita | “Uma das vacinas pode ficar para hoje. Mova um dos frascos para Hoje.” |
| Pedido 2 separado | “Uma vacina em cada visita. O retorno deste caso está planejado após 30 dias. Pode entregar.” |
| Uso em alvo incompatível | “Esse frasco não pode ser usado aqui.” Mantém item disponível. |
| Frasco selecionado e mesma bandeja | Mantém posição e encerra seleção. |
| Conferência seguida de alteração | Remove aprovação e botão de entrega. “Organização alterada. Confira novamente antes de entregar.” |

Quando ambos estiverem no mesmo destino no pedido 2, a criança pode escolher qual mover. O destaque conjunto evita apresentar uma das duas ordens válidas como erro. Os motivos científicos são mostrados no quadro e no retorno ampliado descritos abaixo.

### Textos de consulta, falas e dicas do nível 3

| Uso | Texto |
| --- | --- |
| Introdução | “Vamos organizar dois atendimentos com frascos de treino. Veja o pedido e a caderneta. Os materiais ficam na sala ao lado.” |
| Pedido 1 | “Organize pentavalente e pólio inativada para este atendimento.” |
| Caderneta 1 | “Bebê de 2 meses. A equipe indicou as primeiras doses de pentavalente e pólio inativada. Estamos organizando dois frascos deste atendimento.” |
| Quadro 1 | “As duas vacinas deste pedido podem ser dadas na mesma visita, em doses separadas. Seguir as combinações recomendadas permite vacinar sem sobrecarregar as defesas.” |
| Entrega 1 | “Primeiro atendimento organizado. Agora vamos preparar outro caso. Consulte a nova caderneta e o quadro.” |
| Pedido 2 | “Organize febre amarela e tríplice viral entre Hoje e Próxima visita. Consulte a orientação deste caso.” |
| Caderneta 2 | “Criança de 12 meses. As duas vacinas do pedido estão pendentes e foram indicadas pela equipe. Este é um atendimento de rotina.” |
| Quadro 2 | “Para esta criança, vamos separar as duas vacinas por 30 dias. Dadas juntas nessa idade, a resposta das defesas pode ser menor. Coloque uma em cada visita.” |
| Complemento do quadro 2 | “Essa orientação depende da idade e da situação. A equipe de vacinação avalia as exceções.” |
| Retorno ampliado do erro no pedido 2 | Reutilizar o texto do quadro 2, junto ao retorno de movimentação indicado na tabela anterior. |
| Inspeção pentavalente | “Frasco de treino da vacina pentavalente. Use o nome do rótulo para localizar este item no pedido.” |
| Inspeção VIP | “Frasco de treino da vacina pólio inativada, também chamada VIP. Compare o nome com o pedido.” |
| Inspeção febre amarela | “Frasco de treino da vacina contra febre amarela. Consulte o quadro para organizar este atendimento.” |
| Inspeção tríplice viral | “Frasco de treino da vacina tríplice viral. Consulte o quadro para organizar este atendimento.” |
| Dica com itens na prateleira | “Vá à sala de materiais. Toque nos frascos do pedido e guarde-os na mochila.” |
| Dica com frascos na mochila | “Escolha um frasco na mochila, toque em Usar e depois na bandeja.” |
| Dica do pedido 2 | “O quadro explica a separação das visitas. Para mudar um frasco de lugar, toque nele e depois na outra bandeja.” |
| Dica de conferência | “Toque em Conferir atendimento para revisar a organização.” |
| Dica após acerto | “Tudo conferido. Toque em Entregar atendimento.” |
| Encerramento | “Você organizou os dois atendimentos. Algumas vacinas podem ficar na mesma visita. Outras situações pedem intervalo. A orientação de cada caso ajuda a decidir.” |

Antes do encerramento do pedido 2, o resumo mostra “Hoje — [nome]” e “Próxima visita — [outro nome], após 30 dias”, conforme a escolha válida do jogador. A entrega é simbólica, com a equipe assumindo o atendimento e o agendamento.

### Layout e hotspots de referência

A arte usa a composição de referência 16:9 do ART_GUIDE.md §14. As posições abaixo são centros aproximados, em porcentagem da área visível da cena, para orientar a arte provisória. Ajustar os retângulos de clique ao objeto e manter área confortável de toque. Conforme o feedback do primeiro teste, a cena preenche a janela: o fundo mantém a proporção com recorte, e os objetos independentes se adaptam à área visível, preservando todos os alvos essenciais.

| Cena | Elementos e centros de referência |
| --- | --- |
| l1_bancada | Gaveta 22%/72%, cartão 47%/30%, suporte 47%/62%, leitor 76%/57%. Interior da gaveta expõe frasco e peças em posições próprias. |
| l3_atendimento | Porta 12%/45%, quadro 49%/23%, pedido 31%/47%, caderneta 43%/47%, Hoje 48%/68%, Próxima visita 73%/68%. Botões de conferência e entrega abaixo das bandejas. |
| l3_materiais | Porta de retorno 12%/45%, lugar 1 da prateleira 48%/51%, lugar 2 68%/51%. Placas de origem identificam o nome do frasco ativo. |

Mochila, Dica e Mapa ocupam a interface de acesso constante. O painel de diálogo ocupa temporariamente a faixa inferior e avança manualmente. As janelas centrais podem cobrir parte da cena e preservam seu estado ao fechar. A arte deixa áreas livres para os controles.

### Lista mínima de arte provisória

| ID de arte | Quantidade de arquivos | Uso e preparação |
| --- | --- | --- |
| bg_l1_bancada | 1 | Fundo 1920×1080 de bancada com área de gaveta livre, suporte, cartão e leitor reservados para camadas. |
| bg_l3_atendimento | 1 | Fundo 1920×1080 com bancada, parede para quadro e porta. Reservar áreas dos objetos fixos e bandejas. |
| bg_l3_materiais | 1 | Fundo 1920×1080 com prateleira para dois frascos e porta de retorno. |
| gaveta_fechada e gaveta_aberta | 2 | Camadas com alfa, mesmo tamanho e posição. Interior aberto sem os itens coletáveis pintados. |
| frasco_treino_base | 1 | Frasco vazio com alfa, reutilizado nos dois níveis. No nível 1 a região transparente acomoda a camada da peça. No nível 3 recebe rótulo da interface. |
| peca_treino_base | 1 | Peça com alfa, formato compartilhado. Círculo e estrela são aplicados como marca gráfica na interface. |
| suporte_base | 1 | Camada com alfa, aceita frasco vazio ou montagem por sobreposição. |
| leitor_base | 1 | Camada com alfa, abertura de entrada e área de painel livres para resultado em HTML. |
| bandeja_base | 1 | Camada com alfa, reutilizada nas duas bandejas e nos dois atendimentos. Dois lugares para frascos. |
| caderneta_base | 1 | Camada com alfa, usada na bancada e na inspeção. Texto separado da imagem. |
| cartao_base | 1 | Cartão com alfa, compartilhado entre pedido do nível 1 e pedidos do nível 3. |
| quadro_base | 1 | Quadro com alfa, reutilizado nos dois pedidos. Conteúdo textual e miniaturas sobrepostos pela interface. |
| mentor_provisorio | 1 | Retrato com alfa, do peito para cima, expressão neutra, sem nome definitivo. Mesmo retrato em todas as falas. |

Total inicial — **14 arquivos de ilustração**. Portas, prateleiras e móveis fixos podem integrar os fundos. A troca de sala é acionada por hotspot sobre a porta. Inventário, mapa com dois níveis, painéis, seleções, marcadores, textos, círculo e estrela são elementos da interface. A composição dos frascos montados usa camadas existentes.

Fundos em WebP, objetos e retrato em PNG ou WebP com alfa. Referência de produção para objetos — até 768 px no maior lado e recorte justo, ajustado ao uso real. Guardar resolução suficiente para inspeção e otimizar antes da integração. Reutilizar o mesmo arquivo na miniatura e na inspeção. O resultado científico depende dos dados e dos textos, preservando a possibilidade de substituir a imagem depois.

A geração parte do prompt-base do ART_GUIDE.md §18, complementado por esta tabela, estados e layout. Gerar primeiro os três fundos, depois os objetos tomando os fundos como referência. Conferir transparência, escala e encaixe no cenário. O lote provisório pode ser produzido sem revisão individual de estilo nesta etapa, conforme autonomia concedida.

### Preparação do ambiente e imagens

Quando configurar o Codex, ajudar o autor a verificar as ferramentas disponíveis para geração e edição de imagens, instalar ou habilitar o necessário e organizar a integração dos arquivos. A capacidade de gerar depende da ferramenta disponível na sessão. A implementação usa caminhos relativos e mantém um mapa de IDs de arte para arquivos, permitindo substituição posterior.

### Organização mínima do desenvolvimento

Reutilizar o que existir no repositório. Em projeto novo, começar com dados das duas fases, um estado central, lógica de ações e validação, renderização da cena e componentes compartilhados de inspeção, mochila, diálogo e encerramento. Separar arquivos apenas quando houver responsabilidade clara. Evitar criar um módulo para cada botão ou objeto.

As regras específicas são a correspondência de marca no nível 1, os dois frascos em Hoje no pedido 1 e um frasco por visita no pedido 2. Compartilhar seleção, localização dos objetos, transições de tarefa, invalidação de aprovação, retornos e entrega. Textos e IDs ficam nos dados.

Implementar primeiro o fluxo completo do nível 1. Aplicar os componentes no nível 3 e verificar transporte, bandejas e atualização dos pedidos. Integrar a arte provisória e testar mouse, toque e legibilidade. A realização dessas etapas pertence ao desenvolvimento posterior.

### Conferência de aceitação do protótipo

- Entrada pelo mapa e Pular tutorial funcionam com os estados iniciais descritos.
- Rodada guiada pode ser concluída, retirada é praticada e rodada livre exige a estrela.
- Frasco vazio, peça divergente e segunda peça em frasco ocupado produzem os retornos previstos e permitem recuperação.
- Consultar mochila mostra detalhes, Usar seleciona para o cenário e clicar fora cancela.
- Alteração após aprovação exige nova conferência em ambas as fases. Resultado antigo é identificado como anterior.
- Nível 3 funciona ao entrar diretamente pelo mapa, com introdução curta e todas as orientações acessíveis.
- Frascos acompanham a criança entre salas. As duas ordens válidas do segundo pedido são aceitas.
- Pedido 2 com ambos na mesma bandeja pode ser corrigido sem refazer a tarefa.
- Primeira entrega atualiza frascos, caderneta, quadro e bandejas conjuntamente. Segunda entrega encerra a fase.
- Repetir cliques ou abrir consultas durante transições preserva objetos e a conclusão única da tarefa.
- Cada fase encerra com consequência visível e navegação correta. O protótipo funciona quando armazenamento local está indisponível.
- Texto, rótulos e alvos permanecem acessíveis em desktop e celular horizontal.

## Situação final e próximos passos

O guia está consolidado para iniciar a preparação do ambiente, a produção de arte provisória e a implementação. As fichas, os critérios dos dois atendimentos, os textos e a lista de arte estão fechados para este teste interno.

Decisões completadas por delegação — par pentavalente/VIP no atendimento 1, aceitação das duas ordens no atendimento 2, recuperação de objetos com ações existentes, IDs, layout de referência, textos, lista de arte e tratamento de transições. Ajustes de tamanho e posicionamento podem ser feitos durante o teste conforme legibilidade e toque.

Permanecem etapas posteriores — produção e conferência dos arquivos de imagem, implementação e teste funcional, revisão especializada de saúde antes de publicação, arte definitiva, identidade definitiva dos personagens e direção de áudio do jogo. O áudio terá planejamento próprio. O fluxo atual pode ser testado por seus retornos visuais e textos.

O livreto citado na apresentação geral permanece uma possibilidade de aprofundamento para a versão posterior. Neste recorte, o quadro contém o conteúdo necessário e seu complemento de contexto.

A conferência documental do par do primeiro atendimento foi concluída para o protótipo. A revisão pela equipe antes da publicação continua registrada. Não há decisão adicional obrigatória do autor para começar o desenvolvimento deste recorte.
