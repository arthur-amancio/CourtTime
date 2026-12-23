package br.com.courttime.controller;

import br.com.courttime.config.SecurityConfig;
import br.com.courttime.entity.Perfil;
import br.com.courttime.entity.Quadra;
import br.com.courttime.entity.Reserva;
import br.com.courttime.entity.StatusReserva;
import br.com.courttime.entity.Usuario;
import br.com.courttime.repository.UsuarioRepository;
import br.com.courttime.service.CalendarioDisponibilidadeService;
import br.com.courttime.service.QuadraService;
import br.com.courttime.service.ReservaService;
import br.com.courttime.service.SituacaoSolicitacao;
import br.com.courttime.service.SituacaoSolicitacao.ProximaAcao;
import br.com.courttime.service.SituacaoSolicitacaoService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Optional;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(SolicitacaoReservaController.class)
@Import(SecurityConfig.class)
class FeedbackDetalheReservaMvcTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private CalendarioDisponibilidadeService calendarioDisponibilidadeService;

    @MockitoBean
    private QuadraService quadraService;

    @MockitoBean
    private ReservaService reservaService;

    @MockitoBean
    private SituacaoSolicitacaoService situacaoService;

    @MockitoBean
    private UsuarioRepository usuarioRepository;

    private Usuario aluno;
    private Reserva reserva;

    @BeforeEach
    void preparar() {
        aluno = new Usuario();
        aluno.setId(44L);
        aluno.setNome("Aluna Sintética");
        aluno.setEmail("aluna.feedback@teste.invalid");
        aluno.setSenha("hash-de-teste");
        aluno.setPerfil(Perfil.ALUNO);
        aluno.setAtivo(true);

        Quadra quadra = new Quadra();
        quadra.setId(1L);
        quadra.setNome("Quadra Poliesportiva");
        quadra.setAtiva(true);

        reserva = new Reserva();
        reserva.setId(72L);
        reserva.setSolicitante(aluno);
        reserva.setQuadra(quadra);
        reserva.setDataUtilizacao(LocalDate.of(2030, 10, 21));
        reserva.setHorarioInicio(LocalTime.of(8, 0));
        reserva.setHorarioFim(LocalTime.of(9, 0));
        reserva.setFinalidade("Treino sintético");
        reserva.setStatus(StatusReserva.PENDENTE_DOCUMENTACAO);

        when(usuarioRepository.findByEmailIgnoreCase(aluno.getEmail())).thenReturn(Optional.of(aluno));
        when(reservaService.obterSolicitacaoDoUsuario(72L, aluno)).thenReturn(reserva);
        when(reservaService.obterRemarcacao(reserva)).thenReturn(Optional.empty());
        when(reservaService.obterReservaRemarcada(reserva, aluno)).thenReturn(Optional.empty());
    }

    @Test
    void nextStepIsMarkedInStatusAndKeepsItsExistingRouteAndParticipantsDocumentsShortcuts() throws Exception {
        when(situacaoService.descrever(reserva)).thenReturn(new SituacaoSolicitacao(
                "Pendente de documentação", "Cadastre os participantes para seguir.", false,
                ProximaAcao.PARTICIPANTES, null));

        mockMvc.perform(get("/solicitacoes/72").with(user(aluno.getEmail()).roles("ALUNO")))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("role=\"status\" aria-atomic=\"true\"")))
                .andExpect(content().string(containsString("Próximo passo")))
                .andExpect(content().string(containsString("data-proxima-acao=\"participantes\"")))
                .andExpect(content().string(containsString("href=\"/solicitacoes/72/participantes\"")))
                .andExpect(content().string(containsString("href=\"/solicitacoes/72/documentos\"")))
                .andExpect(content().string(not(containsString("data-proxima-acao=\"documentos\""))));
    }

    @Test
    void successFeedbackIsAtomicAndAnnouncedAsStatus() throws Exception {
        when(situacaoService.descrever(reserva)).thenReturn(new SituacaoSolicitacao(
                "Pendente de documentação", "Aguarda a próxima etapa.", false));

        mockMvc.perform(get("/solicitacoes/72")
                        .with(user(aluno.getEmail()).roles("ALUNO"))
                        .flashAttr("mensagemSucesso", "Participante atualizado."))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Participante atualizado.")))
                .andExpect(content().string(containsString("alerta--sucesso bloco\" role=\"status\" aria-atomic=\"true\"")));
    }

    @Test
    void errorFeedbackIsAtomicAndAnnouncedAsAlert() throws Exception {
        when(situacaoService.descrever(reserva)).thenReturn(new SituacaoSolicitacao(
                "Pendente de documentação", "Aguarda a próxima etapa.", false));

        mockMvc.perform(get("/solicitacoes/72")
                        .with(user(aluno.getEmail()).roles("ALUNO"))
                        .flashAttr("mensagemErro", "Não foi possível atualizar."))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Não foi possível atualizar.")))
                .andExpect(content().string(containsString("alerta--perigo bloco\" role=\"alert\" aria-atomic=\"true\"")));
    }

    @Test
    void refusalRemainsAReadableStatusWithTheReasonAndNoInventedNextStep() throws Exception {
        reserva.setStatus(StatusReserva.REJEITADA);
        reserva.setMotivoRejeicao("Não foi possível atender ao pedido neste horário.");
        when(situacaoService.descrever(reserva)).thenReturn(new SituacaoSolicitacao(
                "Solicitação rejeitada", "A administração encerrou a análise.", false));

        mockMvc.perform(get("/solicitacoes/72").with(user(aluno.getEmail()).roles("ALUNO")))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("role=\"status\" aria-atomic=\"true\"")))
                .andExpect(content().string(containsString("Solicitação rejeitada")))
                .andExpect(content().string(containsString("Não foi possível atender ao pedido neste horário.")))
                .andExpect(content().string(not(containsString("class=\"feedback-proximo-passo\""))))
                .andExpect(content().string(containsString("Participantes e documentos")));
    }
}
