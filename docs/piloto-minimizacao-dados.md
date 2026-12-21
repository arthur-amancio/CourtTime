# Matriz piloto de minimização de RM/RG

**Escopo:** revisão estática do commit `01b18fb759047290565428c579192b28250b353c` na branch `feat/ui-v2-piloto-etec-validacao`. Este documento propõe revisão; não altera a aplicação nem decide a política institucional da Etec.

## Matriz de necessidade

| Perfil / tela | Evidência no código | Necessidade funcional | Orientação piloto |
|---|---|---|---|
| Aluno — lista e formulário de participantes | `templates/solicitacoes/participantes/lista.html` exibe RM/RG; `formulario.html` coleta e permite editar | **Necessário** para conferir a lista que alimenta o formulário institucional e corrigir cadastro. A lista está limitada à solicitação do próprio usuário pelo fluxo de controller/service. | Manter para o proprietário da solicitação. Evitar replicar em listagens gerais ou mensagens de erro/log. |
| Aluno — lista de solicitações, detalhe, agenda e horários | `templates/solicitacoes/lista.html`, `detalhe.html` e `formulario.html`; a agenda pública está em `templates/quadra.html` tratam status, data, finalidade e disponibilidade; não mostram RM/RG | **Não necessário** para escolher horário ou acompanhar estado. | Confirmar via critério que páginas de agenda/listagem não serializam nem renderizam RM/RG. |
| Secretaria — fila e detalhe de conferência de PDF | `templates/secretaria/documentos/lista.html` e `detalhe.html`; detalhe oferece PDF e metadados | **Decisão institucional:** a conferência do PDF pode exigir comparar a relação nominal com os dados do cadastro, mas a tela pode já permitir isso pelo documento. | Confirmar se RM/RG precisa estar visível na interface de conferência. Se sim, manter só no detalhe/fila de trabalho documental; se não, remover da resposta/tela de secretaria. Não há indício estático de RM/RG na lista de contribuições. |
| Administração — detalhe da solicitação | `templates/admin/solicitacoes/detalhe.html` apresenta tabela com nome, RM/RG, categoria e presença; serviço detalha participantes para aprovação | **Decisão institucional:** aprovação exige validar participantes, mas o código não demonstra que RM/RG seja necessário à decisão administrativa. | Confirmar necessidade. Se não for necessária, ocultar RM/RG nessa tela; se for, restringir ao detalhe autenticado e não às listas/indicadores. |
| Administração — fila, reservas autorizadas e histórico | `templates/admin/solicitacoes/lista.html` usa contagens/situação e detalhes resumidos | **Não necessário** para triagem por estado, data e disponibilidade. | Manter ausente de lista, busca, exportação e notificações. |
| Portaria/Segurança — agenda de reservas | `templates/seguranca/reservas/lista.html` lista reservas por data e permite abrir detalhe; não mostra RM/RG | **Não necessário** para selecionar a reserva. | Manter ausente da lista de agenda. |
| Portaria/Segurança — detalhe e conferência de entrada | `templates/seguranca/reservas/detalhe.html` declara “Identificação dos participantes”, mostra RM/RG e oferece inclusão de pessoa com RM/RG | **Necessário** segundo o fluxo explícito de conferir identidade e presença. | **Manter RM/RG no detalhe** para a reserva autorizada e o período operacional. Não remover identificadores necessários à portaria. Confirmar com a Etec se o acesso fora do dia/período pode ser reduzido. |

## Fatos e decisões pendentes

- **Fato:** a agenda da Segurança não renderiza RM/RG; o detalhe de portaria usa o identificador para conferência de entrada. Referência: `templates/seguranca/reservas/lista.html` e `templates/seguranca/reservas/detalhe.html`.
- **Fato:** o aluno vê RM/RG na lista da própria solicitação; o formulário oficial também é preenchido com dados dos participantes (`templates/solicitacoes/documentos/lista.html`).
- **Decisão a confirmar com a Etec:** se Secretaria e Administração precisam visualizar RM/RG diretamente nas telas de conferência/aprovação ou se o PDF/contagens e demais dados atendem à função. Não inferir que um perfil autorizado precisa de todos os atributos.
- **Hipótese de minimização:** a agenda e listas resumidas não precisam do identificador; confirmar que nenhuma integração/exportação fora das telas analisadas adiciona esse campo.

## Critérios de aceite verificáveis

1. Para telas de agenda, filas e resumos acima classificados como “não necessário”, resposta HTML/JSON não contém valor nem campo RM/RG (incluindo atributos ocultos, dados de formulário e payloads auxiliares).
2. A tela de aluno continua mostrando o identificador somente para participantes de solicitação própria; acesso a solicitação alheia permanece negado.
3. O detalhe da portaria conserva RM/RG dos participantes da reserva acessível e o fluxo de conferir presença continua funcional; a lista de agenda continua sem esse dado.
4. A decisão da Etec para Secretaria/Administração fica registrada e refletida em testes de presença/ausência por perfil. Testes usam dados sintéticos.
5. Nenhum RM/RG, nome de participante ou conteúdo do PDF aparece em logs de aplicação gerados por caminhos de sucesso ou erro; eventos registram apenas contexto técnico mínimo.

## Menor ajuste futuro

Após a decisão da Etec, alterar apenas os modelos/dtos ou as expressões Thymeleaf das telas de Secretaria/Administração aprovadas para ocultar o campo onde desnecessário, e acrescentar testes de resposta para os perfis afetados. Preservar integralmente a coluna e o fluxo do detalhe da Portaria. Não alterar entidades, armazenamento de PDFs ou regras de autorização sem evidência de necessidade.
