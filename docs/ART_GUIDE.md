# Jogo Desmistifake — Guia de Direção Artística (`ART_GUIDE.md`)

**Versão:** 1.0 — consolidação das decisões de direção artística, 10/11/2026  
**Status:** referência artística aprovada; não substitui `PROJECT_SPEC.md` nem decisões científicas.  
**Uso:** orientar geração, revisão, edição e integração de imagens, interfaces e efeitos visuais para o jogo educativo Desmistifake.

> **Regra fundamental:** antes de gerar ou editar qualquer arte do jogo, ler este documento integralmente. Em caso de dúvida, conflito com especificações mais recentes ou ausência de definição, perguntar ao responsável pelo projeto. Não converter exemplos ilustrativos em personagens, objetos, salas ou conteúdo científico oficiais.

## 1. Linguagem de decisão e escopo

- **[DECIDIDO]** Escolha explicitamente aprovada pelo responsável.
- **[ABERTO]** Aspecto ainda sem decisão; não escolher silenciosamente.
- **[PROPOSTA]** Recomendação técnica ou artística sujeita a validação.
- **[IDEIA FUTURA]** Possibilidade de expansão, não requisito de implementação.

Este guia define **como** o jogo deve parecer e como seus elementos visuais devem ser produzidos. Não define **quais** objetos, personagens, enigmas, equipamentos ou salas estarão presentes em cada caso. O conteúdo científico depende de revisão especializada.

## 2. Identidade artística geral [DECIDIDO]

**Variação solicitada para o protótipo da fase 3:** após o teste da fase 1, o autor pediu experimentar um acabamento menos associado à geração por IA e uma interface próxima de jogos de 2017. Aplicar nesta fase contornos coloridos consistentes, cores locais mais chapadas, poucas regiões de sombra definidas e reflexos discretos. Reduzir aerografia, volumes excessivamente lisos, brilho plástico e detalhes aleatórios. Na interface em HTML/CSS, usar painéis com molduras discretas, cantos pouco arredondados e relevo leve nos botões. Preservar a paleta, a legibilidade e a integração à cena. A fase 1 mantém sua apresentação aprovada; a nova variação é provisória e será avaliada pelo autor.

**Conceito:** investigação científica 2D contemporânea, com linguagem visual de jogos clássicos de investigação *point-and-click*. O jogo *Criminal Case* é uma referência de gênero, ritmo de observação e composição, **não** um modelo a copiar literalmente. Produzir identidade original.

- Ilustração 2D feita com aparência de desenho profissional, **não** fotografia, render 3D, pintura hiper-realista ou pixel art.
- Tom **sóbrio, investigativo e acessível**, sem aspecto infantilizado, caricaturas exageradas ou estética de jogo de terror permanente.
- Traços limpos e controlados, **contornos finos e discretos**, preferencialmente coloridos em tons coerentes com a superfície. Evitar contorno preto espesso de quadrinhos.
- Detalhamento **moderado e intencional**: suficientes pistas e equipamentos para que o ambiente pareça habitado e investigável, mas sem excesso de objetos decorativos ou poluição visual.
- Materiais **ilustrados e simplificados**: metais foscos e discretos, vidros com transparência e reflexos controlados, plásticos sem brilho exagerado; não criar superfícies cromadas, texturas fotográficas ou reflexos especulares intensos.
- Texturas **mínimas**, sutis e uniformes; evitar ruído, granulação artificial, pinceladas grosseiras, sujeira pictórica aleatória e acabamento de IA inconsistente.
- **Sombras estruturais definidas**, com transições relativamente claras que descrevam volumes; iluminação ambiente pode ser mais suave. Evitar tanto ausência de sombras quanto sombreamento 3D hiper-realista.
- Personagens, móveis, equipamentos, objetos e interfaces devem pertencer ao **mesmo universo ilustrado**.

**Regra de exclusão:** não tornar a arte genericamente “vintage”, medieval, steampunk, RPG de fantasia, futurista holográfica, cyberpunk, fotorrealista ou infantil. A preferência por jogos antigos diz respeito à **linguagem de interação e apresentação**, não à necessidade de couro envelhecido, pergaminhos, ouro ornamental ou fontes antigas.

## 3. Perspectiva e composição de cenários [DECIDIDO]

- **Perspectiva frontal elevada**, com profundidade suficiente para visualizar bancadas, superfícies e objetos; não utilizar vista estritamente superior, câmera isométrica rígida ou perspectiva cinematográfica extrema.
- Arquitetura e móveis devem apresentar escala e pontos de fuga coerentes dentro da mesma sala e entre salas relacionadas.
- Priorizar **legibilidade de elementos interativos**, áreas livres para clique/toque e reconhecimento de objetos educativos.
- Não ocultar itens essenciais por decoração ou contraste insuficiente, salvo se houver decisão explícita de design de enigma.
- Cenários podem ser claros, limpos e modernos; o jogo **não se passa obrigatoriamente em ambientes abandonados**.
- Reservar espaço compositivo para interfaces sobrepostas (inspeção, mochila, diálogo), sem depender de que todas as áreas do fundo permaneçam visíveis durante uma janela modal.
- Uma sala pode conter objetos fixos desenhados diretamente no fundo e objetos independentes sobrepostos, desde que a integração visual seja imperceptível.

## 4. Paleta de referência [DECIDIDO]

| Token sugerido | Cor | Função visual |
|---|---|---|
| Azul-marinho profundo | `#253449` | painéis, profundidade, contraste e sombras frias |
| Azul-ardósia | `#526C79` | estruturas, molduras, superfícies secundárias |
| Verde-azulado frio | `#7FA5A9` | detalhes científicos, iluminação fria, realces contidos |
| Cinza-pálido | `#D6DFD9` | superfícies claras, apoio visual, contrastes |
| Luz âmbar suave | `#E7C68A` | lâmpadas localizadas, calor atmosférico, ênfase ocasional |
| Vermelho de alerta | `#9C5147` | sinais de atenção, eventos e alertas contextualizados |

A paleta é **base**, não limite de seis cores: laboratórios claros podem usar brancos, pratas, cinzas e azuis adicionais. Variar luminosidade e saturação conforme o ambiente, preservando coerência. Vermelho e âmbar são acentos funcionais, não decoração espalhada por toda a tela.

## 5. Iluminação e atmosfera [DECIDIDO]

### 5.1 Laboratório claro

- Iluminação ampla, limpa e legível, com cinzas azulados, superfícies claras e reflexos discretos.
- O cenário deve continuar **ilustrado**, não se tornar fotografia de laboratório moderno.

### 5.2 Escuridão ambiental

- Sala com luzes apagadas, iluminação reduzida e objetos ainda reconhecíveis.
- A escuridão **não indica automaticamente perigo**; pode ser apenas uma característica normal do ambiente.

### 5.3 Suspense intenso

- Contraste mais dramático, luzes localizadas frias/âmbar e, quando justificado pela história, alertas vermelhos.
- Reservar para momentos narrativos de tensão; não aplicar a todos os ambientes escuros.

### 5.4 Efeitos independentes

- **Luzes piscando, alterações de brilho, sobreposições atmosféricas e outros efeitos dinâmicos** devem ser preferencialmente camadas separadas da ilustração-base, controláveis via CSS/JavaScript.
- Não gerar uma nova imagem de sala inteira para cada intensidade de luz quando um efeito separado preservar a qualidade visual.
- O efeito não pode comprometer a leitura, a acessibilidade ou a identificação de elementos importantes.

## 6. Elementos do cenário e assets [DECIDIDO]

### 6.1 Objetos fixos

- Um objeto que não muda de posição nem aparência **pode fazer parte do fundo**.
- Sua interatividade pode ser definida por um **hotspot** separado no código, sem exigir imagem independente.
- **Ser clicável não obriga** o objeto a ser um asset separado.

### 6.2 Objetos independentes

Criar imagem separada com transparência quando o elemento precisar:

- desaparecer após coleta;
- mudar de posição ou aparecer em outro local;
- trocar de estado visual (aberto/fechado, intacto/danificado etc.);
- receber efeitos ou animações individuais;
- ser apresentado como elemento móvel sobre o cenário.

A ilustração independente deve compartilhar perspectiva, escala, direção da luz, estilo de linha, saturação e sombra de contato com o fundo. A sombra de contato pode integrar o asset quando apropriado, para não permanecer no cenário depois que o objeto sair.

### 6.3 Destaque de interatividade

- **Estado normal:** integração natural, sem brilho, halo ou contorno permanente anunciando objeto clicável.
- **Mouse:** feedback discreto no hover.
- **Toque:** feedback equivalente na seleção; não depender exclusivamente de hover.
- **Selecionado:** realce temporário, reversível e visualmente contido.
- O realce pode ser produzido por CSS, evitando gerar uma segunda imagem somente para o hover.
- O comportamento exato de primeiro toque e confirmação permanece sujeito à especificação de interação.

## 7. Portas, armários, gavetas e mudanças de estado [DECIDIDO]

- Preferir **cenário estático + elemento independente em estados distintos**.
- Exemplo: vão de porta no fundo e imagens separadas da porta fechada e aberta, em vez de regenerar o cenário inteiro duas vezes.
- Armários e gavetas podem ter estados ilustrados de aberto/fechado; a inspeção interna pode abrir uma vista ampliada específica.
- Uma animação CSS simples pode ser utilizada quando mantiver a perspectiva e a qualidade; **não é obrigatório animar fisicamente** a abertura.
- Reutilizar imagens e componentes quando possível; não criar imagens completas redundantes para cada interação.

## 8. Interface geral [DECIDIDO]

**Identidade:** contemporânea, discreta e investigativa, com leve linguagem clássica de jogo *point-and-click*.

- Painéis escuros em azul-marinho/ardósia, molduras finas, cantos levemente arredondados e hierarquia clara.
- Botões simples e legíveis, com estados discretos de foco, seleção e acionamento.
- Evitar ornamentos dourados pesados, couro, pergaminho, metal medieval, HUD futurista, vidro holográfico e excesso de caixas ornamentadas.
- As interfaces podem escurecer suavemente o fundo para concentrar atenção, preservando percepção do ambiente.
- O layout não deve parecer um painel administrativo moderno nem um menu de RPG antigo.
- A última composição visual aprovada de laboratório moderno com interface escura, tipografia limpa e diálogo lateral é **referência conceitual**. Exemplos de nomes, textos e objetos vistos em imagens de teste **não são conteúdo aprovado**.

## 9. Tipografia e iconografia [DECIDIDO]

- **IBM Plex Sans** para títulos e cabeçalhos.
- **Source Sans 3** para falas, descrições, instruções, conteúdo educativo e textos longos.
- Priorizar legibilidade, boa distinção de pesos, espaçamento, contraste e dimensionamento responsivo.
- Evitar fontes decorativas antigas, serifas ornamentadas ou letras estilizadas que dificultem a leitura.
- Ícones preferencialmente em **SVG**, simples, consistentes, com traços finos e desenho reconhecível.
- Não depender apenas de cor para indicar estados; incluir rótulos ou sinais adicionais quando necessário.
- Fontes devem ser distribuídas por meios licenciados e apropriados; não incorporar arquivos de fonte sem verificar direitos de uso.

## 10. Inspeção de objetos e documentos [DECIDIDO]

- Ao selecionar um objeto, abrir **janela central de inspeção**, em vez de painel lateral como padrão.
- O cenário fica visível ao fundo, com **escurecimento discreto**.
- Apresentar objeto ampliado, nome, descrição/observações e **apenas ações pertinentes** àquele item.
- Exemplos de ações: **Examinar**, **Coletar**, **Usar**. Nem todo objeto precisa oferecer todas.
- Visual da janela: painel sóbrio e simples, sem excesso vintage; coerente com a interface geral.
- **Livros, cadernos e documentos paginados:** manter a mesma linguagem de janela, com controles claros para avançar e voltar páginas.
- Fechamento explícito e retorno ao cenário.
- Textos científicos são dados revisáveis, **não texto gravado dentro da imagem**; a arte não deve substituir o conteúdo em JSON.

## 11. Mochila e armazenamento [DECIDIDO / ABERTO]

### 11.1 Interface da mochila [DECIDIDO]

- **Janela central**, seguindo a identidade da inspeção.
- **Grade de itens à esquerda**; **painel de detalhes do item selecionado à direita**.
- Nome, ilustração ampliada, descrição e ações contextuais.
- Moldura escura, discreta, com acabamento mais neutro e menos ornamentado que uma interface vintage.
- Fundo do cenário levemente escurecido enquanto aberta.
- A referência aprovada foi a **primeira opção de inventário em laboratório moderno**; seu fundo estava realista demais e **não é referência para o estilo do cenário**. Para o fundo, seguir a estética 2D ilustrada da segunda opção daquela comparação.

### 11.2 Interação com itens [DECIDIDO]

- **Examinar:** abre inspeção detalhada.
- **Combinar:** selecionar primeiro item e depois segundo item por cliques/toques.
- **Usar:** selecionar item, fechar a mochila e clicar/tocar no alvo do cenário.
- Interação inválida: mensagem contextual; não consumir item indevidamente.
- Permitir cancelar a ação sem perder o objeto.
- Não exigir drag-and-drop **nessas interações de inventário**.

**Nota de compatibilidade:** o documento de projeto anterior prevê arrastar componentes na **etapa específica de montagem da vacina**. Esta decisão sobre inventário não revoga automaticamente aquela mecânica. Resolver a experiência da bancada em sua própria especificação antes de implementar.

### 11.3 Guarda e devolução [DECIDIDO]

- O jogador poderá guardar e recuperar itens em **locais específicos** do cenário (armários, estantes ou bancadas designadas).
- Não haverá abandono livre em qualquer coordenada do ambiente.
- O sistema deve evitar perda irrecuperável de itens essenciais.
- Preferir reaproveitar ilustrações dos itens; uma interface de armazenamento pode evitar desenhar cada combinação de objetos fisicamente na estante.

### 11.4 Capacidade [ABERTO]

- **Não definir número de espaços agora.** Decidir depois de conhecer os itens, combinações, rotas e risco de deslocamentos repetitivos.
- Não tratar números ilustrativos vistos em imagens (por exemplo, “4/12”) como regra do jogo.

## 12. Personagens e diálogos [DECIDIDO / ABERTO]

- Como padrão, **não colocar personagens físicos distribuídos nas salas** para o jogador clicar.
- Personagens surgem por **eventos narrativos**: entrada em sala, descoberta de pista, abertura de compartimento, conclusão de etapa etc.
- Interface aprovada: **retrato lateral grande**, aproximadamente do peito para cima, e **caixa de fala na parte inferior**.
- Personagens em proporções humanas naturais, expressões contidas, roupas coerentes com suas funções e o mesmo acabamento ilustrado do cenário.
- É possível utilizar retratos estáticos com **variações de expressão** em vez de animação corporal complexa.
- O jogador avança manualmente as falas, no próprio ritmo.
- Evitar interrupções para cada clique trivial; diálogos devem apoiar a história e a aprendizagem.
- **Quantidade, nomes, identidades e papéis dos personagens: [ABERTO].** Os nomes exibidos nas imagens experimentais são exemplos, não elenco oficial.

### Adaptação ao celular

- O retrato lateral grande permanece como **referência principal**.
- Em telas menores, reduzir e reorganizar retrato/caixa de texto para preservar legibilidade, ações e continuidade do diálogo.
- Durante a fala, a interface pode cobrir temporariamente parte do cenário; ao fechar, a sala volta à visualização normal.

## 13. Animações e transições [DECIDIDO]

- Preferir **mudanças discretas de estado** e transições CSS simples a animações elaboradas.
- Abertura/fechamento suave de janelas; realce de objeto; indicação sutil de coleta; entrada/saída de retratos; transição leve entre salas.
- Portas e armários podem trocar imagens de estado, sem interpolação de movimento.
- Efeitos de luz podem alterar brilho/opacidade em camadas independentes.
- Evitar animação contínua decorativa, tremores, zooms exagerados e efeitos que atrapalhem observação ou leitura.
- **[PROPOSTA]** Respeitar a preferência do sistema por movimento reduzido (`prefers-reduced-motion`) e oferecer alternativa estática para efeitos persistentes.

## 14. Resolução, formato e responsividade [DECIDIDO]

- **Referência de composição:** **1920 × 1080**, proporção **16:9**.
- **Orientação principal:** **horizontal/paisagem**, inclusive em celulares.
- Não fixar o tamanho de renderização em 1920 × 1080; dimensionar para a área disponível.
- **Não esticar nem deformar** fundos, retratos ou itens para preencher proporções diferentes.
- Evitar cortes de controles, pistas e objetos essenciais. Tratar diferenças de proporção com layout responsivo, margens ou ajustes controlados de enquadramento.
- Em celular vertical, pode ser apresentada orientação para girar o aparelho.
- **[ABERTO]** Política exata de enquadramento em telas muito largas/estreitas (letterbox, área segura, reposicionamento e escala); validar em protótipo responsivo.

### Formatos recomendados

| Tipo | Formato preferido | Observação |
|---|---|---|
| Fundo de sala | WebP | otimizado para carregamento; manter original de produção separado |
| Objetos independentes | PNG ou WebP com alfa | transparência real e bordas limpas |
| Retratos de personagens | PNG ou WebP com alfa | expressões/poses em arquivos ou estados definidos |
| Ícones simples | SVG | nítidos em múltiplas escalas |
| Efeitos de luz | CSS e/ou camada gráfica separada | não embutir animação no fundo |

Os formatos são orientação de entrega; a escolha final deve considerar suporte do navegador, tamanho, transparência e qualidade visual.

## 15. Fluxo de produção dos assets [DECIDIDO: processo recomendado]

1. **Consultar documentação:** ler `ART_GUIDE.md` e a especificação do caso/sala. Confirmar o que é fixo, móvel, interativo, científico e narrativo.
2. **Planejar a composição:** listar cenário, hotspots, estados de portas/armários, objetos independentes e áreas de interface. Não inventar conteúdo narrativo para preencher a arte.
3. **Gerar cenário-base:** produzir ilustração 2D com perspectiva, paleta e iluminação aprovadas; solicitar aprovação antes de avançar.
4. **Preparar objetos independentes:** preferencialmente usar o cenário aprovado como referência visual para garantir escala, ângulo, luz e contorno. Quando necessário, editar/remover o objeto do fundo para evitar duplicação.
5. **Produzir estados:** aberto/fechado, presente/coletado, iluminado/apagado etc. Somente estados realmente exigidos pela especificação.
6. **Revisar precisão visual:** conferir plausibilidade de instrumentos, rótulos, representação de vírus/vacinas e ausência de símbolos ou procedimentos cientificamente enganosos. Solicitar revisão especializada quando houver conteúdo de saúde.
7. **Otimizar e organizar:** transparência, dimensões, peso, nomes estáveis e versões. Preservar originais de alta qualidade para retrabalho.
8. **Integrar no jogo:** o Codex implementa hotspots, posicionamento, estados, CSS e lógica, sem redesenhar arbitrariamente a arte aprovada.
9. **Testar em contexto real:** desktop e celular horizontal, estados de interação, contraste, legibilidade, cortes e carregamento.
10. **Aprovação final:** só marcar asset como definitivo após revisão visual e funcional.

**Responsabilidades:** ChatGPT pode auxiliar na geração/edição visual; o responsável aprova; Codex integra e testa. A geração por IA pode exigir recorte, limpeza de fundo, correção de perspectiva, reconstrução de partes e ajustes manuais. Não assumir que a saída gerada está pronta para uso sem inspeção.

## 16. Convenções de produção [PROPOSTA]

Para facilitar integração e revisão, usar nomes previsíveis e IDs estáveis. Exemplos **ilustrativos**, não estrutura obrigatória:

```text
assets/
  rooms/lab-principal/background.webp
  rooms/lab-principal/door-closed.webp
  rooms/lab-principal/door-open.webp
  items/sample-vial.webp
  characters/scientist-neutral.webp
  characters/scientist-concerned.webp
  ui/icons/backpack.svg
```

- Não codificar textos educativos dentro das imagens quando puderem ser HTML/JSON.
- Manter identificadores de assets desacoplados do texto exibido ao usuário.
- Registrar para cada imagem: finalidade, sala, estado, dimensões, transparência, versão, data e aprovação.
- Evitar criar dezenas de variantes sem necessidade comprovada.
- Preferir posição relativa dos objetos à composição de referência, e não coordenadas absolutas fixas em pixels de viewport.

## 17. Critérios de aceitação visual (checklist)

Uma nova arte **só deve ser aprovada** se:

- [ ] Parece ilustração 2D coerente com as referências, sem realismo fotográfico ou aspecto 3D.
- [ ] Perspectiva, escala e pontos de fuga são consistentes.
- [ ] Contornos são discretos, controlados e não excessivamente pretos/espessos.
- [ ] Materiais têm reflexos contidos; texturas não são ruidosas.
- [ ] Sombras estruturais e direção da luz são coerentes.
- [ ] Paleta mantém a identidade aprovada, com variações justificadas.
- [ ] Objetos importantes são reconhecíveis e não se perdem em excesso de detalhe.
- [ ] Assets separados se encaixam naturalmente no cenário e possuem transparência correta.
- [ ] Estados alternativos não deslocam involuntariamente o objeto nem alteram sua escala.
- [ ] A interface é legível, discreta e não parece medieval, vintage ornamental ou futurista.
- [ ] Texto e controles funcionam em desktop e celular horizontal, sem distorção.
- [ ] Conteúdo científico visual foi conferido; textos não revisados não são apresentados como fatos finais.
- [ ] A imagem foi aprovada pelo responsável antes de ser tratada como definitiva.

## 18. Prompt-base para geração de imagens [PROPOSTA OPERACIONAL]

> Criar arte **original** para o jogo educativo de investigação científica 2D Desmistifake, seguindo integralmente o `ART_GUIDE.md`. Estilo de ilustração profissional sóbria, frontal levemente elevado, profundidade clara, linhas finas e discretas em cores coerentes, materiais simplificados e foscos, texturas mínimas, sombras estruturais definidas, iluminação ambiente controlada e paleta azul-marinho/ardósia/verde-azulado/cinzas com âmbar e vermelho apenas quando justificados. Composição legível para point-and-click, objetos proporcionais, aparência consistente entre cenário e assets. **Não** fotorrealismo, 3D, cartoon infantil, pixel art, pintura ruidosa, contornos pretos grossos, brilho cromado, UI futurista ou vintage ornamental. Respeitar a lista de elementos e estados aprovados para esta cena; não inventar informações científicas, personagens, itens ou rótulos.

**Complementar a cada solicitação** com: tipo de asset, sala/caso, elementos obrigatórios, elementos proibidos, estado, orientação, luz, dimensões, necessidade de alfa, e referências visuais efetivamente disponíveis. **Não usar o prompt-base sozinho como especificação de uma cena.**

## 19. Ideias futuras e limites [IDEIA FUTURA / ABERTO]

- **[IDEIA FUTURA]** Laboratório abandonado, equipamentos antigos ou danificados, recursos limitados e desafios de improvisação segura em expansões ou níveis mais avançados. **Não incluir automaticamente na versão inicial.**
- **[IDEIA FUTURA]** Progressão de familiarização com equipamentos até enigmas de aplicação e raciocínio; o desenho pedagógico concreto ainda depende dos casos.
- **[ABERTO]** Elenco definitivo, quantidade de personagens e expressões necessárias.
- **[ABERTO]** Lista de salas, objetos e suas variantes definitivas.
- **[ABERTO]** Capacidade numérica da mochila e detalhes quantitativos de armazenamento.
- **[ABERTO]** Regras precisas de enquadramento para proporções de tela atípicas.
- **[ABERTO]** Política institucional sobre uso de imagens geradas por IA, conforme documento inicial do projeto.

Essas ideias devem ser mantidas em backlog separado (`IDEAS_BACKLOG.md`, quando criado), sem serem convertidas em requisitos por simples menção neste guia.

## 20. Relação com os outros documentos

- **`AGENTS.md`**: instruções de atuação do agente/Codex; deve orientar a leitura do guia antes de tarefas de arte ou interface.
- **`PROJECT_SPEC.md`** (ou documento principal equivalente): mecânicas, casos, regras, dados e decisões de produto.
- **`ART_GUIDE.md`**: **fonte de verdade da direção artística** aprovada.
- **`IDEAS_BACKLOG.md`** (quando criado): hipóteses e expansões não aprovadas.

Se houver conflito entre documentos ou uma nova decisão mudar um ponto anterior, **não presumir qual prevalece sem registrar a atualização**. Solicitar esclarecimento e atualizar os documentos afetados após aprovação. Exemplos de imagem não substituem texto de especificação.

---

**Regra final:** gerar, editar e integrar somente o que foi especificado e aprovado; preservar a consistência artística acima de efeitos chamativos; manter a experiência clara, educativa, leve e acessível.


### Template compartilhado — revisão após teste da fase 3

Por solicitação do autor, HUD, ferramentas, mochila, janelas e diálogos usam um template independente das cenas, montado uma única vez. O acabamento discreto inspirado em jogos de 2017 passa a ser comum às duas fases: molduras firmes, pequenos cantos e relevo leve, feito em CSS. Mapa, Dica e Mochila mantêm seus lugares; o Caderno da fase 3 acrescenta uma ferramenta à esquerda. A interface permanece sobre a tela do jogo, conforme a aprovação anterior do cenário em tela inteira. Não gerar imagens para controles ou rótulos. Os fundos e os objetos aprovados da fase 1 permanecem preservados.


### Proporção dos rótulos e alvos — correção após teste

Os textos dos frascos acompanham a mesma transformação proporcional da imagem. São elementos SVG de interface, com conteúdo e coordenadas nos dados; não são gravados no PNG. Evitar tamanhos mínimos de fonte em pixels que ultrapassem o papel de um frasco pequeno. A inspeção e a mochila apresentam o nome completo em tamanho de leitura independente da miniatura. Bandejas preservam a proporção da arte, mantêm sua superfície central livre e usam um botão próprio para o rótulo; frascos têm áreas de seleção separadas. A conferência mantém suas ações visíveis enquanto o conteúdo pode rolar.


### Caderno e bandejas — refinamento após feedback

O autor pediu um caderno com aparência de documento físico e uma bancada com objetos mais afastados da borda. A janela do caderno usa papel claro, abas simples, divisão central e linhas discretas; o conteúdo permanece em HTML/JSON, com contraste de tinta e sem cartões ornamentais. A bandeja provisória é substituída por um SVG fosco de três posições, em perspectiva frontal elevada, alinhando arte e capacidade. A gaveta aberta tem pequeno avanço para baixo em relação ao encaixe fechado, com seus itens e alvos no mesmo conjunto. Todas as mudanças permanecem provisórias para avaliação do autor.


### Leitor e papel café — ajuste pontual aprovado para teste

A tela da ilustração do leitor contém sua própria interface, com letras monoespaçadas locais e poucos tons de terminal, sem painel flutuante externo. O conteúdo escala nas mesmas coordenadas da arte. Os detalhes completos continuam acessíveis por inspeção e pelas mensagens do jogo. O caderno mantém o desenho de duas páginas e abas, com papel em bege de café de menor luminosidade e tinta escura. Não foram solicitadas novas imagens nesta revisão.


### Caderno compartilhado e hover discreto — revisão seguinte

Por pedido do autor, retornar o caderno à janela escura comum, com conteúdo em uma coluna e páginas selecionáveis. O tratamento de papel café e duas páginas foi substituído. No hover, realçar somente o contorno do botão com outline; preservar o fundo, a ilustração e a geometria dos alvos. Não aplicar filtros de brilho ou drop-shadow ao elemento inteiro.


### Esclarecimento do hover pelo autor

Realçar apenas a borda das placas visíveis que contêm o texto dos botões. Nunca contornar a caixa transparente que cobre o objeto ou a porta. As placas filhas podem receber o realce sem mudar o botão pai. A orientação automática do tutorial não deve revelar a caixa invisível dos objetos. O caderno escuro fica mais largo, até 940px, para reduzir as quebras de linha e a rolagem.
