# AGENTS.md — Jogo Desmistifake

## Fonte de verdade

Antes de planejar ou implementar qualquer funcionalidade, consulte `docs/PROJECT_SPEC.md`.

Respeite as classificações:
- **[DECIDIDO]:** decisão aprovada, deve ser seguida.
- **[PROPOSTA]:** sugestão que exige aprovação.
- **[ABERTO]:** não implementar sem consultar o autor.

Em caso de conflito ou informação insuficiente, pergunte antes de tomar decisões.

## Fluxo de trabalho

1. Antes de implementar funcionalidades novas, apresente um plano resumido.
2. Aguarde aprovação do autor antes de executar mudanças significativas.
3. Faça alterações pequenas e verificáveis.
4. Não adicione dependências, frameworks ou bibliotecas sem justificar e obter aprovação.
5. Não refatore partes não relacionadas à tarefa.
6. Ao terminar, informe quais arquivos foram modificados, quais testes foram executados e quais problemas permanecem.
7. Não execute operações destrutivas ou publique código sem autorização explícita.

## Arquitetura

- Utilize HTML, CSS e JavaScript puro, com módulos ES.
- Separe dados JSON, lógica do jogo e interface.
- A lógica do jogo não deve depender do DOM.
- Mantenha o estado do jogo serializável.
- Casos, salas, itens e textos educativos devem ser configuráveis por JSON.
- Prefira funções pequenas, módulos com responsabilidade única e nomes consistentes.
- Não introduza backend, framework ou engine sem aprovação.

## Arte e recursos visuais

- Todo elemento que precise mudar visualmente ou ser manipulado de forma independente deve ser um asset separado.
- Elementos fixos podem integrar a imagem de fundo, mesmo quando possuem áreas clicáveis.
- Não estabeleça estilo artístico, perspectiva, paleta de cores ou padrões de geração sem aprovação.
- Quando existir, siga `docs/ART_GUIDE.md` para criar ou modificar recursos visuais.
- Não gere imagens definitivas antes da aprovação do guia visual.

## Conteúdo educativo

- Não invente informações científicas ou de saúde.
- Mantenha textos educativos separados do código.
- Todo conteúdo de saúde precisa de revisão especializada antes da publicação.
- Não altere o significado de conteúdos revisados sem aprovação.

## Qualidade

- Priorize acessibilidade, responsividade e suporte a mouse e toque.
- Evite situações em que o jogador fique impossibilitado de concluir o caso.
- Teste as regras de negócio sempre que possível.
- Não altere configurações de segurança, permissões ou arquivos fora do projeto sem autorização.

## Primeira entrega

Priorize um recorte vertical funcional contendo investigação, progressão de salas, inventário, caderno de pistas, montagem e resultado.

Não implemente os três casos simultaneamente.