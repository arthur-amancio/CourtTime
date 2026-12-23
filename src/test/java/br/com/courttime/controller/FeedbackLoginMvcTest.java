package br.com.courttime.controller;

import br.com.courttime.config.SecurityConfig;
import br.com.courttime.repository.UsuarioRepository;
import br.com.courttime.service.ReservaService;
import br.com.courttime.service.SituacaoSolicitacaoService;
import br.com.courttime.service.UsuarioDetailsService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.matchesPattern;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(InicioController.class)
@Import({SecurityConfig.class, UsuarioDetailsService.class})
class FeedbackLoginMvcTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UsuarioRepository usuarioRepository;

    @MockitoBean
    private ReservaService reservaService;

    @MockitoBean
    private SituacaoSolicitacaoService situacaoSolicitacaoService;

    @Test
    void errorFeedbackIsAnAlertAssociatedWithBothCredentials() throws Exception {
        mockMvc.perform(get("/login").param("erro", ""))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("id=\"erro-login\"")))
                .andExpect(content().string(containsString("role=\"alert\"")))
                .andExpect(content().string(containsString("aria-atomic=\"true\"")))
                .andExpect(content().string(containsString("Email ou senha inválidos.")))
                .andExpect(content().string(matchesPattern("(?s).*<input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"username\" inputmode=\"email\" required autofocus\\s+aria-invalid=\"true\" aria-describedby=\"erro-login\">.*")))
                .andExpect(content().string(matchesPattern("(?s).*<input id=\"senha\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required\\s+aria-invalid=\"true\" aria-describedby=\"erro-login\">.*")));
    }

    @Test
    void loginWithoutErrorDoesNotMarkCredentialsInvalid() throws Exception {
        mockMvc.perform(get("/login"))
                .andExpect(status().isOk())
                .andExpect(content().string(not(containsString("aria-invalid=\"true\""))))
                .andExpect(content().string(not(containsString("aria-describedby=\"erro-login\""))));
    }
}
