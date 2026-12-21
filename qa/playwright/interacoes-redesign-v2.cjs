const fs = require('fs');
const { chromium } = require('playwright');

const { carregarConfiguracao, caminhoEvidencia } = require('./suporte/configuracao.cjs');
const { autenticar } = require('./suporte/sessoes.cjs');
const { Relatorio } = require('./suporte/relatorio.cjs');

const configuracao = carregarConfiguracao();
const relatorio = new Relatorio('Interacoes, responsividade e acessibilidade do redesign V2', configuracao.targetSha);
const resultadosJornada = process.env.COURTTIME_E2E_RESULTS
  || caminhoEvidencia(configuracao, 'resultados-e2e.json');
if (!fs.existsSync(resultadosJornada)) {
  throw new Error(`Execute primeiro a jornada funcional. Resultado nao encontrado: ${resultadosJornada}`);
}
const dados = JSON.parse(fs.readFileSync(resultadosJornada, 'utf8'));
const dataControlada = dados.dates?.requestDate;
if (!/^\d{4}-\d{2}-\d{2}$/.test(dataControlada || '')) {
  throw new Error('A jornada nao registrou uma data controlada valida.');
}

const telas = [
  { perfil: null, nome: 'pagina-publica', rota: '/' },
  { perfil: null, nome: 'login', rota: '/login' },
  { perfil: 'alunoA', nome: 'aluno-calendario', rota: `/quadra?data=${dataControlada}` },
  { perfil: 'alunoA', nome: 'aluno-inicio', rota: '/inicio' },
  { perfil: 'alunoA', nome: 'aluno-nova-solicitacao', rota: `/solicitacoes/nova?data=${dataControlada}` },
  { perfil: 'admin', nome: 'administrador-painel', rota: '/admin' },
  { perfil: 'secretaria', nome: 'secretaria-documentos', rota: '/secretaria/documentos' },
  { perfil: 'seguranca', nome: 'seguranca-reservas', rota: '/seguranca/reservas' },
];
const viewports = [
  { nome: '390', width: 390, height: 844, tipo: 'viewport' },
  { nome: '430', width: 430, height: 932, tipo: 'viewport' },
  { nome: '768', width: 768, height: 1024, tipo: 'viewport' },
  { nome: '800', width: 800, height: 900, tipo: 'viewport' },
  { nome: '1365', width: 1365, height: 900, tipo: 'viewport' },
  { nome: '1440', width: 1440, height: 1000, tipo: 'viewport' },
  { nome: 'zoom-200', width: 720, height: 500, tipo: 'reflow equivalente a 200% sobre 1440px' },
  { nome: 'zoom-400', width: 360, height: 500, tipo: 'reflow equivalente a 400% sobre 1440px' },
];

async function auditarEstrutura(page, tela, viewport) {
  const resultado = await page.evaluate(() => {
    const visivel = elemento => {
      const estilo = getComputedStyle(elemento);
      const caixa = elemento.getBoundingClientRect();
      return estilo.visibility !== 'hidden' && estilo.display !== 'none' && caixa.width > 0 && caixa.height > 0;
    };
    const controles = [...document.querySelectorAll('input:not([type="hidden"]), select, textarea')].filter(visivel);
    const semRotulo = controles.filter(elemento => {
      const rotuloExplicito = elemento.id && document.querySelector(`label[for="${CSS.escape(elemento.id)}"]`);
      return !rotuloExplicito
        && !elemento.closest('label')
        && !elemento.getAttribute('aria-label')
        && !elemento.getAttribute('aria-labelledby');
    }).map(elemento => `${elemento.tagName.toLowerCase()}#${elemento.id}`);
    return {
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      h1: document.querySelectorAll('h1').length,
      idioma: document.documentElement.lang,
      semRotulo,
      tabindexPositivo: [...document.querySelectorAll('[tabindex]')]
        .filter(elemento => Number(elemento.getAttribute('tabindex')) > 0)
        .map(elemento => elemento.outerHTML.slice(0, 120)),
    };
  });
  const sufixo = `${tela.nome} ${viewport.nome}`;
  relatorio.conferir(!resultado.overflow, `Sem overflow horizontal: ${sufixo}`, viewport.tipo, { tela: tela.nome, viewport });
  relatorio.conferir(resultado.h1 === 1, `Um H1 principal: ${sufixo}`, `h1=${resultado.h1}`, { tela: tela.nome, viewport });
  relatorio.conferir(resultado.idioma === 'pt-BR', `Idioma da pagina: ${sufixo}`, `lang=${resultado.idioma}`, { tela: tela.nome, viewport });
  relatorio.conferir(resultado.semRotulo.length === 0, `Controles rotulados: ${sufixo}`, JSON.stringify(resultado.semRotulo), { tela: tela.nome, viewport });
  relatorio.conferir(resultado.tabindexPositivo.length === 0, `Ordem natural de foco: ${sufixo}`, JSON.stringify(resultado.tabindexPositivo), { tela: tela.nome, viewport });
}

async function auditarMenu(page, tela) {
  const botao = page.getByRole('button', { name: /^menu$/i });
  if (await botao.count() === 0) {
    relatorio.pendente(`Menu V2: ${tela.nome}`, 'Fase B ainda nao detectada nesta tela.', { tela: tela.nome });
    return;
  }
  relatorio.conferir(await botao.getAttribute('aria-expanded') === 'false', `Menu fechado declara aria-expanded: ${tela.nome}`);
  const idPainel = await botao.getAttribute('aria-controls');
  relatorio.conferir(Boolean(idPainel), `Menu referencia painel: ${tela.nome}`, `aria-controls=${idPainel}`);
  await botao.focus();
  await page.keyboard.press('Enter');
  relatorio.conferir(await botao.getAttribute('aria-expanded') === 'true', `Menu abre pelo teclado: ${tela.nome}`);
  const painel = page.locator(`#${idPainel}`);
  relatorio.conferir(await painel.count() === 1 && await painel.isVisible(), `Painel do menu visivel: ${tela.nome}`);
  relatorio.conferir(await page.locator('[inert]').count() > 0, `Fundo inerte com menu aberto: ${tela.nome}`);

  for (const tecla of ['Tab', 'Shift+Tab']) {
    await page.keyboard.press(tecla);
    const focoDentro = await page.evaluate(id => document.querySelector(`#${CSS.escape(id)}`)?.contains(document.activeElement), idPainel);
    relatorio.conferir(Boolean(focoDentro), `Foco contido no menu (${tecla}): ${tela.nome}`);
  }
  await page.keyboard.press('Escape');
  relatorio.conferir(await botao.getAttribute('aria-expanded') === 'false', `Escape fecha menu: ${tela.nome}`);
  relatorio.conferir(await botao.evaluate(elemento => elemento === document.activeElement), `Foco restaurado ao botao Menu: ${tela.nome}`);
}

async function auditarCascaResponsiva(page, tela, viewport) {
  if (!tela.perfil) return;
  const resultado = await page.evaluate(() => {
    const logout = [...document.querySelectorAll('form[action$="/logout"]')];
    const sair = logout[0]?.querySelector('button[type="submit"]');
    const menu = document.querySelector('[data-menu-botao]');
    const topo = document.querySelector('.topo-app__navegacao');
    return {
      logoutCount: logout.length,
      logoutVisible: !!sair && getComputedStyle(sair).display !== 'none' && sair.getBoundingClientRect().width > 0,
      toggleVisible: !!menu && getComputedStyle(menu).display !== 'none' && menu.getBoundingClientRect().width > 0,
      navVisible: !!topo && getComputedStyle(topo).display !== 'none',
      navHrefs: topo ? [...topo.querySelectorAll('a')].map(a => a.getAttribute('href')) : [],
      inert: document.querySelectorAll('[inert]').length,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    };
  });
  const suffix = `${tela.nome} ${viewport.nome}px`;
  relatorio.conferir(resultado.logoutCount === 1 && resultado.logoutVisible, `Um Sair acessível: ${suffix}`, JSON.stringify(resultado));
  relatorio.conferir(!resultado.overflow, `Casca sem overflow: ${suffix}`);
  if (viewport.width >= 621) {
    relatorio.conferir(!resultado.toggleVisible && resultado.inert === 0, `Sem toggle nem fundo inerte em desktop/tablet: ${suffix}`);
    relatorio.conferir(resultado.navVisible, `Navegação visível em desktop/tablet: ${suffix}`);
  }
  if (tela.perfil === 'admin' && viewport.width === 800) {
    const destinos = ['/admin', '/admin/solicitacoes', '/quadra', '/admin/horarios', '/admin/bloqueios', '/admin/usuarios'];
    relatorio.conferir(destinos.every(destino => resultado.navHrefs.includes(destino)),
      `Todos os destinos administrativos alcançáveis em 800px: ${suffix}`, JSON.stringify(resultado.navHrefs));
  }
  if (tela.nome === 'aluno-inicio' && viewport.width >= 621) {
    const acoes = await page.getByRole('link', { name: /^(Abrir solicitação|Nova solicitação)$/ }).count();
    const minhas = await page.getByRole('link', { name: 'Minhas solicitações', exact: true }).count();
    relatorio.conferir(acoes === 1, `Uma ação principal contextual do aluno: ${suffix}`, `acoes=${acoes}`);
    relatorio.conferir(minhas === 1, `Minhas solicitações aparece uma vez na navegação: ${suffix}`, `links=${minhas}`);
  }
  if (viewport.width === 390) {
    const controle = page.locator('[data-menu-botao]');
    await controle.focus();
    await page.keyboard.press('Enter');
    const abriu = await controle.getAttribute('aria-expanded') === 'true' && await page.locator('#menu-principal').isVisible();
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.waitForTimeout(50);
    const resize = await page.evaluate(() => ({
      expanded: document.querySelector('[data-menu-botao]')?.getAttribute('aria-expanded'),
      inert: document.querySelectorAll('[inert]').length,
      focusedInsideDrawer: !!document.querySelector('#menu-principal')?.contains(document.activeElement),
    }));
    relatorio.conferir(abriu, `Menu abre em 390px: ${tela.nome}`);
    relatorio.conferir(resize.expanded === 'false' && resize.inert === 0 && !resize.focusedInsideDrawer,
      `Resize fecha menu e restaura foco: ${tela.nome}`, JSON.stringify(resize));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${configuracao.baseUrl}${tela.rota}`);
  }
}

async function auditarClassesDeBotao(page) {
  const css = fs.readFileSync(require('path').join(__dirname, '../../src/main/resources/static/css/style.css'), 'utf8');
  await page.setContent(`<style>${css}</style><button class="botao">Primário</button><button class="botao botao--secundario">Secundário</button><button class="botao botao--perigo-contorno">Ação de risco</button><button class="botao botao--secundario botao--sm">Compacto</button>`);
  await page.setViewportSize({ width: 390, height: 844 });
  const estilos = await page.locator('button').evaluateAll(items => items.map(item => {
    const css = getComputedStyle(item);
    return { background: css.backgroundColor, border: css.borderColor, minHeight: parseFloat(css.minHeight), color: css.color };
  }));
  relatorio.conferir(estilos[0].background !== estilos[1].background, 'Botão secundário preserva fundo próprio', JSON.stringify(estilos));
  relatorio.conferir(estilos.every(estilo => estilo.minHeight >= 44), 'Botões mantêm alvo de toque de 44px no celular', JSON.stringify(estilos));
  relatorio.conferir(estilos[2].background !== estilos[0].background, 'Botão de risco contornado preserva variante', JSON.stringify(estilos));
  await page.locator('button').nth(1).hover();
  const secundarioHover = await page.locator('button').nth(1).evaluate(item => getComputedStyle(item).backgroundColor);
  await page.locator('button').nth(3).hover();
  const compactoHover = await page.locator('button').nth(3).evaluate(item => getComputedStyle(item).backgroundColor);
  relatorio.conferir(secundarioHover === compactoHover && secundarioHover !== estilos[0].background,
    'Hover e variante compacta preservam estilo secundário', JSON.stringify({ secundarioHover, compactoHover, primario: estilos[0].background }));
}

async function auditarSequenciaDeFoco(page, tela) {
  await page.locator('body').evaluate(elemento => {
    elemento.setAttribute('tabindex', '-1');
    elemento.focus();
  });
  const itens = [];
  const problemas = [];
  for (let indice = 0; indice < 16; indice += 1) {
    await page.keyboard.press('Tab');
    const estado = await page.evaluate(() => {
      const ativo = document.activeElement;
      if (!ativo || ativo === document.body) return null;
      const caixa = ativo.getBoundingClientRect();
      const centroX = Math.max(0, Math.min(innerWidth - 1, caixa.left + caixa.width / 2));
      const centroY = Math.max(0, Math.min(innerHeight - 1, caixa.top + caixa.height / 2));
      // elementsFromPoint devolve as camadas da frente para tras.
      // So ha encobrimento se o overlay estiver ANTES do elemento focado
      // na pilha de pintura. Considerar todas as camadas (inclusive as
      // que estao ATRAS do foco) gera falso positivo para o skip-link.
      const sobrepositores = [];
      for (const elemento of document.elementsFromPoint(centroX, centroY)) {
        if (elemento === ativo || elemento.contains(ativo) || ativo.contains(elemento)) break;
        const estilo = getComputedStyle(elemento);
        if ((estilo.position === 'fixed' || estilo.position === 'sticky')
            && estilo.visibility !== 'hidden' && estilo.pointerEvents !== 'none') {
          sobrepositores.push(`${elemento.tagName.toLowerCase()}.${[...elemento.classList].join('.')}`);
        }
      }
      return {
        identificador: ativo.getAttribute('aria-label') || ativo.textContent?.trim().slice(0, 80)
          || ativo.getAttribute('name') || ativo.id || ativo.tagName,
        dentroDaJanela: caixa.bottom > 1 && caixa.top < innerHeight - 1,
        sobreposto: sobrepositores.length > 0,
        sobrepositores,
        caixa: { top: Math.round(caixa.top), bottom: Math.round(caixa.bottom), altura: Math.round(caixa.height) },
        viewport: { largura: innerWidth, altura: innerHeight },
      };
    });
    if (!estado) break;
    itens.push(estado.identificador);
    if (!estado.dentroDaJanela || estado.sobreposto) problemas.push(estado);
  }
  relatorio.conferir(itens.length >= 2, `Sequencia de foco alcancavel: ${tela.nome}`, itens.join(' -> '));
  relatorio.conferir(problemas.length === 0, `Foco nao fica oculto por barra fixa: ${tela.nome}`, JSON.stringify(problemas));
  await page.evaluate(() => document.activeElement?.setAttribute('data-qa-foco-anterior', 'true'));
  await page.keyboard.press('Shift+Tab');
  const retrocedeu = await page.evaluate(() => {
    const anterior = document.querySelector('[data-qa-foco-anterior]');
    const mudou = document.activeElement !== anterior;
    anterior?.removeAttribute('data-qa-foco-anterior');
    return mudou;
  });
  relatorio.conferir(retrocedeu, `Shift+Tab retrocede o foco: ${tela.nome}`);
}

async function auditarCalendario(page, tela, permitirDatasPassadas) {
  const calendario = page.locator(
    '[data-calendario-grade], [role="grid"], [aria-label*="calend" i], [data-calendar], .calendario, .faixa-dias'
  ).filter({ visible: true }).first();
  if (await calendario.count() === 0) {
    relatorio.pendente(`Calendario V2 navegavel por teclado: ${tela.nome}`, 'Componente da Fase D ainda nao detectado.');
    return;
  }
  const texto = await calendario.innerText();
  relatorio.conferir(!/\d+\s+hor.rios?\s+(dispon.ve(?:is|l)|livres?)/i.test(texto),
    `Calendario opcao A sem contadores por dia: ${tela.nome}`);
  const diaFocavel = calendario.locator(
    '[data-data]:not(:disabled):not([aria-disabled="true"]), '
      + '[data-date]:not(:disabled):not([aria-disabled="true"]), '
      + 'a.dia[href*="data="]:not([aria-current="date"]), '
      + 'a.dia-chip[href*="data="]:not([aria-current="date"])'
  ).filter({ visible: true })
    .first();
  relatorio.conferir(await diaFocavel.count() === 1, `Calendario possui dia habilitado e focavel: ${tela.nome}`);
  const passadasHabilitadas = await calendario.locator('[data-data], [data-date], a.dia[href*="data="], a.dia-chip[href*="data="]').evaluateAll(elementos => {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    return elementos.filter(elemento => {
      const valor = elemento.getAttribute('data-data') || elemento.getAttribute('data-date')
        || new URL(elemento.href, location.href).searchParams.get('data');
      const data = new Date(`${valor}T12:00:00`);
      const desabilitado = elemento.matches(':disabled,[aria-disabled="true"]');
      return data < hoje && !desabilitado;
    }).map(elemento => elemento.getAttribute('data-data') || elemento.getAttribute('data-date')
      || new URL(elemento.href, location.href).searchParams.get('data'));
  });
  if (!permitirDatasPassadas) {
    relatorio.conferir(passadasHabilitadas.length === 0,
      `Calendario de solicitacao nao habilita datas passadas: ${tela.nome}`, JSON.stringify(passadasHabilitadas));
  }

  await diaFocavel.focus();
  const estado = await diaFocavel.evaluate(elemento => ({
    data: elemento.getAttribute('data-data') || elemento.getAttribute('data-date')
      || new URL(elemento.href, location.href).searchParams.get('data'),
    href: elemento instanceof HTMLAnchorElement ? elemento.href : null,
    gradeComSetas: elemento.hasAttribute('data-data') || elemento.hasAttribute('data-date'),
    focado: elemento === document.activeElement,
  }));
  relatorio.conferir(estado.focado && Boolean(estado.data), `Calendario recebe foco pelo teclado: ${tela.nome}`, estado.data);
  if (estado.gradeComSetas) {
    await page.keyboard.press('ArrowRight');
    const focoDepois = await page.evaluate(() => document.activeElement?.getAttribute('data-data')
      || document.activeElement?.getAttribute('data-date'));
    relatorio.conferir(Boolean(focoDepois) && estado.data !== focoDepois,
      `Calendario responde a setas: ${tela.nome}`, `${estado.data} -> ${focoDepois}`);
  } else {
    await Promise.all([
      page.waitForURL(url => url.searchParams.get('data') === estado.data),
      page.keyboard.press('Enter'),
    ]);
    relatorio.conferir(new URL(page.url()).searchParams.get('data') === estado.data,
      `Calendario nativo abre a data com Enter: ${tela.nome}`, estado.href);
  }
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(configuracao.chromiumExecutable ? { executablePath: configuracao.chromiumExecutable } : {}),
    args: ['--no-sandbox'],
  });
  try {
    for (const tela of telas) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
      const page = await context.newPage();
      if (tela.perfil) await autenticar(page, configuracao, tela.perfil);
      for (const viewport of viewports) {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(`${configuracao.baseUrl}${tela.rota}`);
        await auditarEstrutura(page, tela, viewport);
        await page.screenshot({
          path: caminhoEvidencia(configuracao, `${tela.nome}-${viewport.nome}.png`),
          fullPage: true,
        });
        await auditarCascaResponsiva(page, tela, viewport);
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${configuracao.baseUrl}${tela.rota}`);
      await auditarSequenciaDeFoco(page, tela);
      if (tela.perfil) await auditarMenu(page, tela);
      if (tela.nome === 'aluno-calendario' || tela.nome === 'aluno-nova-solicitacao') {
        await auditarCalendario(page, tela, tela.nome === 'aluno-calendario');
      }
      await context.close();
    }
    const estilosPage = await browser.newPage();
    await auditarClassesDeBotao(estilosPage);
    await estilosPage.close();
    const contagem = relatorio.salvar(caminhoEvidencia(configuracao, 'resultados-redesign-v2.json'), {
      notaZoom: 'Zoom avaliado pelo equivalente de reflow WCAG: viewport CSS de 720px (200%) e 360px (400%) sobre referencia de 1440px.',
    });
    process.stdout.write(`SUMMARY | ${contagem.pass} aprovadas | ${contagem.fail} reprovadas | ${contagem.pending} pendentes\n`);
    process.exitCode = contagem.fail ? 1 : 0;
  } catch (error) {
    relatorio.registrar('FAIL', 'Execucao interrompida', error.message);
    relatorio.salvar(caminhoEvidencia(configuracao, 'resultados-redesign-v2-parcial.json'), { erro: error.stack });
    process.stderr.write(`${error.stack}\n`);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
