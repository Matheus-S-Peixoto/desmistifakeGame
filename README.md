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

1. Entre em Primeiro dia pelo mapa. O mentor apresenta o treino; **Pular tutorial** volta ao mapa, sem concluir a fase.
2. Abra a gaveta, examine o frasco e a peça e escolha **Guardar na mochila**.
3. Na mochila, clique ou toque num item para consultar. **Usar** fecha a mochila e seleciona o objeto. Use o frasco no suporte e a peça no frasco.
4. Toque no frasco do suporte e depois na entrada do leitor. Após a primeira conferência correta, avance as falas e use **Retirar peça**.
5. Compare o novo pedido com as duas peças, monte e confira. A entrega só fica disponível para a montagem atual aprovada.

Uma área vazia ou **Cancelar** cancela o uso sem mover o item. A peça retirada volta à mochila. Na segunda rodada, é possível guardar o frasco vazio do suporte na mochila e devolver os itens à gaveta. **Dica** orienta a etapa atual. Voltar ao mapa pede confirmação; cada entrada recomeça com a mochila vazia. O jogo não usa armazenamento local.

A bancada preenche a janela. O fundo mantém sua proporção e recorta as bordas conforme a tela; os objetos são posicionados na área visível. Mapa, Dica e Mochila ficam sobre o cenário, no canto inferior direito; mensagens e seleção ficam no canto inferior esquerdo.

### Fase 3

Consulte pedido, caderneta e quadro. Use a porta para buscar os dois frascos ativos na sala de materiais. Na mochila, selecione um frasco, toque em **Usar** e depois na bandeja. **Conferir atendimento** mostra os destinos e a orientação do caso; feche a janela para corrigir ou entregar.

O primeiro atendimento organiza pentavalente e VIP em Hoje. A entrega atualiza todos os documentos e disponibiliza apenas febre amarela e tríplice viral. No segundo caso fictício, uma fica em Hoje e a outra em Próxima visita; ambas as ordens são aceitas. Clique num frasco colocado e depois na outra bandeja para movê-lo diretamente. **Guardar na mochila** recupera o frasco; na sala de materiais, ele pode ser devolvido ao seu lugar na prateleira. Mover ou recuperar itens invalida a aprovação e exige nova conferência.

A fase 3 experimenta uma arte com linhas e sombras mais definidas e uma interface inspirada em jogos de 2017, feita em CSS. Seus controles ficam no canto superior direito. A arte e o estilo da fase 1 permanecem preservados.

## Organização

- `src/game.js`: estado serializável, ações compartilhadas e regras da fase 1.
- `src/state.js`: transferência física de objetos e invalidação de aprovação compartilhadas.
- `src/phase3.js`: regras puras dos atendimentos, destinos e conferências.
- `src/scene3.js`: composição das duas salas; usa as mesmas janelas e mochila.
- `src/ui.js`: cena, mapa, mochila, inspeção, diálogos e encerramento compartilhados.
- `src/main.js`: carregamento e coordenação do teste breve no leitor.
- `styles/main.css`: interface responsiva, fontes locais e movimento reduzido.
- `styles/phase3.css`: variação visual restrita à fase 3.
- `data/fase1.json`: textos, objetos, posições, arte e capacidade da mochila.
- `assets/`: fundo aprovado, oito ilustrações provisórias com transparência, fontes e licenças. Os PNGs preservam a resolução de produção; `artFrames` enquadra as margens. Os prompts estão em `assets/producao.json`.

## Testes de regras

Com Node.js moderno:

```bash
npm test
```

Os testes cobrem o fluxo completo das duas fases, erro e correção, aprovação invalidada após alteração, recuperação e devolução de itens, coleta/entrega repetidas, bloqueio durante teste, callbacks antigos, mochila cheia, reinício e serialização. Incluem as duas ordens válidas do segundo atendimento, a atualização conjunta dos casos e sequências de 3.000 e 4.000 ações para conferir os invariantes de localização e montagem. Não há dependências de teste no projeto.

Validação em Chromium: percurso completo em 1440×900, 1280×1024 e 2560×1080 com mouse e em 844×390 e 667×375 com toque simulado, incluindo salto do tutorial, consultas, frasco vazio, peça divergente, tentativa em frasco ocupado, recuperação e devolução, invalidação da aprovação, entrega e reinício. Após a integração dos controles ao cenário, também foi verificado que a cena ocupa toda a janela e os alvos essenciais ficam dentro dela. O armazenamento local foi bloqueado durante o teste. Nenhum erro JavaScript ou carregamento com erro foi observado. Capturas foram conferidas visualmente. Toque em aparelho físico e outros navegadores ainda não foram verificados.

O protótipo prioriza celular horizontal e desktop. A arte ainda aguarda revisão após o teste. A revisão especializada de saúde anterior à publicação permanece prevista no planejamento.

A fase 3 também foi percorrida no Chromium em 1440×900, 844×390 e 667×375, com ambas as ordens do segundo caso, erros nas bandejas, recuperação, nova conferência após alteração e resumo de entrega. Foram conferidas a transparência e a integridade das seis camadas, e o nível 1 foi novamente percorrido nos cinco formatos citados acima. Os prompts da nova arte estão em `assets/producao-fase3.json`.
# desmistifakeGame
