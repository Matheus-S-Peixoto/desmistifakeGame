# Jogo Desmistifake

Protótipo das fases **1 — Primeiro dia** e **3 — Hoje ou na próxima visita?**, em HTML, CSS e JavaScript com módulos ES. Conteúdo, falas e referências de arte ficam em `data/fase1.json` e `data/fase3.json`. As duas fases abrem diretamente pelo mapa; cada entrada recomeça com a mochila vazia.

## Executar no Ubuntu

Na pasta do projeto, com Python 3 instalado:

```bash
cd /home/matheus/codigos/desmistifake
python3 -m http.server 8000 --bind 127.0.0.1
```

Abra **http://127.0.0.1:8000/** no navegador. Pare o servidor com `Ctrl+C`. Não abra `index.html` diretamente pelo gerenciador de arquivos: os módulos e o JSON precisam de HTTP. Não é necessário instalar pacotes npm. Com Node instalado, `npm start` executa o mesmo servidor.

## Jogar

1. Entre em Primeiro dia pelo mapa. O mentor apresenta o tutorial de comandos e os materiais fictícios; **Pular tutorial** volta ao mapa, sem concluir a fase.
2. Abra a gaveta, examine o frasco e a peça e escolha **Guardar na mochila**.
3. Na mochila, clique ou toque num item para consultar. **Usar** fecha a mochila e seleciona o objeto. Use o frasco no suporte e a peça no frasco.
4. Toque no frasco do suporte e depois na entrada do leitor. O resultado aparece na tela do aparelho; tocar nela abre os detalhes. Após a primeira conferência correta, avance as falas e use **Retirar peça**.
5. Compare o novo pedido com as duas peças, monte e confira. A entrega só fica disponível para a montagem atual aprovada.

Uma área vazia ou **Cancelar** cancela o uso sem mover o item. A peça retirada volta à mochila. Na segunda rodada, é possível guardar o frasco vazio do suporte na mochila e devolver os itens à gaveta. **Dica** orienta a etapa atual. Voltar ao mapa pede confirmação; cada entrada recomeça com a mochila vazia. A mochila mantém os itens em espaços fixos: usar ou devolver deixa um buraco, e a próxima coleta ocupa o primeiro espaço livre. O jogo não usa armazenamento local.

A bancada preenche a janela. O fundo mantém sua proporção e recorta as bordas conforme a tela; os objetos são posicionados na área visível. Mapa, Dica e Mochila ficam sobre o cenário, no canto inferior direito; mensagens e seleção ficam no canto inferior esquerdo.

### Fase 3

O médico contextualiza a atividade e comenta o raciocínio ao final. Ajude **Lia, de 12 meses**, a organizar quatro proteções já indicadas pela equipe: Gripe, Poliomielite, Sarampo e Febre amarela. Leia a **Ficha**, busque os quatro frascos entre seis opções e consulte as duas páginas do **Caderno** para decidir quais ficam em Hoje e Próxima visita. A ficha não entrega a distribuição pronta.

Toque numa bandeja para abrir a mochila com aquele destino; selecione o frasco e toque em **Usar** para colocá-lo diretamente. Fechar cancela sem mover nada. O mesmo fluxo funciona no suporte da fase 1. O botão Mochila mantém o uso manual anterior.

Cada bandeja tem três encaixes e aceita três frascos. Um quarto frasco permanece com o jogador se a bandeja estiver cheia. Superfície e rótulo da bandeja são clicáveis; tocar num frasco colocado seleciona esse objeto para mover ou guardar. Frascos errados podem ser recuperados e devolvidos ao seu lugar. Mudar a organização aprovada exige nova conferência. Conferir plano e Entregar plano permanecem visíveis mesmo com um frasco selecionado. A entrega fica habilitada após aprovação, também na própria janela de conferência. As ações da conferência ficam sempre visíveis; só os detalhes do resultado rolam. Uma única entrega conclui o plano e mostra os quatro destinos no resumo.

Os rótulos escalam junto com a imagem do frasco, com texto e coordenadas nos dados. As bandejas de três posições mantêm sua proporção, e os frascos usam tamanho intermediário com áreas de seleção separadas. O caderno usa a mesma janela escura das outras interfaces, com páginas selecionáveis; os objetos ficam apoiados mais para dentro da mesa. A gaveta aberta avança um pouco para baixo.

A interface tem um template persistente, independente das cenas. Mapa, Dica e Mochila mantêm suas posições nas duas fases. As imagens da fase 1 são preservadas.

Na primeira montagem com círculo, balões apontam cada próximo clique, inclusive dentro da mochila. Eles terminam antes do pedido da estrela. Consultas como caderno, fichas e mochila também fecham ao clicar ou tocar fora da janela. Dentro da mochila, selecione um objeto e use **Devolver item** para retorná-lo à gaveta ou prateleira de origem; a janela permanece aberta e os outros itens mantêm seus espaços.

## Organização

- `src/game.js`: estado serializável, ações compartilhadas e regras da fase 1.
- `src/state.js`: transferência física de objetos e invalidação de aprovação compartilhadas.
- `src/phase3.js`: regras puras dos atendimentos, destinos e conferências.
- `src/scene3.js`: composição das duas salas; usa as mesmas janelas e mochila.
- `src/interface.js`: template persistente de HUD, mochila e diálogos.
- `src/ui.js`: adapta os dados e o estado para a interface e compõe cenas, mapa e encerramento.
- `src/main.js`: carregamento e coordenação do teste breve no leitor.
- `styles/main.css`: cenas, mapa, fontes locais e movimento reduzido.
- `styles/interface.css`: aparência e posicionamento comuns da interface responsiva.
- `styles/phase3.css`: objetos e salas da fase 3.
- `data/fase1.json` e `data/fase3.json`: textos, objetos, casos, caderno, fontes, posições e referências de arte.
- `assets/`: fundo aprovado, oito ilustrações provisórias com transparência, fontes e licenças. Os PNGs preservam a resolução de produção; `artFrames` enquadra as margens. Os prompts estão em `assets/producao.json`.

## Testes de regras

Com Node.js moderno:

```bash
npm test
```

São **42 testes de regras**: 12 da fase 1 e 30 da fase 3. Cobrem o fluxo completo, uso direto pela mochila vinculada ao destino, cancelamento, erro e correção, aprovação invalidada, recuperação e devolução, coleta/entrega repetidas, callbacks antigos, capacidade, reinício e serialização. A fase 3 verifica todas as 16 distribuições de quatro frascos entre duas bandejas e aceita somente as duas soluções do caso. Inclui sequências de 3.000 e 4.000 ações para conferir os invariantes. Não há dependências de teste no projeto.

A interface é compartilhada e persistente entre fases. A versão de Lia foi percorrida no Chromium em 1440×900, 844×390, 667×375, 2560×1080 e 1280×1024 com mouse e toque simulado, sem erros JavaScript ou carregamentos com falha. A fase 1 também foi percorrida novamente em 1440×900, 844×390 e 667×375. Foram conferidos os limites dos textos no papel dos frascos, cliques reais no centro das bandejas ocupadas, seleção individual e entrega visível sem rolagem. A verificação inclui a abertura da mochila pelo suporte e pelas bandejas, três frascos por bandeja e recusa do quarto, consulta ao caderno, ambas as soluções, recuperação, nova conferência e entrega única.

O protótipo prioriza celular horizontal e desktop. Toque em aparelho físico, outros navegadores e teste pedagógico com crianças continuam pendentes. A arte é provisória e a revisão especializada de saúde anterior à publicação permanece prevista no planejamento. Os prompts da fase 3 estão em `assets/producao-fase3.json`.

Verificação de 01/12/2026: os 42 testes de regras passaram. No Chromium em 1440×900, 844×390 e 667×375, foi percorrido o tutorial pelos alvos indicados nos balões, seguido da montagem livre da estrela e entrega. Foram conferidos os limites dos balões, devolução e nova coleta, e fechamento externo de caderno, ficha e mochila sem fechamento ao clicar no conteúdo. Com toque simulado nas mesmas resoluções, foi conferida a devolução à prateleira pela mochila na sala de atendimento, nova coleta e conclusão do plano da fase 3. Sem erros de JavaScript nesses percursos.

Último ajuste pontual: o leitor mostra os estados dentro da própria tela, com fonte monoespaçada e detalhes por toque. A fase 1 explicita seu papel de tutorial; na fase 3, o médico explica a proteção e comenta as escolhas. Foram conferidos o encaixe do monitor em cinco proporções de tela, os estados de erro/aprovação/resultado antigo e o percurso completo das duas fases. O caderno voltou ao estilo escuro compartilhado. O hover realça só as placas visíveis com texto, sem mostrar caixas transparentes nem modificar as áreas clicáveis. O caderno tem até 940px de largura para aproveitar melhor a tela.
