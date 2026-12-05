# Inventário e verificação dos diagramas

A revisão pré-entrega partiu de `8f3383e`. O acabamento anterior partiu do commit [404c23b](https://github.com/arthur-amancio/CourtTime/commit/404c23b4d14c910e70b736f9f16452c582cf08be). A referência técnica foi [ffe12a29](https://github.com/arthur-amancio/CourtTime/tree/ffe12a29f5dc71a60f73432f44268480765ef52a). Na banca, o grupo demonstrou a versão hospedada no Render. O commit exato apresentado continua sem confirmação.

## Acervo encontrado e ferramenta usada

O ZIP de base continha 11 fontes DOT, 11 SVG e um arquivo de leitura. A monografia tinha nove figuras técnicas numeradas e uma imagem complementar de serviços. O histórico do Git também contém um arquivo combinado e nove arquivos individuais no formato Draw.io. A busca por projetos Astah nos arquivos locais, no histórico Git e no Drive conectado não encontrou um .asta ou .jude do grupo. [Modelos históricos](https://github.com/arthur-amancio/CourtTime/tree/c456d6f020c611a36c6d43d37f02a4ec86f5cda3/docs/tcc/modelagem-profissional/fontes)

O instalador oficial do Astah UML 12 para Linux foi baixado e extraído em um diretório isolado. O exportador oficial, testado com o projeto de exemplo do fabricante, exigiu Java 25.0.3 ou posterior. A sessão tinha Java 21.0.13 e nenhuma licença do grupo disponível. O guia da API exige uma instalação do Astah UML ou Professional. Os termos de avaliação do pacote limitam a distribuição dos resultados à própria avaliação. A rodada anterior usou **PlantUML 1.2025.10 local**, com ajustes de posição de rótulos e ligações nos SVG. O uso histórico do Astah foi mantido na seção 7.2. [API oficial](https://astah.net/support/astah-api/) · [Instalador e termos oficiais](https://astah.net/downloads/)

## Acabamento e fonte editável

O **diagrams.net Desktop 32.8.0** foi usado localmente. O arquivo [courttime-diagramas.drawio](courttime-diagramas.drawio) é a fonte de edição dos 35 painéis. Cada aba corresponde a um painel. Os componentes usam fundo branco, preenchimento amarelo-claro (#FFF4C2), texto e traços escuros. Os compartimentos, os rótulos e os conectores são objetos do editor. Diagramas históricos do repositório serviram de referência para a estrutura UML. [Modelos históricos](https://github.com/arthur-amancio/CourtTime/tree/c456d6f020c611a36c6d43d37f02a4ec86f5cda3/docs/tcc/modelagem-profissional/fontes) · [Diagrams.net Desktop](https://github.com/jgraph/drawio-desktop/releases/tag/v32.8.0)

O arquivo foi reaberto no diagrams.net e exportado em XML e SVG. Em uma cópia de verificação, o texto de uma classe, a posição de uma caixa e a ancoragem de um conector foram alterados separadamente. As três mudanças apareceram na reexportação vetorial. A exportação usa texto SVG. O registro de inspeção e as medidas no PDF constam do relatório de auditoria. O Word incorpora os SVG e mantém PNG de compatibilidade. O PDF mantém as figuras vetoriais. As páginas foram conferidas em cor e em escala de cinza.

## Conferência por figura

| Figura e painel | Alteração de leitura | Evidência consultada na referência técnica |
| --- | --- | --- |
| 12 A — Perfis autenticados | Quatro atores UML independentes. | Enumeração Perfil e autorização de perfis em SecurityConfig. |
| 12 B — Acesso público | Ator Visitante fora da fronteira. Consulta pública e entrada no sistema. | InicioController, configuração de autenticação em SecurityConfig e testes de navegação inicial. |
| 13 — Aluno | Uma coluna de ações. A verificação de disponibilidade recebe as duas dependências de inclusão. | QuadraController, ReservaService.criarSolicitacao e criarRemarcacao, ParticipanteReservaController, FormularioOficialController e DocumentoReservaController. Testes SolicitacaoReservaControllerTest, ParticipanteReservaServiceTest e DocumentoReservaControllerTest. |
| 14 A — Secretaria | Conferência, contribuição, ajuste, recebimento adicional e repasse em ações distintas. Espaço ampliado entre pagamento adicional e confirmação de repasse. | SecretariaDocumentoController, SecretariaContribuicaoController, testes dos dois controladores e ContribuicaoApmPostgreSqlIntegrationTest. |
| 14 B — Administração | Análise, decisões, agenda e usuários em ações próprias. Aprovar inclui revalidar disponibilidade. | AdminSolicitacaoController, AdminQuadraController, AdminUsuarioController e ReservaService.aprovar. Testes ReservaPostgreSqlIntegrationTest e AdministracaoQuadraPostgreSqlIntegrationTest. |
| 15 — Portaria | Um ator e cinco ações. Liberar inclui verificar condições. Registrar presenças e acrescentar participante são ações independentes. | SegurancaReservaController, ConsultaSegurancaService e PortariaService.liberarQuadra. Testes SegurancaReservaControllerTest e PortariaPostgreSqlIntegrationTest. |
| 16 A — Núcleo do domínio | Reserva e ParticipanteReserva expõem as operações de intervalo, revisão, presença e liberação. | Usuario, Quadra, Reserva e ParticipanteReserva. Solicitante e quadra obrigatórios. Zero a muitos participantes. A autorrelação de remarcação é opcional e única em ambos os sentidos. |
| 16 B — Agenda | Relações com a quadra agrupadas por disponibilidade, bloqueio pontual e semanal. | DisponibilidadeQuadra, BloqueioQuadra e BloqueioSemanalQuadra, cada uma com quadra obrigatória. CalendarioDisponibilidadeServiceTest. |
| 16 C — Identidade e auditoria | Operador, usuário afetado e quatro papéis da reserva. | AuditoriaUsuario e Reserva, obrigatoriedade do solicitante e papéis opcionais de análise, cancelamento e liberação. |
| 17 A — Documentação | Caminho da reserva e das versões do documento à conferência e à contribuição. | DocumentoReserva, ConferenciaDocumento e ContribuicaoApm. Até uma conferência por versão e uma contribuição por reserva. Conferência obrigatória para a contribuição. |
| 17 B — Contribuição e portaria | Ajustes, crédito e remarcação com FK única opcional. | A associação contribuicaoOrigem em ContribuicaoApm é ManyToOne e opcional. AjusteContribuicaoApm exige contribuição. PagamentoAdicional exige reserva. Testes de contribuição e portaria. |
| 17 C — Portaria | Pagamento adicional e reserva, com aguardaRepasse e confirmarRepasse. | PagamentoAdicional e PortariaService. |
| Apêndice F — 18 painéis | Campos e operações integrais em compartimentos. | [Matriz de métodos](matriz-metodos.csv) e [associações](associacoes.csv). |
| 34 — Arquitetura | Fronteira Spring Boot, com acesso web, serviços, persistência e arquivos separados. | Configuração Spring, DocumentoS3Config, DocumentoStorageLocal, DocumentoStorageS3 e DocumentoReservaPostgreSqlIntegrationTest. |
| 37 A — DER de reservas | PKs e FKs de solicitante, quadra, participantes e remarcação. | schema-inicial-demo.sql e entidades Reserva e ParticipanteReserva. Remarcação com FK opcional e única. |
| 37 B — DER da agenda | Três tabelas vinculadas à quadra, com vigência do bloqueio semanal. | schema-inicial-demo.sql, 20261105-bloqueios-semanais.sql e teste de integração da administração da quadra. |
| 38 A — DER de documentos | FKs únicas de conferência e contribuição. | Unicidade de documento_id em conferencias_documento e restrições uk_contribuicoes_apm_reserva e uk_contribuicoes_apm_conferencia. |
| 38 B — DER financeiro | Crédito com referência que aceita nulo, histórico de ajustes e adicionais vinculados à reserva. | Esquema SQL, mapeamento JPA e testes de integração de contribuição e portaria. |

A formalização requer pelo menos dez pessoas elegíveis no total, somadas as categorias Aluno e Outro. A nota abaixo do primeiro painel da Figura 16 explica que 0..* inclui rascunhos e identifica o mínimo exigido para formalizar a reserva. O mínimo de dez presentes na portaria pertence à validação de liberação. As classes mostram entidades do domínio e mantêm os serviços descritos no texto. O Apêndice F e o DER integral preservam a consulta aos demais campos e vínculos, incluindo a auditoria de usuários. [Entidades e mapeamento](https://github.com/arthur-amancio/CourtTime/tree/ffe12a29f5dc71a60f73432f44268480765ef52a/src/main/java/br/com/courttime/entity) · [Testes da referência](https://github.com/arthur-amancio/CourtTime/tree/ffe12a29f5dc71a60f73432f44268480765ef52a/src/test/java/br/com/courttime)

As figuras 1 a 11, 18 a 33, 35 e 36, os 16 gráficos e as imagens originais do Anexo A foram preservados. O DER integral em DOT e SVG continua no ZIP.
