# Jogo Desmistifake — Game design

Versão 0.1 · 12/11/2026

Este documento consolida as decisões da primeira rodada de design. O ART_GUIDE.md orienta a direção artística. O IDEIAS_DESMISTIFAKE.md reúne ideias para explorar, como o laboratório abandonado e a apresentação de uma solução por telefone.

## 1. Premissa e objetivo educativo

O jogador chega ao laboratório como aprendiz. A premissa vale para todas as dificuldades. Um cientista apresenta tarefas e orienta o uso de ferramentas quando elas aparecem pela primeira vez. Os casos são curtos e podem ligar vários níveis. Cada nível resolve um problema completo, que pode caber numa bancada ou exigir trabalho em várias salas.

O jogo ensina conceitos sobre vacinas e vacinação e pode abordar desinformação a partir de descobertas feitas durante a ação. O primeiro foco educativo é a bancada, as decisões de montagem e o significado do que o jogador observa. As montagens representam conceitos de forma simbólica. Os conceitos, os exemplos e as simplificações científicas serão validados com a equipe ao escrever as fases.

O aprendizado aparece no resultado das ações, nos objetos e em falas breves que cabem na cena. O fluxo dispensa perguntas obrigatórias de verificação e telas de verdadeiro ou falso. Livretos junto a objetos aprofundam o assunto para quem quiser ler. Pistas indispensáveis aparecem na cena, na interface ou na orientação do personagem.

## 2. Primeira versão jogável

Uma dificuldade e duas fases curtas de protótipo. A prioridade é verificar se a arte, os objetos interativos, a interface, as falas e o feedback funcionam juntos.

| Fase | Sequência | O que observar no teste |
| --- | --- | --- |
| Bancada de teste | O cientista guia a primeira montagem até o uso na área de teste. Na segunda, o jogador observa uma pista visual, escolhe entre duas peças, combina e testa. | Se o gesto fica claro com orientação e se a criança consegue repeti-lo tomando uma decisão própria. |
| Duas salas | O jogador recebe um objetivo, coleta um item numa sala, guarda na mochila, leva à outra sala e usa o item para concluir a tarefa. | Se a mochila é compreensível e se a segunda sala tem uma função clara para a solução. |

As duas fases podem usar objetos e conteúdo provisórios. A dificuldade específica do protótipo, os objetos e a tarefa concreta de cada bancada serão definidos no desenho das fases.

## 3. Loop e montagem

O aprendiz entende a tarefa, observa o cenário, inspeciona ou coleta o que precisa, combina quando fizer sentido, usa ou testa o resultado e vê a consequência. Montar pode ser uma etapa do desafio. A conclusão vem ao usar, instalar ou entregar a montagem conforme o objetivo da fase.

- Combinações incompatíveis têm retorno visual, como as peças se afastando. As peças continuam disponíveis.
- Uma combinação válida pode produzir um efeito que atende apenas parte do objetivo. O teste deve tornar esse efeito compreensível para orientar a próxima tentativa.
- Na bancada de teste, colocar a montagem na área indicada dispara o teste e devolve o item ao jogador.
- Em montagens simples que precisam de ajuste, **Desmontar** recupera as peças. Em montagens maiores, **Desfazer última combinação** preserva o restante e devolve o último componente adicionado.
- Quando a montagem correta é instalada e passa a cumprir sua função, a ação de desmontar deixa de aparecer.
- Uma fala curta pode explicar a função de uma montagem nova ou o que o teste revelou, com a bancada disponível. Nas primeiras fases, o comentário pode surgir automaticamente. Nos desafios avançados, a interpretação pode ficar como ajuda opcional.

## 4. Orientação e dicas

Na dificuldade baixa e média, a primeira montagem é guiada do começo ao fim. A montagem seguinte pede uma escolha simples a partir de uma pista. Na dificuldade alta, uma escolha já na primeira montagem é uma possibilidade a testar.

A dica pode ser pedida a qualquer momento durante a tarefa. Se o jogador repetir o mesmo erro, o botão ganha destaque discreto. A primeira dica indica onde olhar. Uma segunda, se solicitada, explica como interpretar o detalhe. O jogador faz a escolha da peça. A quantidade de tentativas para destacar a ajuda fica em aberto.

O objetivo pode aparecer de três formas conforme a fase. O cientista mostra o que montar no tutorial, a cena indica o resultado desejado quando cabe ao jogador escolher a solução e certos desafios deixam o jogador descobrir o próprio problema. A introdução tem opção de pular.

## 5. Mapa, salas e mochila

O mapa mostra os níveis em ordem sugerida e permite abrir qualquer nível diretamente, sem conta. Cada fase apresenta sua própria tarefa na cena. A continuidade narrativa dispensa uma recapitulação obrigatória ao abrir uma fase.

Cada nível define a mochila inicial, vazia ou com itens específicos. A entrada pelo mapa e a entrada em sequência usam o mesmo estado inicial. Durante o nível, a mochila acompanha o jogador entre as salas. A capacidade é limitada e fixa em todo o jogo. O número de espaços será definido com a lista de objetos e um fluxo representativo. Sete foi citado como valor para experimentar.

O jogador pode deixar e recuperar itens em pontos de apoio identificados, como bancada ou armário. Um ponto por sala é a referência inicial. Pontos adicionais podem ter funções próprias. Durante a exploração comum, o retorno às salas acessíveis é livre. Uma sala pode estar aberta antes de seu equipamento poder ser usado. O jogador pode inspecioná-lo e descobrir o que falta. A ordem e as condições de acesso dependem da tarefa.

## 6. Progressão e dificuldades

O percurso discutido começa numa bancada, amplia para uma sala inteira, apresenta uma segunda sala com função própria, conecta duas salas num problema e pode culminar num desafio com até quatro salas. Cada espaço deve contribuir para a solução. O número definitivo de níveis e salas depende do desenho dos casos.

A entrada em uma nova dificuldade ensina uma mecânica com orientação e espaço para explorá-la. Depois, as fases combinam ações já conhecidas em problemas mais complexos. O desafio de fim de caso propõe uma situação nova, reutiliza ações conhecidas e inclui uma mecânica nova que o jogador consegue descobrir pela cena. Um ciclo por dificuldade é o ponto de partida. Um segundo ciclo pode entrar quando houver motivo para ampliar o caso.

Reaproveitar níveis, salas e arte entre dificuldades é uma direção de design a detalhar depois do protótipo. Podem variar a orientação, os itens ativos, as etapas de montagem e a profundidade do conteúdo. Mais itens devem criar decisões ou oportunidades de aprendizado. A linguagem e os conceitos devem ser adequados ao repertório da faixa etária, com poucos termos novos e explicação em cena quando forem essenciais.

## 7. Clímax e falha

Um desafio maior pode ter um painel ou armário que exige preparação. Os itens necessários podem estar espalhados e a montagem de um componente pode ser um minidesafio. Antes de começar, o jogo verifica que tudo que é necessário está disponível e pede confirmação. Uma eventual falha do sistema acontece depois de a preparação ser reconhecida como correta. Ela é um evento da história.

A sala só pode travar em desafios específicos. Nesse caso, o jogador recebe aviso antes da confirmação e tem acesso ao necessário dentro da área do desafio. Nos demais, vale a circulação livre.

O nível comum permite experimentar e corrigir escolhas. Em um clímax com condição de falha, a tentativa pode falhar quando o jogador confirma uma solução final que não resolve o problema. A nova tentativa começa no início do clímax com a preparação preservada. O primeiro clímax desse tipo dá tempo para observar e testar. Cronômetro é uma possibilidade futura.

## 8. Encerramento

A última ação produz uma consequência visível e uma cena curta de feedback. Um cientista pode explicar o que foi demonstrado ou levantar uma dúvida que motiva a próxima tarefa. A tela de fim oferece **Próximo nível**, quando houver, e **Voltar ao mapa**. A progressão acompanha a história, sem estrelas ou pontuação no protótipo.

## 9. Decisões em aberto

- Objetivo, objetos, pista visual e feedback concreto da bancada de teste.
- Função de cada sala e percurso do item na segunda fase.
- Capacidade numérica da mochila.
- Variações finais entre dificuldades e tamanho dos casos.
- Conteúdo científico, representações e mitos a abordar, com validação da equipe.
- Direção de áudio em etapa própria.

