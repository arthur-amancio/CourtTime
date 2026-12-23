const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { chromium } = require('playwright');

const raiz = path.resolve(__dirname, '../..');
const cssGlobal = fs.readFileSync(path.join(raiz, 'src/main/resources/static/css/style.css'), 'utf8');
const cssLogin = fs.readFileSync(path.join(raiz, 'src/main/resources/static/css/login-etec.css'), 'utf8');

// Cobrir CSS de telas que possam chegar por integração posterior sem tornar
// este teste dependente de arquivos ainda ausentes nesta branch.
const cssOpcional = [
  'src/main/resources/static/css/calendario.css',
  'src/main/resources/static/css/reservas.css',
  'src/main/resources/static/css/ui-v3-calendario.css',
].flatMap(caminho => {
  const absoluto = path.join(raiz, caminho);
  return fs.existsSync(absoluto) ? [fs.readFileSync(absoluto, 'utf8')] : [];
}).join('\n');

const html = `<!doctype html>
<html lang="pt-BR"><head><meta name="viewport" content="width=device-width, initial-scale=1">
<style>${cssGlobal}\n${cssLogin}\n${cssOpcional}
@keyframes teste-movimento { from { opacity: 1 } to { opacity: .5 } }
.teste-movimento { animation: teste-movimento 160ms linear infinite }
</style></head><body class="pagina-login">
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
<main id="conteudo" class="login__formulario"><section class="login__caixa">
<h1 class="login__titulo">Entrar</h1><form class="login__form">
<div class="campo"><label for="email">Email</label><input id="email" type="email"></div>
<button class="botao login__entrar" type="button">Entrar</button></form>
<p class="login__voltar"><a href="#inicio">Voltar à página inicial</a></p>
<nav class="calendario__nav" aria-label="Navegação do mês"><a class="botao-icone" href="#mes-anterior" aria-label="Mês anterior">‹</a></nav>
<a class="dia" href="#dia" aria-label="Terça-feira, 20 de outubro">20</a>
<a class="dia-chip" href="#data" aria-label="Terça-feira, 20 de outubro"><small>ter</small><strong>20</strong></a>
<label class="slot--selecionavel"><input class="slot__radio" type="radio" name="horario"><span class="slot"><strong class="slot__hora">08:00–09:00</strong><span class="slot__estado">Livre</span></span></label>
<div class="teste-movimento" aria-hidden="true"></div>
</section></main>
<section class="ui-v3-calendario" aria-label="Calendário de teste">
<p class="calendario__legenda">
<span class="legenda-item"><span class="legenda-amostra legenda-amostra--selecionado" aria-hidden="true"></span>Data selecionada</span>
<span class="legenda-item"><span class="legenda-amostra legenda-amostra--hoje" aria-hidden="true"></span>Hoje</span>
</p>
<div class="navegacao-data">
<a class="botao botao--secundario botao--sm" href="#anterior">Dia anterior</a>
<form class="data-form"><label for="data">Outra data</label><input id="data" type="date"><button class="botao botao--secundario botao--sm" type="button">Consultar</button></form>
<a class="botao botao--secundario botao--sm" href="#seguinte">Dia seguinte</a>
</div>
</section></body></html>`;

function duracoes(cssValue) {
  return cssValue.split(',').map(value => {
    const duracao = value.trim();
    return duracao.endsWith('ms') ? Number.parseFloat(duracao) : Number.parseFloat(duracao) * 1000;
  });
}

test('microinterações CSS mantêm durações curtas, foco visível e reduced motion', async t => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.COURTTIME_E2E_CHROMIUM_PATH
      ? { executablePath: process.env.COURTTIME_E2E_CHROMIUM_PATH }
      : {}),
  });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.setContent(html);

  for (const width of [320, 390, 800, 1365, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    assert.equal(overflow, false, `sem overflow horizontal em ${width}px`);
  }

  const amostras = await page.evaluate(() => {
    const selecionada = getComputedStyle(document.querySelector('.legenda-amostra--selecionado'));
    const hoje = getComputedStyle(document.querySelector('.legenda-amostra--hoje'));
    return {
      selecionadaFill: selecionada.backgroundColor,
      selecionadaBorder: selecionada.borderTopColor,
      hojeBorder: hoje.borderTopColor,
    };
  });
  assert.equal(amostras.selecionadaFill, 'rgb(122, 23, 52)', 'a legenda de seleção usa o vinho aplicado à data selecionada');
  assert.equal(amostras.selecionadaBorder, 'rgb(122, 23, 52)');
  assert.equal(amostras.hojeBorder, 'rgb(23, 99, 63)', 'a chave de hoje usa contorno verde');

  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopAlinhamento = await page.evaluate(() => {
    const anteriores = document.querySelector('.navegacao-data > a:first-of-type').getBoundingClientRect();
    const data = document.querySelector('.navegacao-data .data-form input').getBoundingClientRect();
    const consultar = document.querySelector('.navegacao-data .data-form button').getBoundingClientRect();
    const seguintes = document.querySelector('.navegacao-data > a:last-of-type').getBoundingClientRect();
    return { anteriorBottom: anteriores.bottom, dataBottom: data.bottom, consultarBottom: consultar.bottom, seguinteBottom: seguintes.bottom, consultarLargura: consultar.width };
  });
  assert.ok(Math.abs(desktopAlinhamento.anteriorBottom - desktopAlinhamento.consultarBottom) <= 4, JSON.stringify(desktopAlinhamento));
  assert.ok(Math.abs(desktopAlinhamento.dataBottom - desktopAlinhamento.consultarBottom) <= 4, JSON.stringify(desktopAlinhamento));
  assert.ok(Math.abs(desktopAlinhamento.seguinteBottom - desktopAlinhamento.consultarBottom) <= 4, JSON.stringify(desktopAlinhamento));
  assert.ok(desktopAlinhamento.consultarLargura >= 100, JSON.stringify(desktopAlinhamento));

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileReflow = await page.evaluate(() => {
    const anterior = document.querySelector('.navegacao-data > a:first-of-type').getBoundingClientRect();
    const formulario = document.querySelector('.navegacao-data .data-form').getBoundingClientRect();
    const seguinte = document.querySelector('.navegacao-data > a:last-of-type').getBoundingClientRect();
    const data = document.querySelector('.navegacao-data .data-form input').getBoundingClientRect();
    const consultar = document.querySelector('.navegacao-data .data-form button').getBoundingClientRect();
    return { anteriorX: anterior.x, anteriorY: anterior.y, seguinteX: seguinte.x, seguinteY: seguinte.y, formularioY: formulario.y, dataWidth: data.width, dataBottom: data.bottom, consultarWidth: consultar.width, consultarBottom: consultar.bottom };
  });
  assert.ok(mobileReflow.anteriorX < mobileReflow.seguinteX, JSON.stringify(mobileReflow));
  assert.equal(mobileReflow.anteriorY, mobileReflow.seguinteY, JSON.stringify(mobileReflow));
  assert.ok(mobileReflow.formularioY > mobileReflow.anteriorY, JSON.stringify(mobileReflow));
  assert.ok(mobileReflow.dataWidth > 0 && mobileReflow.consultarWidth >= 100, JSON.stringify(mobileReflow));
  assert.ok(Math.abs(mobileReflow.dataBottom - mobileReflow.consultarBottom) <= 4, JSON.stringify(mobileReflow));

  const seletores = ['.botao', '.login__voltar a', '.botao-icone', '.dia', '.dia-chip', '.slot--selecionavel', '.login__form input'];
  for (const seletor of seletores) {
    const css = await page.locator(seletor).first().evaluate(elemento => getComputedStyle(elemento).transitionDuration);
    const valores = duracoes(css);
    assert.ok(valores.length > 0 && valores.every(ms => ms >= 120 && ms <= 180),
      `${seletor} deve transicionar apenas 120–180 ms; recebeu ${css}`);
  }

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.keyboard.press('Tab');
  const focoSkip = await page.evaluate(() => {
    const elemento = document.activeElement;
    const estiloFoco = getComputedStyle(elemento);
    const foco = {
      classe: elemento.className,
      focusVisible: elemento.matches(':focus-visible'),
      outline: estiloFoco.outlineWidth,
      outlineStyle: estiloFoco.outlineStyle,
      outlineColorFoco: estiloFoco.outlineColor,
    };
    elemento.blur();
    const estiloRepouso = getComputedStyle(elemento);
    return { ...foco, outlineColorRepouso: estiloRepouso.outlineColor };
  });
  assert.match(focoSkip.classe, /skip-link/);
  assert.equal(focoSkip.focusVisible, true, 'Tab ativa foco visível de teclado');
  assert.equal(focoSkip.outline, '3px');
  assert.equal(focoSkip.outlineStyle, 'solid');
  assert.notEqual(focoSkip.outlineColorFoco, focoSkip.outlineColorRepouso,
    'o indicador de foco precisa ser visualmente distinto do repouso');

  await page.keyboard.press('Tab'); // link de retorno
  await page.keyboard.press('Tab'); // navegação de mês
  await page.keyboard.press('Tab'); // data selecionável
  const focoData = await page.evaluate(() => ({
    focusVisible: document.activeElement.matches(':focus-visible'),
    outline: getComputedStyle(document.activeElement).outlineWidth,
  }));
  assert.equal(focoData.focusVisible, true);
  assert.equal(focoData.outline, '3px', 'data selecionável mantém foco de teclado perceptível');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const animacaoAntes = await page.locator('.teste-movimento').evaluate(el => getComputedStyle(el).opacity);
  await page.waitForTimeout(55);
  const animacaoDepois = await page.locator('.teste-movimento').evaluate(el => getComputedStyle(el).opacity);
  assert.notEqual(animacaoAntes, animacaoDepois, 'a fixture confirma que a animação estava ativa antes da preferência');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(55);
  const reduzido = await page.locator('.teste-movimento').evaluate(elemento => {
    const estilo = getComputedStyle(elemento);
    return {
      transicao: getComputedStyle(document.querySelector('.botao')).transitionDuration,
      atraso: getComputedStyle(document.querySelector('.botao')).transitionDelay,
      atrasoEntrada: getComputedStyle(document.querySelector('.data-form input') || document.querySelector('.login__form input')).transitionDelay,
      animacao: estilo.animationDuration,
      iteracoes: estilo.animationIterationCount,
      rolagem: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });
  assert.ok(duracoes(reduzido.transicao).every(ms => ms <= 0.01), JSON.stringify(reduzido));
  assert.equal(reduzido.atraso, '0s');
  assert.equal(reduzido.atrasoEntrada, '0s');
  assert.ok(duracoes(reduzido.animacao).every(ms => ms <= 0.01), JSON.stringify(reduzido));
  assert.equal(reduzido.iteracoes, '1');
  assert.equal(reduzido.rolagem, 'auto');
  const animacaoReduzida = await page.locator('.teste-movimento').evaluate(el => getComputedStyle(el).opacity);
  await page.waitForTimeout(40);
  assert.equal(await page.locator('.teste-movimento').evaluate(el => getComputedStyle(el).opacity), animacaoReduzida,
    'a animação não continua após o ciclo abreviado em reduced motion');
});
