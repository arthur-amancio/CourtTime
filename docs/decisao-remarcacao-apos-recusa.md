# Decisão: nova tentativa de horário após recusa

**Público:** Arthur e Etec/APM  
**Base da análise:** CourtTime, commit `01b18fb759047290565428c579192b28250b353c`  
**Estado:** proposta para decisão institucional; nenhuma regra foi implementada.

## Fluxo atual

- Uma **recusa administrativa** encerra a análise da solicitação como `REJEITADA`, com motivo, responsável e data registrados. O detalhe exibe o motivo. O fluxo atual não oferece remarcação a partir de uma recusa.
- A **devolução do PDF para correção** mantém a mesma solicitação em documentação pendente. O aluno consulta a justificativa e envia uma nova versão do documento nesse mesmo pedido. Isso não é uma nova tentativa de horário.
- A **remarcação após cancelamento institucional** só parte de reserva aprovada e depois cancelada pela instituição. A nova solicitação fica ligada à anterior, percorre de novo as etapas e não reaproveita PDF nem aprovação. É uma regra diferente e não deve ser usada automaticamente para tratar uma recusa.

Referências: [detalhe da solicitação](https://github.com/arthur-amancio/CourtTime/blob/01b18fb759047290565428c579192b28250b353c/src/main/resources/templates/solicitacoes/detalhe.html), [controller](https://github.com/arthur-amancio/CourtTime/blob/01b18fb759047290565428c579192b28250b353c/src/main/java/br/com/courttime/controller/SolicitacaoReservaController.java), [serviço de reserva](https://github.com/arthur-amancio/CourtTime/blob/01b18fb759047290565428c579192b28250b353c/src/main/java/br/com/courttime/service/ReservaService.java), [situação da solicitação](https://github.com/arthur-amancio/CourtTime/blob/01b18fb759047290565428c579192b28250b353c/src/main/java/br/com/courttime/service/SituacaoSolicitacaoService.java), [documentos](https://github.com/arthur-amancio/CourtTime/blob/01b18fb759047290565428c579192b28250b353c/src/main/java/br/com/courttime/service/DocumentoReservaService.java).

## Proposta para avaliar

Se a Etec/APM aprovar, permitir que o aluno inicie uma **nova solicitação de horário vinculada à solicitação recusada**. A recusa original deve permanecer encerrada, intacta e consultável. A nova deve receber identificador e ciclo próprios, passar pelas validações de horário e por todas as etapas institucionais novamente, e apresentar claramente a relação com a recusada.

Não reutilizar automaticamente na nova solicitação:

- PDF ou qualquer conferência/aceite documental;
- presença ou liberação da quadra;
- aprovação administrativa;
- cobrança, contribuição ou pagamento.

A proposta não define crédito, reembolso, reaproveitamento de valor ou motivo elegível para uma nova tentativa.

## Três decisões para Etec/APM

1. **Elegibilidade e limite:** uma solicitação recusada pode originar nova tentativa? Há limite de tentativas ou situações em que isso não é permitido?
2. **Conteúdo e rito:** a nova tentativa exige nova justificativa do aluno, quais etapas devem ser refeitas e a administração precisa registrar algum vínculo ou decisão adicional?
3. **Consequência financeira:** a nova solicitação exige nova cobrança/contribuição? Existe crédito, restituição ou nenhuma compensação? Quem confirma o valor e em que momento? Até decisão explícita, o sistema não deve inferir nem transferir valores.

## Critérios de aceitação

### Histórico

- A recusa original continua com status, motivo, autor e data originais, sem ser reaberta ou sobrescrita.
- Cada nova tentativa tem novo identificador e aponta para a origem recusada; deve ser possível consultar ambos os registros.
- Corrigir PDF continua sendo nova versão no mesmo pedido.
- A remarcação de cancelamento institucional continua restrita ao seu próprio fluxo.
- Uma tentativa não pode ser criada a partir de PDF devolvido ou confundida com cancelamento; tentativas duplicadas/concomitantes devem seguir limite que a Etec/APM aprovar.

### Não cobrança indevida

- Criar o vínculo ou rascunho da nova tentativa não gera cobrança, pagamento, crédito nem baixa automaticamente.
- A nova solicitação não herda registros financeiros da recusada.
- Se houver cobrança aprovada pela Etec/APM, ela só ocorre conforme regra, valor, responsável e momento definidos institucionalmente, com registro associado à nova solicitação.
- Testes devem cobrir recusa sem pagamento, recusa com contribuição registrada, duplicidade/concorrência e falha no fluxo, confirmando ausência de cobrança ou transferência automática e preservação dos registros originais.
