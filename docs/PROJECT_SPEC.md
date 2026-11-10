# Jogo Desmistifake — CLAUDE.md

Jogo educativo 2D sobre vacinas e saúde pública, parte da iniciativa Desmistifake (Unisinos, desmistifake.com.br). Este arquivo é a fonte de verdade do projeto. Se uma decisão não estiver aqui, **pergunte antes de implementar**.

Legenda: **[DECIDIDO]** = definido pelo autor. **[PROPOSTA]** = sugerido, precisa de confirmação. **[ABERTO]** = ainda não decidido, não implemente.

---

## 1. Visão geral [DECIDIDO]

- Jogo de computador/celular, 2D, **sem 3D**, estilo "Criminal Case": o jogador explora salas, clica em objetos, encontra itens e escolhe se guarda ou não na mochila.
- Objetivo educativo: ensinar sobre vírus e vacinas e desmentir mitos de saúde.
- Público misto. O jogador informa a idade, e isso define a faixa de dificuldade (3 faixas).
- **Página web independente**, com hospedagem própria. Não será integrada ao site do projeto (Great Pages).

## 2. Stack e restrições técnicas

- **[DECIDIDO]** **HTML + CSS + JavaScript puros** (sem framework e sem engine). Biblioteca externa só com justificativa.
- **[DECIDIDO]** **Página independente**, hospedada à parte (opções gratuitas: GitHub Pages, Cloudflare Pages ou Netlify). Não será integrada ao site do projeto no Great Pages. O site pode, no máximo, linkar para o jogo.
- Entregável: uma **pasta estática** (`index.html`, `src/`, `styles/`, `assets/`, `data/`). Caminhos **relativos** sempre. Sem backend.
- JavaScript em **módulos ES** (`<script type="module">`). Atenção: módulos e `fetch` de JSON **não funcionam abrindo o `index.html` direto do disco (`file://`)**. Desenvolver com um servidor local simples (ex.: `npx serve` ou a extensão Live Server).
- Responsivo, com **mouse e toque**. Testar em celular.
- `localStorage` sempre dentro de `try/catch`. O jogo deve funcionar normalmente se o salvamento falhar.
- Imagens leves (conexão de escola).

---

## 3. Fluxo do jogo [DECIDIDO]

1. **Tela inicial / faixa de dificuldade.** O jogo pede a idade e escolhe a faixa (3 faixas).
   - **[PROPOSTA]** A idade é usada só localmente para escolher a faixa. **Nunca enviar nem armazenar em servidor** (LGPD, dados de crianças). Permitir trocar de faixa manualmente.
2. **Fase de investigação (sem relógio).** O jogador explora o laboratório, examina objetos e encontra itens. Cada item examinado registra uma pista. **As salas são liberadas por progressão** (ver seção 4): ações do jogador abrem a próxima sala, em vez de o laboratório inteiro estar aberto desde o início.
3. **Gatilho do surto.** O jogador **sem querer libera um vírus** (evento de história, não punição). O gatilho só pode acontecer **depois** de o jogador ter tido acesso a todas as salas e itens necessários para a vacina e de saber o que precisa montar (caderno de pistas). Nunca antes.
4. **Fase de montagem (com relógio).** Com base em tudo que investigou, o jogador tem um tempo limitado para montar a vacina arrastando os componentes certos para uma bancada.
5. **Resultado.** Estrelas por caso e explicação do que aprendeu.

### Falha na montagem
- Se o tempo acabar, o jogador **tenta de novo**.
- A entrada na bancada é um **checkpoint**: o estado (mochila + caderno de pistas) é salvo como *snapshot* ao entrar. Ao falhar, restaura o snapshot e **não precisa buscar os itens de novo**.
- **[PROPOSTA]** Ao falhar, o jogo mostra qual componente estava errado e por quê (a falha ensina).

## 4. Mecânicas

### Salas e cenário [DECIDIDO]
- **Um único laboratório com várias salas**, reaproveitado em todos os casos.
- Sala = imagem de fundo + lista de pontos clicáveis (hotspots).
- Cada caso define **quais itens ocupam cada hotspot**. O que muda entre casos é o conteúdo, não o cenário.
- **[PROPOSTA]** Navegação entre salas por um mapa simples do laboratório.

### Progressão por salas liberadas [DECIDIDO]
- Os níveis seguem uma **sequência de ações do jogador** que liberam novas salas (não é uma história rígida). Ex.: achar um cartão de acesso libera a próxima sala.
- Objetivo: impedir que o vírus seja liberado sem o jogador saber **onde estão os itens necessários e quais são**.
- Cada caso define um **grafo de desbloqueio**: condição (item, pista ou ação) → sala liberada. Dentro de cada sala liberada, a exploração é livre.
- **[PROPOSTA]** O caderno de pistas mostra de forma progressiva **o que ainda falta encontrar** (ex.: "falta 1 antígeno"). Faixas mais fáceis recebem dicas mais explícitas; faixas mais difíceis, só categorias. Assim a montagem continua sendo um teste, não uma cópia de lista.
- **[DECIDIDO]** **Validação automática ao carregar um caso**: toda sala é alcançável; todo componente necessário está em uma sala alcançável antes do gatilho do surto; nenhuma condição de desbloqueio depende de algo que só existe atrás dela (ciclo). Se falhar, mostrar erro claro no console.

### Mochila [DECIDIDO]
- **Poucos espaços**, para forçar escolha.
- Ao encontrar um item, o jogador escolhe guardar ou não.
- Item errado não é punição: é perceber que **não é útil agora** e buscar o item que interessa.
- **[PROPOSTA]** Os componentes necessários para a vacina **sempre cabem** na mochila. Os itens falsos e distratores é que estouram o limite.
- **[PROPOSTA]** Item descartado volta ao seu local e **pode ser recuperado**. Nunca deve ser possível travar o jogo (sem *soft-lock*).

### Caderno de pistas [PROPOSTA]
- Registra tudo que foi examinado (conhecimento, ilimitado). A mochila guarda os objetos físicos. O jogador consulta o caderno durante a montagem.

### Itens educativos [DECIDIDO]
- **Todo item ensina o que é**, inclusive os objetos comuns do laboratório (seringa, frasco, luvas, microscópio etc.). Ao examinar, o jogador vê um cartão com: nome, o que é e para que serve.
- Texto curto e com imagem. Na faixa 1, **1 a 2 frases por item**. Sem paredes de texto.
- O que foi examinado entra no caderno de pistas e fica disponível para consulta.
- Cada texto existe nos 3 níveis (seção 6).

### Itens-mito [DECIDIDO]
- Itens que representam mitos de saúde aparecem no jogo e são **desmentidos ao serem examinados**.
- Ordem do texto de desmentido: **fato correto primeiro → sinalização clara de que o item é um mito → explicação de por que engana**. Evita reforçar o mito.

### Montagem da vacina [DECIDIDO]
- Arrastar os componentes certos para uma bancada, contra o relógio.
- **Faixa 1 (simples, público infantil):** a montagem é guiada. O jogador prepara a seringa e coloca dentro o "material do vírus", e o jogo **explica o que é esse material** em cada passo. Pode ser um jogo bem simples; o foco é entender o que cada coisa é.
- **[PROPOSTA]** Faixa 1: tempo muito generoso ou desativado.
- **[ABERTO]** Como descrever o "material viral" ao público infantil. Não dizer nem sugerir que a vacina "injeta o vírus" ou "dá a doença". Redação definida junto com o revisor de saúde (seção 7).
- **[PROPOSTA]** Alternativa de toque (tocar no item, depois na bancada), porque arrastar no celular é problemático. Opção de aumentar ou desativar o tempo (acessibilidade).

### Estrelas [DECIDIDO]
- Estrelas por caso, **salvas só no aparelho**. Nada essencial depende desse salvamento.
- Critérios: poucas tentativas na montagem, tempo restante na montagem, itens falsos/mitos descartados corretamente.
- **[ABERTO]** Fórmula exata (sugestão para validar: 1 estrela por completar; +1 por poucas tentativas; +1 por tempo restante/descartes corretos).

## 5. Dificuldade e casos [DECIDIDO]

- **3 faixas.** Entre as faixas mudam: linguagem dos textos, tempo disponível, número de pistas/itens falsos e profundidade técnica do conteúdo.
- **3 casos na primeira versão, um por faixa. Cada faixa joga só o seu caso.**
- Futuro: múltiplos casos por dificuldade.
- **Arquitetura obrigatória:** casos são **dados**, não código. O jogo carrega "uma lista de casos por faixa". Hoje a lista tem 1 item, depois terá vários, sem mexer no código.
- **[PROPOSTA]** Ao terminar o caso, liberar os outros casos para quem quiser jogar.

## 6. Dados e conteúdo

- Conteúdo (textos, fatos, mitos, itens) **separado do código**, em JSON, para que o revisor de saúde consiga ler e corrigir sem programar.
- Cada texto educativo existe em **3 níveis** de linguagem/profundidade (o mesmo fato escrito 3 vezes).
- Estado do jogo em **um único objeto serializável** (necessário para o checkpoint e para o salvamento).

Estrutura sugerida:

```
/data
  rooms.json          // salas: fundo, hotspots (posição, id)
  items.json          // itens: id, tipo (componente | distrator | mito | comum), imagem,
                      // cartão educativo (o que é / para que serve) por nível
  cases/
    caso1.json        // faixa, vírus, quais itens em quais hotspots,
                      // grafo de desbloqueio de salas (condição -> sala),
                      // componentes corretos, tempo, textos por nível
```

## 7. Conteúdo de saúde

- **Revisão obrigatória** por professor/especialista de saúde já envolvido no projeto antes de publicar qualquer texto.
- Cuidado especial com a expressão **"material viral"**: muitas crianças e adultos entendem como "injetar o vírus", o que reforça o mito de que a vacina causa a doença. O texto deve explicar, no nível certo, que é uma parte inofensiva (ou preparada) que ensina o corpo a reconhecer o vírus. A redação exata é validada pelo revisor.
- Não afirmar nada de saúde que não esteja no JSON revisado. Se faltar informação, perguntar; **não inventar**.
- A "montagem" é uma abstração. Definir com o revisor quais componentes representar, para não ensinar um modelo errado de como vacinas são feitas.
- **[ABERTO]** Quando o conteúdo é congelado para revisão (sugestão: antes de começar os casos 2 e 3).

## 8. Arte [DECIDIDO: IA, com cuidados]

- Arte gerada por IA, com edição.
- **[PROPOSTA]** Definir um guia de estilo único e um modelo de prompt fixo, para manter coerência entre salas e itens.
- **[DECIDIDO]** Todo elemento que precise mudar visualmente ou ser manipulado de forma independente deve ser tratado como um asset separado, sobreposto ao cenário. Elementos fixos podem integrar a imagem de fundo, inclusive quando possuírem áreas clicáveis (hotspots).
- **[PROPOSTA]** Usar PNG ou WebP com transparência para os assets separados; definir formatos, dimensões e nomenclatura no guia de arte.
- Conferir correção científica visual (seringas, equipamentos, representação de vírus).
- **[ABERTO]** Política da Unisinos/Desmistifake sobre uso de arte gerada por IA.

## 9. Acessibilidade e qualidade

- Textos legíveis, contraste adequado, tamanho de fonte ajustável.
- Tempo ajustável ou desativável na montagem.
- Nunca permitir soft-lock. Se o jogador puder ficar sem um item necessário, ele deve poder recuperá-lo.
- Testar toque e mouse (celular e computador).

## 10. Arquitetura e código limpo [DECIDIDO]

O código deve ser **modular e simples de alterar**, porque o autor vai corrigir e ajustar bastante.

Estrutura sugerida:

```
/src
  main.js              // ponto de entrada, liga os módulos
  /core
    config.js          // limites e valores ajustáveis (mochila, tempo, estrelas)
    state.js           // estado único serializável
    events.js          // comunicação entre módulos
    storage.js         // localStorage (try/catch)
  /game
    rooms.js           // salas, navegação, desbloqueio
    inventory.js       // mochila (limite de espaços)
    notebook.js        // caderno de pistas
    assembly.js        // montagem da vacina, timer, checkpoint
    stars.js           // cálculo das estrelas
    caseLoader.js      // carrega e valida casos (grafo de desbloqueio)
  /ui
    ...                // telas e componentes: menu, sala, mochila, bancada, resultado
/styles
/assets
/data
```

- **Uma responsabilidade por módulo.** Sem arquivos gigantes.
- **Três camadas separadas:** dados (JSON), lógica do jogo (nunca toca no DOM) e interface (só desenha e captura cliques). A lógica não conhece o HTML.
- Sem variáveis globais. Usar `import`/`export`.
- Funções pequenas e nomes claros. Sem números ou textos "mágicos": valores em constantes nomeadas (`config.js`), textos nos JSON.
- Comentários explicam o **porquê**, não o óbvio. JSDoc nas funções públicas.
- Trocar um caso, sala ou texto deve ser possível **editando só JSON**.
- **[PROPOSTA]** Testes simples da lógica pura (inventário, estrelas, validação do grafo) com o runner nativo do Node (`node --test`), sem framework extra.

---

## 11. Fora do escopo da v1

- 3D, multiplayer, ranking online, contas de usuário, coleta de dados pessoais, backend próprio, vários cenários além do laboratório, integração/embed no site do Great Pages (o jogo é uma página independente).

## 12. Estratégia de entrega

1. **Recorte vertical primeiro:** um caso completo (investigação → surto → montagem → estrelas) em poucas salas, **já com o desbloqueio de salas e a validação do grafo**.
2. Só depois dos casos 2 e 3, que são conteúdo novo sobre a mesma estrutura.
3. Se o caso 1 não for divertido, mais salas não resolvem. Ajustar o ciclo antes de expandir.

## 13. Pontos em aberto

- Prazo do projeto.
- Contexto: só para o site do Desmistifake ou também trabalho da faculdade.
- Hospedagem escolhida (GitHub Pages, Cloudflare Pages ou Netlify).
- Fórmula das estrelas.
- Qual vírus/tema de cada um dos 3 casos.
- Narrativa: quem é o jogador, o que ele investiga, por que o vírus é liberado.
- Idioma dos nomes no código (português ou inglês, mas consistente).

## 14. Como trabalhar neste projeto (instruções ao Claude Code)

- Antes de implementar algo novo, confira este arquivo. Se algo é **[ABERTO]**, pergunte.
- Mantenha mudanças pequenas e testáveis. Priorize o recorte vertical.
- Não adicione dependências sem justificar.
- Não coloque conteúdo de saúde no código. Sempre nos JSON.
- Siga a seção 10 (arquitetura). Não misture lógica com interface e não crie arquivos gigantes.
- Não colete nem envie dados pessoais.
