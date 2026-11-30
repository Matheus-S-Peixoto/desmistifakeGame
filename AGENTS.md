# Jogo Desmistifake — Instruções para o Codex

Versão 1.0 · 30/11/2026

Este arquivo deve ficar na raiz do projeto e orientar o desenvolvimento do primeiro protótipo do Jogo Desmistifake. O autor é Matheus. A comunicação com ele e os textos do jogo usam português brasileiro.

## 1. Objetivo da etapa atual

Construir um protótipo jogável das fases **1 — Primeiro dia** e **3 — Hoje ou na próxima visita?**, em dificuldade inicial para crianças de cerca de 10 anos. O objetivo é testar o fluxo completo com arte provisória e preparar uma base modular para ajustes posteriores.

A especificação jogável está no **GUIA_PROTOTIPO.md, versão 1.0 de 30/11/2026 ou atualização posterior aprovada**. Ler esse documento antes de implementar as fases.

## 2. Documentos e resolução de divergências

Procurar os documentos na raiz e nas pastas de documentação existentes. Usar os nomes originais, preservando a organização do repositório.

| Documento | Responsabilidade |
| --- | --- |
| AGENTS.md | Instruções de trabalho do Codex e aplicação do recorte atual. |
| GUIA_PROTOTIPO.md | Escopo, fichas, objetos, estados, regras, textos, atendimentos, arte e aceitação do protótipo. |
| ART_GUIDE.md | Direção artística, perspectiva, paleta, interface, formatos e produção das imagens. |
| CIENCIA_E_MITOS.md | Base educativa, conceitos, simplificações e fontes científicas. |
| HISTORIA.md | Enredo completo e contexto das fases. |
| GAME_DESIGN.md | Mecânicas e estrutura geral do jogo. |
| CLAUDE.md | Referência técnica e histórico de planejamento. Contém regras antigas atualizadas pelo guia. |
| ideias_desmistifakes.md | Ideias exploratórias para consulta quando relevantes à tarefa. |

As decisões específicas do GUIA_PROTOTIPO.md prevalecem, neste recorte, sobre disposições anteriores divergentes. Aplicar ART_GUIDE.md à direção visual e o guia do protótipo às interações concretas. Usar as fontes científicas para fundamentar conteúdo. Registrar mudanças reais de comportamento no guia.

A frase antiga de CLAUDE.md que exige perguntar antes de implementar qualquer decisão ausente foi substituída, para este protótipo, pela autonomia descrita neste AGENTS.md e no guia. Consultar o autor quando uma dúvida material impedir cumprir o objetivo, quando houver contradição ainda não resolvida ou quando a mudança ampliar o escopo. Resolver detalhes técnicos e reversíveis com julgamento próprio e registrar os relevantes.

Se GUIA_PROTOTIPO.md estiver ausente, localizar a cópia entregue pelo autor antes de implementar o fluxo das fases. Os documentos devem estar disponíveis localmente no novo computador.

## 3. Recorte já fechado

- Uma dificuldade inicial e duas fases, com acesso livre pelo mapa e mochila inicial vazia em cada entrada.
- Pular tutorial abre o mapa. Cada fase recomeça ao ser aberta. O andamento fica na sessão em execução.
- Mochila em janela central, grade à esquerda, detalhes à direita e **quatro espaços**, um objeto por espaço.
- Selecionar na mochila consulta o item. **Usar** fecha a mochila e seleciona para uso no cenário. Clicar ou tocar numa área vazia cancela a seleção.
- Dica é um botão manual que mostra uma orientação da etapa atual.
- Nível 1 usa frasco e peças físicas fictícias de treino com círculo e estrela impressos. Rodada guiada com círculo, retirada da peça e rodada independente com estrela. Leitor compara pedido e montagem. A entrega exige aprovação da montagem atual.
- Nível 3 usa sala de atendimento e sala de materiais, ligadas por porta com circulação livre. Dois atendimentos são apresentados em sequência. Cada um disponibiliza somente seus dois frascos.
- Primeiro atendimento usa pentavalente e pólio inativada, ambas em Hoje. Segundo usa febre amarela e tríplice viral no caso fictício de rotina especificado no guia, uma em cada visita, aceitando ambas as ordens. Usar o contexto e os textos completos do guia.
- Bandejas Hoje e Próxima visita ficam lado a lado e comportam dois frascos cada. Frascos podem ser movidos diretamente entre elas.
- Preparar, conferir, corrigir e entregar compõem o fluxo comum. Alterar objetos após aprovação exige nova conferência.
- Fim do nível 1 oferece Próxima fase, abrindo o nível 3, e Voltar ao mapa. Fim do nível 3 oferece Voltar ao mapa.
- O recorte dispensa cronômetro, pontuação, estrelas, coleta de idade, múltiplas dificuldades, surto, sabotagem, conta e backend. Esses elementos pertencem ao planejamento mais amplo.

As tabelas do guia detalham retornos, recuperação de objetos, transições e estados. Consultá-las durante a implementação.

## 4. Stack e execução

- HTML, CSS e JavaScript puros, em módulos ES, com caminhos relativos.
- Conteúdo em JSON e estado central serializável.
- Executar com servidor HTTP local para módulos e carregamento de dados. Reutilizar o comando do projeto quando existir.
- Reaproveitar o ambiente e as dependências existentes. Adicionar dependência somente quando houver uma necessidade concreta que justifique seu custo.
- A pasta estática deve funcionar como página independente, com imagens otimizadas e sem depender de backend.
- A interface atende mouse e toque, com orientação principal horizontal e referência visual 1920×1080 adaptável à tela.
- localStorage é uma possibilidade técnica prevista. O protótipo atual começa pelo mapa e usa o estado inicial das fases. Introduzir persistência apenas se a tarefa efetivamente a exigir, com falhas toleradas e acesso protegido por try/catch.

## 5. Código modular e reaproveitamento

O autor prioriza **apenas o código necessário, legível, modular e fácil de manter**.

1. Antes de propor ou implementar uma interação, procurar comportamento equivalente já existente.
2. Compartilhar seleção, cancelamento, inspeção, mochila, coleta, uso, localização de objetos, mensagens, diálogos, conferência, invalidação de aprovação, entrega e encerramento sempre que os comportamentos forem compatíveis.
3. Representar variações das fases em dados, incluindo nomes, rótulos, textos, destinos, referências de arte e critérios de conferência.
4. Separar dados, lógica de jogo e interface. A lógica de regras permanece independente do DOM.
5. Criar módulos por responsabilidade real e evitar duplicação. Começar com a estrutura mínima que permita implementar as duas fases.
6. Manter nomes claros, funções compreensíveis e comentários que expliquem decisões relevantes. Reduzir repetição preservando a legibilidade.
7. Usar a organização já presente no repositório. Em projeto novo, a referência de pastas é index.html, src/, styles/, data/ e assets/. As listas de módulos de CLAUDE.md são sugestões, ajustadas ao recorte.
8. Novos auxiliares e abstrações devem resolver uma necessidade atual. Manter a quantidade de arquivos e camadas proporcional ao protótipo.

## 6. Consistência de estado

- Cada objeto físico possui uma localização única. Inspeção e seleção preservam essa localização.
- Validar origem, destino e condições antes de transferir um objeto. Ações recusadas preservam os itens.
- Garantir que itens essenciais possam ser recuperados conforme o guia.
- Evitar duplicação por cliques repetidos, eventos concorrentes e transições de animação. Uma entrega ocorre uma única vez.
- Aprovação pertence à configuração efetivamente conferida. Alterações invalidam sua aprovação.
- Mudanças de atendimento atualizam conjuntamente pedido, caderneta, quadro, bandejas, itens disponíveis e aprovação.
- Entrada direta pelo mapa deve funcionar para ambas as fases, com as referências necessárias disponíveis na própria tarefa.

## 7. Arte provisória e ferramentas de imagens

Na primeira preparação do ambiente, **ajudar Matheus a configurar as ferramentas para geração e edição de imagens**. Esse pedido já está autorizado no planejamento.

- Conferir primeiro quais recursos, integrações e ferramentas estão disponíveis na sessão e no computador. Usar a configuração existente quando adequada.
- Instalar ou habilitar o que for necessário dentro do acesso disponível. Se um passo exigir conta, credencial, contratação ou ação manual do autor, explicar a dependência específica e avançar nas tarefas independentes.
- Utilizar ferramenta de geração de imagens quando disponível. Informar limitações concretas quando ela estiver indisponível.
- O autor delegou a preparação dos prompts e da arte provisória. Seguir ART_GUIDE.md e a lista mínima do GUIA_PROTOTIPO.md.
- A lista inicial prevê **14 arquivos de ilustração**, incluindo três fundos, dois estados da gaveta e bases compartilhadas de objetos e retrato.
- Objetos móveis e coletáveis usam arquivos independentes com transparência. Texto, rótulos e estados de interface ficam em HTML/CSS/dados.
- Reutilizar imagens entre cenário, inspeção e mochila, preservando proporção e legibilidade. Montagens podem usar camadas do frasco e da peça.
- Referenciar arte por IDs nos dados para facilitar substituição. Preservar originais de produção quando houver custo relevante para recriá-los.
- Conferir visualmente fundos, transparência, recortes e encaixe antes de integrar. Registrar arquivos ainda provisórios.
- A segunda versão terá revisão imagem por imagem com Matheus. O teste inicial prioriza observar fluxo, legibilidade e interação.

## 8. Textos e conteúdo educativo

O autor autorizou o assistente a redigir e aprovar textos deste protótipo interno, incluindo falas, nomes de itens, inspeções, instruções, dicas e retornos. Usar primeiro os textos já consolidados no guia e fazer ajustes de clareza quando necessários ao funcionamento.

- Manter textos em JSON, com linguagem curta e compreensível para o público inicial.
- Apresentar as montagens como modelos de demonstração. Preservar a distinção entre frascos de treino e fabricação real de vacinas.
- Usar os casos de vacinação e condições descritos no guia. Se houver necessidade de alterar uma afirmação científica, conferir fontes oficiais atuais e registrar a fundamentação.
- Diferenciar adaptação pedagógica de recomendação clínica e manter o contexto de idade e rotina junto à orientação.
- A revisão especializada antes da publicação está registrada no planejamento. O teste interno com os textos delegados pode ser desenvolvido conforme autorizado.

## 9. Sequência de trabalho e autonomia

Ao receber autorização para começar o desenvolvimento, conferir a pasta e os documentos, preparar o ambiente e implementar **o nível 1 completo**. Depois reutilizar a base para o nível 3.

Manter o usuário informado sobre resultados, limitações e mudanças relevantes. Prosseguir autonomamente em implementação, ajustes e correções já autorizados. Pedir decisão somente quando houver uma lacuna material que os documentos e a autorização existente não resolvam.

Manter o mesmo GUIA_PROTOTIPO.md como documento vivo. Registrar decisões novas e ajustes de comportamento no lugar apropriado, preservando decisões aprovadas e indicando a origem de mudanças relevantes. Atualizar referências conflitantes quando fizer parte da tarefa.

Criar somente os arquivos e componentes necessários ao trabalho solicitado. Respeitar alterações do autor e conferir o estado do repositório antes de editar. A publicação e o deploy dependem de solicitação própria do autor.

## 10. Verificação e entrega

Usar a seção **Conferência de aceitação do protótipo** do guia como referência.

- Percorrer o caminho completo das duas fases, incluindo correções, recuperação de itens, salto do tutorial e navegação final.
- Verificar entrada direta no nível 3, os dois atendimentos e as duas ordens válidas do segundo.
- Verificar invalidação após alteração, cliques repetidos, estados de erro e ausência de perda de itens.
- Conferir inspeção, mochila, textos, imagens e alvos em desktop e celular horizontal, com mouse e toque.
- Executar as verificações existentes e acrescentar testes automatizados apenas quando necessários para regras ou regressões relevantes.
- Informar como executar o projeto, o que foi validado e quais limitações permanecem. Distinguir verificações executadas das que dependem de outro dispositivo ou acesso.

A entrega desta etapa é um protótipo local jogável das duas fases, com arte provisória substituível e base compartilhada de interações.
