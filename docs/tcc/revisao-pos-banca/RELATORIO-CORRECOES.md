# Relatório de correções da banca

## Court Time · Revisão de 4 de dezembro de 2026

O trabalho partiu do **SPRINT 4** do Drive, atualizado em 3 de dezembro. O DOCX foi editado diretamente a partir dessa cópia. Dedicatória, agradecimentos, instrumento de pesquisa, dados agregados, imagens da interface e ficha de aprovação vieram do arquivo do grupo. A comparação com a documentação e com o PDF de 82 páginas mantido no histórico de preparação mostrou diferenças de estrutura e paginação, por isso a revisão manteve o DOCX do Drive como autoridade editorial.

O arquivo-base de 120 páginas foi preservado integralmente na área de trabalho. SHA-256 `4bc379e67e971ab1cde80fc19e6adc7c5dcc29512a781269d38310ef037688c1`. [Fonte do SPRINT 4](https://docs.google.com/document/d/1Gaj7tgQGA2BelBZTe0MtSgh5MfcWEr7G/edit)

## Entregáveis e contagem

| Elemento | SPRINT 4 | Revisão |
| --- | ---: | ---: |
| Páginas físicas em PDF | 120 | 137 |
| Figuras numeradas | 38 | 38 |
| Gráficos numerados | 16 | 16 |
| Quadros | 9 | 9 |
| Tabelas numeradas | 0 | 1 |
| Referências bibliográficas | 26 | 29 |

O conjunto revisado inclui 38 figuras numeradas. Nove figuras técnicas, distribuídas em 17 painéis, foram redesenhadas para leitura em A4. O Anexo A contém as duas folhas do formulário em branco. A tabela de frequências da pesquisa passou de Quadro 7 a Tabela 1 por ter conteúdo predominantemente numérico. O Quadro 7 atual descreve os marcos do desenvolvimento.

## Referências bibliográficas

Foram mantidas as entradas de Jannuzzi, Falsarella e Sugahara (2014), W3C (2004), Pinedo (2022) e NIST (2004), com conferência das obras e ajuste das passagens citadas. A referência do NIST identifica o padrão FIPS PUB 199 e a discussão delimita o alcance da fonte.

As referências acrescentadas são a Lei Geral de Proteção de Dados Pessoais, registro da publicação com bloqueios semanais e seção sobre bloqueios explícitos da documentação PostgreSQL, que antes dividia uma entrada com as restrições. Foram completados os autores de Draw Code, Ferraiolo et al. e Lima et al., ajustados os endereços do manual da Etec, da dissertação de Moreira e do artigo de Santos e Ferreira e uniformizados DOI, edição e datas nos registros pertinentes. A atribuição da epígrafe remete à matéria da National Library of Medicine. O caderno bibliográfico lista as 29 correspondências.

## Versão técnica e modelagem

A modelagem foi conferida contra a publicação demonstrativa documentada em 6 de novembro, vinculada ao commit `ffe12a29f5dc71a60f73432f44268480765ef52a`. Esse identificador registra a referência técnica dos diagramas. O código confirma 13 classes mapeadas como entidades, incluindo BloqueioSemanalQuadra. O modelo relacional foi conferido contra o esquema inicial e o script de criação dos bloqueios semanais, com 27 chaves estrangeiras no conjunto. A contagem diz respeito a esse esquema, conforme registrado no projeto. [Publicação no GitHub](https://github.com/arthur-amancio/CourtTime/pull/97)

As Figuras 12 a 17, 34, 37 e 38 têm acabamento UML clássico no diagrams.net Desktop, com fundo branco, preenchimento amarelo-claro e contornos escuros. O modelo reúne 17 painéis das figuras numeradas e 18 painéis de classes no Apêndice F. A Figura 14 dá mais espaço entre o pagamento adicional e a confirmação de repasse. Na Figura 16A, Reserva ocupa o centro das associações com Usuario, Quadra e ParticipanteReserva. A seção 4.5 registra o mínimo de 10 elegíveis na formalização e as condições de liberação na portaria. O arquivo multipágina contém caixas, textos e conectores editáveis. Os SVG foram exportados localmente, e o DER integral continua no acervo editável.

O código de ContribuicaoApmService, o mapeamento e o esquema de AjusteContribuicaoApm e os testes correspondentes sustentam a explicação do registro anterior e novo, da autoria, do instante e da justificativa. A reserva, o crédito e o adicional mantêm funções próprias no texto. [Implementação Java](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/src/main/java/br/com/courttime/service/ContribuicaoApmService.java)

## Terminologia, anexos e paginação

A revisão padronizou Etec e Vigilante, explicou o identificador SEGURANCA e manteve as capturas reais que exibem “Segurança”. A atualização desse rótulo na interface foi registrada como trabalho futuro. Os estrangeirismos foram revistos no contexto de uso e as abreviaturas e siglas foram conferidas contra o texto, os modelos e o formulário. Para a folha de rosto foi mantida a fórmula do modelo da escola, com a modalidade integrada explicitada. [Curso no Centro Paula Souza](https://www.cps.sp.gov.br/cursos-etec/informatica-para-internet/)

O **Apêndice E** passou a reunir as fontes das marcas, preservando as atribuições necessárias. As evidências técnicas relevantes passaram para a seção 7.6. Os registros detalhados continuam vinculados a seus commits, propostas de integração e execuções no repositório.

O manual da Etec orientou as margens, os títulos, o rodapé e os líderes pontilhados. As listas e o sumário usam referências de página nativas no Word. O PDF foi exportado em ambiente compatível com DOCX, com verificação de **130 entradas**: 38 figuras, 16 gráficos, nove quadros, uma tabela e 66 títulos do sumário. Os blocos de títulos, imagens e fontes foram ajustados em conjunto. As capturas móveis foram agrupadas em pares, conservando os dados fictícios e a identidade da interface. [Manual da Etec](https://etecfernandopolis.com.br/site/regulamentos/arquivo/Manual%20de%20TCC%20e%20Metodologias_2024.pdf)

A revisão pré-entrega partiu de 8f3383e. O PDF tem 137 páginas e 130 entradas conferidas nas listas e no sumário. As Figuras 16 e 17 ocupam os rodapés 52–57. Os compartimentos completos do Apêndice F ocupam os rodapés 116–133. A matriz de métodos documenta as 243 declarações Java, com arquivo, linha, assinatura e painel. A conferência visual em A4 incluiu a leitura em escala de cinza. A conclusão, as confirmações do grupo, as capturas e os gráficos foram preservados.

## Confirmações do grupo

- **Versão exibida na banca.** Na banca, foi demonstrada a versão hospedada no Render, conforme confirmação do grupo. O histórico do repositório registra publicações em 4 e 6 de novembro. O roteiro e os slides consultados não identificam o deploy usado durante a apresentação. O commit exato da demonstração não foi confirmado. [Publicação de 4 de novembro](https://github.com/arthur-amancio/CourtTime/pull/94) e [registro de 6 de novembro](https://github.com/arthur-amancio/CourtTime/blob/1fb3cf7/docs/evidencias-bloqueios-semanais/publicacao-20261106.json).
- **Mínimo de participantes.** O grupo confirmou a regra implementada. A formalização exige pelo menos dez pessoas elegíveis no total, somadas as categorias Aluno e Outro. O trecho “10 (dez) alunos” foi reproduzido do formulário original da Etec, cuja redação foi preservada. Uma alteração formal do formulário dependeria de aprovação da escola. [Regra R02 do projeto](https://github.com/arthur-amancio/CourtTime/blob/ffe12a29f5dc71a60f73432f44268480765ef52a/docs/regras-etec.md#r02--quantidade-de-participantes).
- **Conclusão.** A redação abaixo está pronta para a avaliação dos integrantes. A pesquisa com 28 respostas é tratada como exploratória e a adoção institucional permanece uma possibilidade.

## Considerações finais

O desenvolvimento do Court Time surgiu da necessidade de organizar o agendamento e o uso da quadra esportiva da Etec Professor Armando José Farinazzo. A análise do procedimento adotado pela escola apontou dificuldades para consultar horários, acompanhar pedidos e reunir as informações necessárias à autorização de uso. A pesquisa exploratória, com 28 respostas, ajudou a identificar quais informações os alunos consideravam prioritárias.

O trabalho atingiu o objetivo de desenvolver uma aplicação para apoiar esse processo. A partir das regras da escola, o grupo definiu as responsabilidades dos envolvidos e reuniu, em um único ambiente, o acompanhamento das solicitações e o registro das decisões. Os testes verificaram situações previstas no procedimento, entre elas a prevenção de conflitos de horário e o cumprimento das condições para a liberação da quadra. A demonstração permitiu apresentar o funcionamento da aplicação com dados fictícios.

Durante o projeto, os integrantes aplicaram conhecimentos adquiridos no Ensino Médio Integrado ao Curso Técnico em Informática para Internet. A análise de requisitos, a modelagem de dados, a programação e os testes foram usados para transformar as regras levantadas na escola em um sistema funcional. O trabalho em equipe também foi necessário para conciliar as necessidades dos alunos com as atribuições dos profissionais que participam do processo.

Os resultados demonstram o funcionamento da aplicação nos cenários avaliados. Os efeitos sobre a rotina da escola ainda precisam ser observados em uso institucional. Um projeto piloto, caso a Etec decida adotar a aplicação, permitiria acompanhar as tarefas de alunos e profissionais, avaliar a facilidade de uso e identificar ajustes de linguagem e de navegação.

O Court Time oferece à escola uma forma de reunir informações hoje distribuídas por diferentes etapas e registros, preservando a responsabilidade dos profissionais pelas decisões sobre o uso da quadra. O projeto mostra como a formação técnica pode contribuir para resolver um problema observado no próprio ambiente escolar.
