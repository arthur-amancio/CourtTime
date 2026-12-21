# Court Time — checklist do piloto na Etec

Base de comparação: versão demonstrada na banca, commit [c7e6c51](https://github.com/arthur-amancio/CourtTime/commit/c7e6c51b68d4f04781bf9daacb213ce1a9392f0e). Este arquivo registra decisões e critérios de aceite, não muda regras da escola. Marque um item como concluído só com evidência. Se demo, README e orientação institucional divergirem, registre a diferença e confirme antes de alterar a regra.

| ID | Entrega | Como conferir | Estado |
| --- | --- | --- | --- |
| CT-01 | Horário do histórico no fuso de São Paulo | Em servidor UTC, um registro de 21/12 às 01:15 UTC aparece no dia 20/12 às 22:15; reserva de 08:00 a 09:00 permanece igual. | [PR #106](https://github.com/arthur-amancio/CourtTime/pull/106), CI integrada aprovada em PostgreSQL 16/18 e Docker; sem publicação. |
| CT-02 | Reserva do aluno com situação, data, horário e próxima ação | No celular e no PC, aluno identifica o que fazer sem abrir menu. Mostrar no máximo uma ação principal quando houver ação. Usar cores institucionais como detalhe e preservar navegação por teclado. | Implementado no #108; revisão visual isolada e CI verde; jornada completa pendente. |
| CT-03 | Participantes e documentos sem retrabalho | Mostrar progresso da lista sem alterar o mínimo; avisar duplicidade e manter os campos quando houver erro. Diferenciar “PDF recebido” de “reserva aprovada”; PDF devolvido mostra o motivo e permite corrigir a mesma solicitação se as regras e o prazo permitirem. | Progresso e duplicidade no #109/#110; CI verde; jornada completa pendente. |
| CT-04 | Outro horário após recusa de agenda | Mostrar motivo, manter a recusa original e abrir novo rascunho. Permitir reutilizar a lista para revisão, mas nunca aprovar ou reutilizar PDF, presença ou pagamento automaticamente. Se já houve cobrança, encaminhar à Secretaria/APM antes de nova cobrança. Não mudar a remarcação existente após cancelamento institucional. | Proposta; confirmar a regra para identificar recusas de agenda e tratar pagamentos. |
| CT-05 | Telas de trabalho por perfil | Secretaria abre na fila de documentos, com acesso às contribuições; Portaria abre na agenda do dia; Administração prioriza solicitações e agenda, com configurações separadas. Medir cliques e tempo antes/depois, sem confundir tempo de uso com partida a frio do servidor. | Planejado. |
| CT-06 | Agenda e segurança do piloto | Testar bloqueios, dois pedidos pelo mesmo horário, reenvio sem duplicar ações e acesso por perfil e vínculo de cada registro. Usar dois alunos fictícios, verificar PDFs privados e logs sem dados sensíveis; ensaiar restauração, sem testar em base real. | Obrigatório antes de uso com alunos. |
| CT-07 | Consulta institucional por RM/RA ou nome | Confirmar acesso oficial e aprovado com Etec/CPS. Restringir consultas no servidor; RM não é senha. Retornar apenas nome/turma quando autorizado, sem expor lista de alunos. Manter preenchimento manual. | Fora do primeiro piloto; nenhuma integração aprovada. |
| CT-08 | Pix pelo Mercado Pago | Etec/APM aprovam conta, prazo, conciliação e devolução. Em ambiente de teste, confirmar pagamento por API oficial após notificação verificada; pedido, valor e situação devem bater. Testar duplicidade, atraso, divergência e cancelamento. | Fora do primeiro piloto; pagamento presencial permanece. |

## Regras a confirmar com a escola

- A demo permite formalizar com 10 participantes elegíveis, contando Aluno e Outro, e exige 10 presentes para liberação. A redação “10 alunos” aparece em material do projeto; confirmar a regra institucional e a elegibilidade de “Outro” sem mudar silenciosamente o fluxo.
- Confirmar prazos, substituições, cancelamentos e o que fazer com contribuição já recebida em caso de recusa ou mudança de horário. Não reutilizar automaticamente o crédito do cancelamento para a recusa.
- Antes de usar dados reais: definir contas individuais, responsabilidade pelo acesso, retenção e exclusão, suporte e recuperação. Aprovação da Etec é separada da validação técnica.

## Entrega e referências

- PR pequeno, evidência antes/depois, testes feitos e limitações. Sem merge, deploy ou alteração na base demonstrada neste ciclo.
- [GOV.UK: botão principal](https://design-system.service.gov.uk/components/button/) e [recuperação de erros de validação](https://design-system.service.gov.uk/patterns/validation/).
- [W3C: conteúdo adaptado a 320 px](https://www.w3.org/WAI/WCAG22/Understanding/reflow) e [manual de identidade visual do CPS](https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/24/2023/02/2023_04_27_manual_de_identidade_visual_cps.pdf#page=9).
- [Spring MockMvc](https://docs.spring.io/spring/reference/testing/mockmvc.html), testes de jornada do próprio repositório e [OWASP ASVS](https://owasp.org/projects/asvs) para critérios de proteção de dados e permissões.

## Validação integrada

O PR #112 reúne os ajustes. A jornada no navegador roda em PostgreSQL descartável, com contas e PDFs fictícios. O perfil aparece como Vigilante; o identificador interno e as permissões permanecem os mesmos. A demo segue pausada. CI verde não substitui homologação com a escola.
