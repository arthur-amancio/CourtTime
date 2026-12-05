# Auditoria pré-entrega da monografia Court Time

## Conferência da edição Monografia CourtTime

A edição de entrega parte da revisão documental `ba5a1183bd73e8cac2d4b72f254f35f5de2a6995`. O modelo Draw.io reúne 35 painéis. Os 31 painéis UML foram exportados no diagrams.net Desktop com o visual do exemplo oficial do Astah. Os quatro painéis do DER conservaram a exportação anterior. O mesmo Word gerou o PDF final. [Exemplo de classe do Astah](https://astah.net/wp-content/uploads/2019/12/Class-sample.png) · [Comparativo dos rodapés 52 e 53](comparativo-visual-diagramas.pdf)

No rodapé 52, Reserva aparece ao centro, entre Usuario, Quadra e ParticipanteReserva. Os três conectores mantêm as multiplicidades 1 e 0..*. A figura tem legenda e fonte acadêmicas. A seção 4.5 documenta as condições distintas para formalizar e liberar a quadra. A matriz registra quais operações aparecem em cada recorte e o painel integral de cada declaração.

Na comparação com `ba5a118`, 29 páginas apresentaram diferenças visuais, nos rodapés 43, 46–48, 52–57, 74 e 116–133. As demais 108 páginas coincidiram na renderização a 96 dpi. A conferência do Word encontrou como única exclusão de texto o parágrafo que repetia a regra sob a Figura 16A. O PDF conserva as 137 páginas A4 e os 130 destinos das listas e do sumário. O verificador confirmou 243/243 métodos e 121/121 campos nos 18 painéis do Apêndice F. O modelo foi reaberto no editor; os SVG do ZIP coincidem com os incorporados no Word. O ZIP inclui também o PNG final da Figura 16A.

## Registro da auditoria de base

Os achados detalhados a seguir se referem à revisão pré-entrega publicada em `ba5a118`. A conferência acima registra as alterações posteriores na edição de entrega.

**Parecer documental.** O Word e o PDF de 137 páginas estão prontos para entrega documental. A conferência cobre a monografia do início ao fim e identifica abaixo o alcance de cada verificação. A avaliação e a assinatura acadêmicas cabem aos responsáveis.

A referência editorial é a PR #105 em `8f3383e3170c7f2a4ad34255932aaf865a2ca701`, derivada do SPRINT 4. A referência Java e SQL é `ffe12a29f5dc71a60f73432f44268480765ef52a`. A versão apresentada na banca foi a versão hospedada no Render, conforme confirmação do grupo. O commit exato daquela apresentação continua sem confirmação.

## Texto, evidências e paginação

| Local na baseline | Local no PDF final | Achado e providência |
| --- | --- | --- |
| Física 8 | Física 8 | O Abstract trazia a palavra-chave em português. A linha final começa com “Keywords: scheduling”. |
| Rodapé 28 | 28 e referência em 82 | A citação de Moreira apontava para RIC/CPS. O registro da UnB identifica Éber Júnio Borges Moreira, a defesa em 17/12/2024, o depósito em 2025 e a proposta SARA. Corrigida a relação do Word. As três áreas clicáveis sobre o parágrafo no PDF abrem o identificador 10482/52048. [Dissertação](https://repositorio.unb.br/handle/10482/52048) |
| 29 e 106 | 29 e 108 | O Apêndice D repetia uma remissão ao capítulo II. O novo guia remete às Figuras 6 a 8, às variantes nas Figuras 9 a 11 e à paleta no Quadro 2. O capítulo, o título do apêndice e o sumário usam essa mesma organização. |
| 35 | 35 | Corrigida a concordância na descrição da autenticação por perfis. |
| 49 e 77 | 49 e 79 | Retirados recuos e justificação das células dos Quadros 5 e 7. As divisões dos identificadores longos acompanham suas partes em camel case. “Identificador” e “Armazenamento” permanecem inteiros. |
| 51–55 | 51–57 | A seção indica os seis recortes e a localização dos compartimentos integrais. Incluídos os papéis de auditoria, a liberação, a presença, a versão de acesso e o repasse. Os rótulos longos de associações receberam espaço próprio. |
| 97 | 99 | O texto metodológico emprega “A Tabela 1”. |
| 108–114 | 110–115 | Os Quadros 8 e 9 receberam alinhamento e recuos uniformes. Foi eliminada a quebra interna de BloqueioSemanalQuadra. O dicionário de atributos essenciais antecede os compartimentos integrais. |
| Apêndice F | 116–133 | Dezoito painéis vetoriais apresentam as declarações completas. Classes longas têm painéis numerados e distribuídos por quantidade de linhas. |
| 115 | 134 | Corrigida a crase em “Após o envio, a Secretaria consulta”. As folhas do formulário seguem nos rodapés 135 e 136. |

O PDF final contém 66 entradas de sumário, 38 figuras numeradas, 16 gráficos, nove quadros e uma tabela. Os 130 destinos foram localizados individualmente no PDF e confrontados com as listas, os números impressos e os campos PAGEREF do Word. Os painéis de continuação conservam o número da figura e os compartimentos do Apêndice F usam classe e número de parte. A [planilha de atendimento](matriz-de-atendimento.xlsx) distingue página física e rodapé.

**Método e resultados.** A introdução e a conclusão tratam a aplicação e a demonstração como resultados do desenvolvimento. O estudo exploratório usa N = 28. As 41 linhas de frequências foram recalculadas sobre 28 participantes. As questões de escolha única totalizam 28 cada. Q4 e Q7 admitem múltipla escolha e somam 53 e 104 marcações. A pergunta aberta tem dez preenchimentos e 18 campos vazios, conforme a descrição de origem. Os efeitos no uso institucional e a decisão de adoção permanecem em aberto. A redação dos cinco parágrafos das considerações finais é idêntica à baseline. As frequências foram conferidas sobre os dados agregados, sem nova coleta ou identificação dos respondentes.

**Resultados técnicos.** A seção 7.6 distingue a repetição no Windows, a validação integrada nos dois ambientes PostgreSQL e as duas publicações demonstrativas. Mantém a atribuição dos testes de navegador à revisão correspondente e o erro histórico do Windows. Os números reproduzem registros de execução da época. A revisão documental confrontou os registros históricos e os testes Java como fonte do comportamento. [Validação integrada](https://github.com/arthur-amancio/CourtTime/pull/90) · [Publicação de novembro](https://github.com/arthur-amancio/CourtTime/pull/94) · [Verificação de 6 de novembro](https://github.com/arthur-amancio/CourtTime/blob/1fb3cf7/docs/evidencias-bloqueios-semanais/publicacao-20261106.json)

**Regras e material original.** A lista persistida admite zero participantes no rascunho. Formalizar exige dez elegíveis no total entre Aluno e Outro. O formulário histórico usa “10 (dez) alunos”. Na portaria, contam-se pessoas efetivamente presentes, de qualquer categoria, e também se verificam pendências financeiras. A assinatura do formulário ocorre externamente. A ficha de aprovação e os campos de assinatura permanecem como fornecidos pelo grupo. O cotejo dos arquivos internos do Word encontrou 69 das 77 mídias anteriores idênticas byte a byte. As oito substituídas eram os quatro painéis antigos de classes em SVG e suas quatro imagens de compatibilidade. [Participantes](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/src/main/java/br/com/courttime/service/ParticipanteReservaService.java#L279) · [Portaria](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/src/main/java/br/com/courttime/service/PortariaService.java#L130)

**Referências.** As páginas 81–83 e o [caderno bibliográfico](EVIDENCIAS-BIBLIOGRAFICAS.md) registram 29 entradas. Entre os 28 endereços acadêmicos, institucionais, comerciais ou auxiliares consultados nesta rodada, 27 responderam HTTP 200 e a página do curso no CPS respondeu 403 à consulta automatizada. A matriz curricular da Etec estava acessível. O resultado HTTP comprova o acesso ao endereço na sessão. O caderno discrimina obra, atribuição e seção. Não houve nova consulta às respostas individuais do formulário.

## Modelagem e verificações reproduzíveis

A extração percorreu o pacote Java da revisão fixa por AST com javalang 0.13.0. Os arquivos `.java`, o esquema inicial, a migração de bloqueios semanais e os testes foram lidos como fontes. As declarações Java foram confrontadas com os objetos do Draw.io, os textos SVG e as assinaturas que o PDF permite selecionar em cada página. A baseline continha 12 entidades e nove operações distintas quando identificadas por classe e assinatura; `isAtivo()` aparecia em duas classes. A revisão inclui as 13 entidades.

| Classe | Campos privados | Métodos públicos | Callbacks de pacote | Rodapés integrais |
| --- | ---: | ---: | ---: | --- |
| AjusteContribuicaoApm | 9 | 16 | 1 | 116 |
| AuditoriaUsuario | 9 | 16 | 1 | 117 |
| BloqueioQuadra | 7 | 15 | 0 | 118 |
| BloqueioSemanalQuadra | 9 | 21 | 0 | 119 |
| ConferenciaDocumento | 7 | 12 | 1 | 120 |
| ContribuicaoApm | 10 | 20 | 1 | 121, 122 |
| DisponibilidadeQuadra | 6 | 13 | 0 | 123 |
| DocumentoReserva | 11 | 20 | 1 | 124, 125 |
| PagamentoAdicional | 9 | 18 | 0 | 126 |
| ParticipanteReserva | 12 | 21 | 0 | 127, 128 |
| Quadra | 4 | 8 | 0 | 129 |
| Reserva | 21 | 42 | 2 | 130, 131, 132 |
| Usuario | 7 | 14 | 0 | 133 |

**Cobertura.** 243/243 métodos declarados e 121/121 campos. Os 236 métodos públicos incluem acessores e operações de negócio. Sete callbacks têm visibilidade de pacote, representada por `~`. Não há métodos privados ou protegidos, construtores escritos, Lombok, superclasse explícita ou interface implementada nessas 13 entidades. O Java fornece um construtor público padrão a cada classe e os métodos de Object são herdados. O denominador inclui apenas os métodos escritos nas entidades. Os nove enums são tipos de apoio do pacote. Suas declarações e os métodos que o Java fornece a enums pertencem a outro escopo.

Os callbacks encontrados foram `AjusteContribuicaoApm.prePersist() (PrePersist)`, `AuditoriaUsuario.prePersist() (PrePersist)`, `ConferenciaDocumento.prePersist() (PrePersist)`, `ContribuicaoApm.prePersist() (PrePersist)`, `DocumentoReserva.prePersist() (PrePersist)`, `Reserva.prePersist() (PrePersist)`, `Reserva.preUpdate() (PreUpdate)`. Os enums são CategoriaParticipante, DiaSemana, LocalPagamento, OperacaoAuditoriaUsuario, Perfil, PresencaParticipante, ResultadoConferenciaDocumento, StatusReserva, VinculoParticipante.

A [matriz de métodos](matriz-metodos.csv) contém arquivo, linha, assinatura, anotação, painel, página e presença no corpo. A [matriz de associações](associacoes.csv) documenta 27 chaves estrangeiras e a navegação inversa `DocumentoReserva.conferencia`, mapeada por `ConferenciaDocumento.documento`. A coluna `por_origem` informa quantos destinos uma instância de origem admite. A cardinalidade na outra extremidade deriva da unicidade da FK. Foram comparados tipos, anotações, colunas SQL, nulabilidade, unicidade e destino de cada FK. Na auditoria de usuário, operador e afetado são obrigatórios. Em Reserva, solicitante é obrigatório, os três papéis de decisão ou liberação são opcionais e a FK de remarcação aceita nulo e exige unicidade. A Figura 17A explicita as duas navegações no vínculo documento–conferência.

**Casos de uso.** A leitura das arestas do arquivo reaberto encontrou quatro dependências «include» e zero «extend». Salvar rascunho inclui verificar disponibilidade. Solicitar remarcação reutiliza a criação de solicitação. Aprovar volta a consultar o período. Liberar a quadra verifica mínimo presente e valor pendente. As pontas abertas de todas as quatro dependências apontam para a validação incluída. Os perfis preservam suas fronteiras no diagrama e seus controles no fluxo implementado. [Criação e remarcação](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/src/main/java/br/com/courttime/service/ReservaService.java#L71) · [Aprovação](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/src/main/java/br/com/courttime/service/ReservaService.java#L194) · [Liberação](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/src/main/java/br/com/courttime/service/PortariaService.java#L130) · [Testes de remarcação](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/src/test/java/br/com/courttime/service/ReservaServiceTest.java#L574) · [Testes de presença e pagamento](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/src/test/java/br/com/courttime/service/PortariaServiceTest.java#L144)

**Edição e impressão.** O diagrams.net Desktop 32.8.0 reabriu a fonte e exportou XML e SVG localmente. Os 35 painéis conservaram texto, geometria, pais e extremos dos conectores na reabertura. Em uma cópia da Figura 16A, a mudança do título, o deslocamento da caixa e a mudança da ancoragem produziram mudanças distintas na exportação. Os 35 SVG do ZIP correspondem byte a byte aos incorporados no Word. As seis vistas do corpo e os 18 painéis integrais mantêm desenho e texto vetoriais no PDF. A tipografia interna desses 24 painéis mede entre 11.1 e 11.9 pt no A4. A fonte editável de referência é o Draw.io.

Para repetir o teste em uma cópia Git que contenha a referência técnica, instale javalang 0.13.0 e PyMuPDF no ambiente Python e execute `python docs/tcc/revisao-pos-banca/verificar-modelo.py` na raiz. O verificador lê a revisão por Git, compara os multiconjuntos de declarações e verifica a matriz, o PDF, o Word e o ZIP. Uma declaração ausente ou duplicada interrompe a verificação.

## Cobertura das páginas do PDF final

As 137 páginas foram renderizadas em A4 a 96 dpi em cor e cinza. A inspeção combinou a composição da folha inteira, recortes a 100% das páginas alteradas e verificações de limites de texto na página. Para 90 páginas, a região acima do rodapé também coincidiu pixel a pixel com uma página da baseline. O vínculo de Moreira exemplifica uma correção que mantém a aparência. O registro abaixo usa a página física do leitor e o rodapé impresso. “Mesmo corpo” designa a comparação de pixels acima do rodapé. A verificação tipográfica por amostragem visual é complementada pelo cotejo de todos os campos e métodos.

| Física | Rodapé | Conteúdo ou destino localizado | Conferência |
| ---: | ---: | --- | --- |
| 1 | — | ESCOLA TÉCNICA ESTADUAL PROF. ARMANDO JOSÉ FARINAZZO | Mesmo corpo da baseline. |
| 2 | — | Arthur Amancio Francisco | Mesmo corpo da baseline. |
| 3 | — | Arthur Amancio Francisco | Mesmo corpo da baseline. |
| 4 | — | DEDICATÓRIA | Mesmo corpo da baseline. |
| 5 | — | AGRADECIMENTOS | Mesmo corpo da baseline. |
| 6 | — | EPÍGRAFE | Mesmo corpo da baseline. |
| 7 | — | RESUMO | Mesmo corpo da baseline. |
| 8 | — | ABSTRACT | Termos em inglês conferidos no Abstract. |
| 9 | — | LISTA DE FIGURAS | Números e destinos confrontados com a lista e a paginação final. |
| 10 | — | Figura 31 – Liberação concluída: 13 presentes — recorte ampliado.........................69 | Números e destinos confrontados com a lista e a paginação final. |
| 11 | — | LISTA DE GRÁFICOS | Números e destinos confrontados com a lista e a paginação final. |
| 12 | — | LISTA DE QUADROS | Números e destinos confrontados com a lista e a paginação final. |
| 13 | — | LISTA DE ABREVIATURAS E SIGLAS | Mesmo corpo da baseline. |
| 14 | — | LISTA DE SÍMBOLOS | Mesmo corpo da baseline. |
| 15 | — | SUMÁRIO | Números e destinos confrontados com a lista e a paginação final. |
| 16 | — | 4.1 Diagrama de Atores do Sistema..................................................................42 | Números e destinos confrontados com a lista e a paginação final. |
| 17 | 16 | INTRODUÇÃO | Mesmo corpo da baseline (rodapé 16). |
| 18 | 17 | A realização deste projeto justifica-se pela necessidade de substituir | Mesmo corpo da baseline (rodapé 17). |
| 19 | 18 | CAPÍTULO I · 1. FUNDAMENTAÇÃO TEÓRICA · 1.1 Sistemas web e sistemas de informação · 1.1.1 Sistemas computacionais na atualidade | Mesmo corpo da baseline (rodapé 18). |
| 20 | 19 | 1.1.2 Sistemas web | Mesmo corpo da baseline (rodapé 19). |
| 21 | 20 | 1.1.3 Relação com o Court Time · 1.2 Sistemas de agendamento e gerenciamento de recursos | Mesmo corpo da baseline (rodapé 20). |
| 22 | 21 | 1.3 Banco de dados aplicado a sistemas de reserva · 1.4 Autenticação, autorização e controle de acesso | Mesmo corpo da baseline (rodapé 21). |
| 23 | 22 | 1.5 Segurança da informação | Mesmo corpo da baseline (rodapé 22). |
| 24 | 23 | 1.6 Responsividade e usabilidade · 1.7 Pesquisa de Sistemas Similares | Mesmo corpo da baseline (rodapé 23). |
| 25 | 24 | Quadro 1 – Comparação entre sistemas similares · Figura 1 – Página pública do ArenaFácil | Mesmo corpo da baseline (rodapé 24). |
| 26 | 25 | Figura 2 – Página pública do ArenaPoint · Figura 3 – Página pública do SuaArena | Mesmo corpo da baseline (rodapé 25). |
| 27 | 26 | Figura 4 – Página pública do Qodra · Figura 5 – Página pública do Arena Manager | Mesmo corpo da baseline (rodapé 26). |
| 28 | 27 | 1.8 Pesquisas Relacionadas | Mesmo corpo da baseline (rodapé 27). |
| 29 | 28 | Moreira (2024), em pesquisa vinculada à Universidade de Brasília, | Três áreas clicáveis dirigidas à UnB. |
| 30 | 29 | CAPÍTULO II · 2. IDENTIDADE VISUAL | Chamada do Apêndice D e das variantes. |
| 31 | 30 | 2.1 Logotipos · Figura 6 – Logotipo principal horizontal do Court Time · Figura 7 – Logotipo principal vertical do Court Time | Mesmo corpo da baseline (rodapé 30). |
| 32 | 31 | Figura 8 – Ícone principal do Court Time · Figura 9 – Logotipo horizontal alternativo do Court Time | Mesmo corpo da baseline (rodapé 31). |
| 33 | 32 | Figura 10 – Logotipo vertical alternativo do Court Time · Figura 11 – Ícone alternativo do Court Time | Mesmo corpo da baseline (rodapé 32). |
| 34 | 33 | 2.2 Paleta de Cores · Quadro 2 – Paleta cromática da identidade visual do Court Time · 2.3 Tipografia | Mesmo corpo da baseline (rodapé 33). |
| 35 | 34 | 2.4 Briefing · 2.4.1 Público-alvo e usuários | Mesmo corpo da baseline (rodapé 34). |
| 36 | 35 | 2.4.2 Contexto, propósito e posicionamento · 2.4.3 Escopo, restrições e diferenciais da versão inicial | Concordância e continuidade do parágrafo. |
| 37 | 36 | 2.4.4 Fluxo principal de utilização | Mesmo corpo da baseline (rodapé 36). |
| 38 | 37 | 2.4.5 Tecnologias e requisitos de qualidade | Mesmo corpo da baseline (rodapé 37). |
| 39 | 38 | CAPÍTULO III · 3. LEVANTAMENTO DE REQUISITOS | Mesmo corpo da baseline (rodapé 38). |
| 40 | 39 | 3.1 Requisitos Funcionais | Mesmo corpo da baseline (rodapé 39). |
| 41 | 40 | 3.2 Requisitos Não Funcionais | Mesmo corpo da baseline (rodapé 40). |
| 42 | 41 | 3.3 Versionamento do Court Time | Mesmo corpo da baseline (rodapé 41). |
| 43 | 42 | CAPÍTULO IV · 4. MODELAGEM DE REQUISITOS · 4.1 Diagrama de Atores do Sistema · Quadro 3 – Atores e responsabilidades do Court Time | Mesmo corpo da baseline (rodapé 42). |
| 44 | 43 | Figura 12 – Papéis autenticados e acesso público · 4.2 Lista de Casos de Uso | Mesmo corpo da baseline (rodapé 43). |
| 45 | 44 | Quadro 4 – Lista de casos de uso do Court Time | Mesmo corpo da baseline (rodapé 44). |
| 46 | 45 | 4.3 Diagrama de Casos de Uso Geral | Mesmo corpo da baseline (rodapé 45). |
| 47 | 46 | Figura 13 – Casos de uso do aluno | Mesmo corpo da baseline (rodapé 46). |
| 48 | 47 | Figura 14 – Casos de uso da Secretaria e da Administração | Mesmo corpo da baseline (rodapé 47). |
| 49 | 48 | Figura 15 – Casos de uso do vigilante na portaria · 4.4 Atividades e verificação dos fluxos | Mesmo corpo da baseline (rodapé 48). |
| 50 | 49 | Quadro 5 – Rastreabilidade entre requisitos, operações e evidências | Quebras das células, fonte e leitura do Quadro 5. |
| 51 | 50 | 4.5 Regras e alcance da verificação | Dez na formalização, dez presentes na portaria e transcrição do formulário. |
| 52 | 51 | CAPÍTULO V · 5. ANÁLISE ORIENTADA A OBJETOS · 5.1 Diagrama de Classes | Chamada dos seis recortes e do apêndice. |
| 53 | 52 | Figura 16 – Classes do núcleo de reservas e agenda | Reserva e participante, papéis e nota de rascunho. |
| 54 | 53 | Figura 16 (continuação) – Agenda e bloqueios | Grade, bloqueios e quadra, com multiplicidades. |
| 55 | 54 | Figura 16 (continuação) – Identidade e auditoria | Dois papéis na auditoria e quatro na reserva. |
| 56 | 55 | Figura 17 – Classes de documentação, contribuição e portaria | FK de documento e sua navegação inversa. |
| 57 | 56 | Figura 17 (continuação) – Contribuição, ajustes e crédito | Unicidade da remarcação e origem opcional do crédito. |
| 58 | 57 | 5.2 Dicionário de Mensagens | Repasse e registro adicional, conferidos com PagamentoAdicional. |
| 59 | 58 | Quadro 6 – Dicionário de mensagens e retornos | Continuidade do dicionário de mensagens. |
| 60 | 59 | Texto literal ou retorno        Condição e | Continuação e encerramento do quadro. |
| 61 | 60 | CAPÍTULO VI · 6. TELAS DO SISTEMA | Mesmo corpo da baseline (rodapé 58). |
| 62 | 61 | Figura 18 – Página inicial: apresentação e acesso ao sistema — recorte móvel · Figura 19 – Autenticação: entrada com conta cadastrada — recorte móvel | Mesmo corpo da baseline (rodapé 59). |
| 63 | 62 | Figura 20 – Painel administrativo: totais e acesso às solicitações — recorte móvel · Figura 21 – Consulta da quadra: seleção de data — recorte móvel | Mesmo corpo da baseline (rodapé 60). |
| 64 | 63 | Figura 22 – Formulário: escolha da data da solicitação — recorte móvel | Mesmo corpo da baseline (rodapé 61). |
| 65 | 64 | Figura 23 – Dez participantes: contagem para formalização — recorte ampliado | Mesmo corpo da baseline (rodapé 62). |
| 66 | 65 | Figura 24 – Documentos: acompanhamento da versão enviada — recorte móvel · Figura 25 – Solicitação cancelada: preservação das etapas anteriores —… | Mesmo corpo da baseline (rodapé 63). |
| 67 | 66 | Figura 26 – Secretaria: conferência da versão recebida — recorte ampliado | Mesmo corpo da baseline (rodapé 64). |
| 68 | 67 | Figura 27 – Contribuição presencial: valor e reserva vinculada — recorte móvel · Figura 28 – Administração: fila de solicitações aptas à análise —… | Mesmo corpo da baseline (rodapé 65). |
| 69 | 68 | Figura 29 – Administração: cadastro do funcionamento semanal — recorte móvel · Figura 30 – Vigilante: consulta sem reservas autorizadas no período —… | Mesmo corpo da baseline (rodapé 66). |
| 70 | 69 | Figura 31 – Liberação concluída: 13 presentes — recorte ampliado | Mesmo corpo da baseline (rodapé 67). |
| 71 | 70 | CAPÍTULO VII · 7. TECNOLOGIAS UTILIZADAS · 7.1 Organização das tecnologias · 7.2 Documentação, pesquisa e apoio | Mesmo corpo da baseline (rodapé 68). |
| 72 | 71 | Figura 32 – Ferramentas de documentação e apoio do Court Time · 7.2.1 Apoio de inteligência artificial e responsabilidade autoral | Mesmo corpo da baseline (rodapé 69). |
| 73 | 72 | 7.3 Tecnologias de programação por responsabilidade | Mesmo corpo da baseline (rodapé 70). |
| 74 | 73 | Figura 33 – Tecnologias executadas pelo Court Time, por responsabilidade | Mesmo corpo da baseline (rodapé 71). |
| 75 | 74 | Figura 34 – Arquitetura da aplicação Court Time | Mesmo corpo da baseline (rodapé 72). |
| 76 | 75 | 7.4 Criação e preparação das imagens · Figura 35 – Modelagem e preparação de imagens | Mesmo corpo da baseline (rodapé 73). |
| 77 | 76 | 7.5 Testes, hospedagem e infraestrutura | Mesmo corpo da baseline (rodapé 74). |
| 78 | 77 | Figura 36 – Testes, integração e infraestrutura demonstrativa · 7.6 Resultados, versões e evidências de validação · 7.6.1 Testes em ambiente isolado ·… | Mesmo corpo da baseline (rodapé 75). |
| 79 | 78 | 7.6.3 Publicações demonstrativas | Demonstração confirmada pelo grupo, sem SHA histórico. |
| 80 | 79 | Quadro 7 – Marcos do desenvolvimento e da validação · 7.7 Escopo funcional e alcance dos testes | Quadro 7, cabeçalhos, marcos e links preservados. |
| 81 | 80 | CONSIDERAÇÕES FINAIS | Cinco parágrafos idênticos no Word. |
| 82 | 81 | REFERÊNCIAS BIBLIOGRÁFICAS | Mesmo corpo da baseline (rodapé 79). |
| 83 | 82 | FRANCISCO, Arthur Amancio et al. Pesquisa de opinião — Court Time: instrumento | Registro de Moreira corresponde ao destino do rodapé 28. |
| 84 | 83 | POSTGRESQL GLOBAL DEVELOPMENT GROUP. PostgreSQL 18 documentation: | Mesmo corpo da baseline (rodapé 81). |
| 85 | 84 | GLOSSÁRIO | Mesmo corpo da baseline (rodapé 82). |
| 86 | 85 | Classe — Estrutura que reúne atributos e comportamentos de elementos com | Mesmo corpo da baseline (rodapé 83). |
| 87 | 86 | Java — Linguagem utilizada para implementar as entidades, os serviços e as regras | Mesmo corpo da baseline (rodapé 84). |
| 88 | 87 | Runtime — Código e ambiente efetivamente utilizados durante a execução da | Mesmo corpo da baseline (rodapé 85). |
| 89 | 88 | APÊNDICE A – DIAGRAMA ENTIDADE-RELACIONAMENTO · Figura 37 – DER de reservas e agenda do Court Time | Mesmo corpo da baseline (rodapé 86). |
| 90 | 89 | Figura 37 (continuação) – Disponibilidade e bloqueios | Mesmo corpo da baseline (rodapé 87). |
| 91 | 90 | Figura 38 – DER documental e financeiro do Court Time | Mesmo corpo da baseline (rodapé 88). |
| 92 | 91 | Figura 38 (continuação) – Ajustes e pagamentos adicionais | Mesmo corpo da baseline (rodapé 89). |
| 93 | 92 | APÊNDICE B – QUESTIONÁRIO DE VIABILIDADE · Gráfico 1 – Experiência com a utilização da quadra | Mesmo corpo da baseline (rodapé 90). |
| 94 | 93 | Gráfico 2 – Conhecimento do processo de solicitação · Gráfico 3 – Dificuldade para consultar a disponibilidade | Mesmo corpo da baseline (rodapé 91). |
| 95 | 94 | Gráfico 4 – Dificuldades no processo atual · Gráfico 5 – Interesse em consultar horários pelo sistema | Mesmo corpo da baseline (rodapé 92). |
| 96 | 95 | Gráfico 6 – Interesse em solicitar o uso pelo sistema · Gráfico 7 – Informações consideradas importantes | Mesmo corpo da baseline (rodapé 93). |
| 97 | 96 | Gráfico 8 – Preferência de comunicação sobre reservas · Gráfico 9 – Dispositivo provável de acesso | Mesmo corpo da baseline (rodapé 94). |
| 98 | 97 | Gráfico 10 – Percepção sobre a organização do uso da quadra | Mesmo corpo da baseline (rodapé 95). |
| 99 | 98 | correspondência não demonstra que cada  solicitação da pesquisa tenha sido | Mesmo corpo da baseline (rodapé 96). |
| 100 | 99 | Tabela 1 – Frequências das questões fechadas (N = 28) | Artigo feminino e título da Tabela 1. |
| 101 | 100 | Q.                         Alternativa                    n  % de 28 | Mesmo corpo da baseline (rodapé 98). |
| 102 | 101 | Gráfico 11 – Interesse em consultar horários · Gráfico 12 – Interesse em solicitar reserva pelo sistema | Mesmo corpo da baseline (rodapé 99). |
| 103 | 102 | Gráfico 13 – Dificuldades identificadas no processo atual · Gráfico 14 – Informações consideradas mais importantes | Mesmo corpo da baseline (rodapé 100). |
| 104 | 103 | Gráfico 15 – Dispositivo provável de acesso · Gráfico 16 – Avaliação do potencial de organização | Mesmo corpo da baseline (rodapé 101). |
| 105 | 104 | APÊNDICE C – INSTRUMENTO DA PESQUISA | Mesmo corpo da baseline (rodapé 102). |
| 106 | 105 | Experiência atual | Mesmo corpo da baseline (rodapé 103). |
| 107 | 106 | • Talvez | Mesmo corpo da baseline (rodapé 104). |
| 108 | 107 | • Principalmente pelo computador | Mesmo corpo da baseline (rodapé 105). |
| 109 | 108 | APÊNDICE D – GUIA DAS VARIANTES DA MARCA | Correspondência das seis variantes e do Quadro 2. |
| 110 | 109 | APÊNDICE E – FONTES DAS MARCAS DE TECNOLOGIAS | Mesmo corpo da baseline (rodapé 107). |
| 111 | 110 | APÊNDICE F – DICIONÁRIO E MODELO INTEGRAL DE CLASSES · Quadro 8 – Classes persistidas no Court Time | Abertura do dicionário, quadro de classes e paginação. |
| 112 | 111 | Quadro 9 – Dicionário de atributos essenciais do Court Time | Continuação de classes, identificadores e associação única. |
| 113 | 112 | Atributo e tipo Java                Finalidade e condição de persistência | Dicionário de atributos, continuidade das células e alinhamento. |
| 114 | 113 | Atributo e tipo Java                Finalidade e condição de persistência | Dicionário de atributos, continuidade das células e alinhamento. |
| 115 | 114 | Atributo e tipo Java                Finalidade e condição de persistência | Dicionário de atributos, continuidade das células e alinhamento. |
| 116 | 115 | Atributo e tipo Java                Finalidade e condição de persistência | Dicionário de atributos, continuidade das células e alinhamento. |
| 117 | 116 | Apêndice F – AjusteContribuicaoApm (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 118 | 117 | Apêndice F – AuditoriaUsuario (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 119 | 118 | Apêndice F – BloqueioQuadra (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 120 | 119 | Apêndice F – BloqueioSemanalQuadra (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 121 | 120 | Apêndice F – ConferenciaDocumento (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 122 | 121 | Apêndice F – ContribuicaoApm (1/2) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 123 | 122 | Apêndice F – ContribuicaoApm (2/2) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 124 | 123 | Apêndice F – DisponibilidadeQuadra (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 125 | 124 | Apêndice F – DocumentoReserva (1/2) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 126 | 125 | Apêndice F – DocumentoReserva (2/2) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 127 | 126 | Apêndice F – PagamentoAdicional (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 128 | 127 | Apêndice F – ParticipanteReserva (1/2) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 129 | 128 | Apêndice F – ParticipanteReserva (2/2) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 130 | 129 | Apêndice F – Quadra (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 131 | 130 | Apêndice F – Reserva (1/3) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 132 | 131 | Apêndice F – Reserva (2/3) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 133 | 132 | Apêndice F – Reserva (3/3) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 134 | 133 | Apêndice F – Usuario (1/1) | Conferência dos membros na fonte, no SVG e no PDF. Painel vetorial. |
| 135 | 134 | ANEXO A – FORMULÁRIO INSTITUCIONAL DE IDENTIFICAÇÃO | Crase corrigida e vínculo com o formulário em branco. |
| 136 | 135 | Formulário institucional em imagem | Fac-símile do formulário, primeira folha. |
| 137 | 136 | Formulário institucional em imagem | Fac-símile do formulário, segunda folha. |

**Pendências externas.** O SHA do dia da banca permanece indeterminado. Só um registro contemporâneo que vincule apresentação e deploy permitiria acrescentá-lo. A assinatura, a avaliação e qualquer adoção institucional dependem dos responsáveis. Nenhum desses fatos foi tomado como comprovado nesta auditoria.
