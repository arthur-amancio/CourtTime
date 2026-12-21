package br.com.courttime.service;

public record SituacaoSolicitacao(
        String titulo,
        String explicacao,
        boolean autorizada,
        ProximaAcao proximaAcao,
        String motivoDevolucao) {

    public SituacaoSolicitacao(String titulo, String explicacao, boolean autorizada) {
        this(titulo, explicacao, autorizada, ProximaAcao.NENHUMA, null);
    }

    public enum ProximaAcao {
        NENHUMA, PARTICIPANTES, ORIENTACOES_PDF, CONFERIR_DEVOLUCAO
    }
}
