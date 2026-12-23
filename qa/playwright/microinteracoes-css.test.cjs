const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { chromium } = require('playwright');

const raiz = path.resolve(__dirname, '../..');
const cssGlobal = fs.readFileSync(path.join(raiz, 'src/main/resources/static/css/style.css'), 'utf8');
const cssLogin = fs.readFileSync(path.join(raiz, 'src/main/resources/static/css/login-etec.css'), 'utf8');

const html = `<!doctype html>
<html lang="pt-BR"><head><meta name="viewport" content="width=device-width, initial-scale=1">
<style>${cssGlobal}\n${cssLogin}
@keyframes teste-movimento { from { opacity: 1 } to { opacity: .5 } }
.teste-movimento { animation: teste-movimento 5s infinite }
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
</section></main></body></html>`;

function duracoes(cssValue) {
  return cssValue.split(',').map(value => {
    const duracao = value.trim();
    return duracao.endsWith('ms') ? Number.parseFloat(duracao) : Number.parseFloat(duracao) * 1000;
  });
}

test('microinterações CSS mantêm durações curtas, foco visível e reduced motion', async t => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.COURTTIME_E2E_CHROMIUM_PATH || '/usr/bin/chromium',
  });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.setContent(html);

  for (const width of [320, 390, 800, 1365]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    assert.equal(overflow, false, `sem overflow horizontal em ${width}px`);
  }

  const seletores = ['.botao', '.login__voltar a', '.botao-icone', '.dia', '.dia-chip', '.slot--selecionavel', '.login__form input'];
  for (const seletor of seletores) {
    const css = await page.locator(seletor).first().evaluate(elemento => getComputedStyle(elemento).transitionDuration);
    const valores = duracoes(css);
    assert.ok(valores.length > 0 && valores.every(ms => ms >= 120 && ms <= 180),
      `${seletor} deve transicionar apenas 120–180 ms; recebeu ${css}`);
  }

  await page.keyboard.press('Tab');
  const focoSkip = await page.evaluate(() => ({
    classe: document.activeElement.className,
    outline: getComputedStyle(document.activeElement).outlineWidth,
    estilo: getComputedStyle(document.activeElement).outlineStyle,
  }));
  assert.match(focoSkip.classe, /skip-link/);
  assert.equal(focoSkip.outline, '3px');
  assert.equal(focoSkip.estilo, 'solid');

  await page.locator('.dia').focus();
  const focoData = await page.locator('.dia').evaluate(elemento => getComputedStyle(elemento).outlineWidth);
  assert.equal(focoData, '3px', 'data selecionável mantém foco de teclado perceptível');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  const reduzido = await page.locator('.teste-movimento').evaluate(elemento => {
    const estilo = getComputedStyle(elemento);
    return {
      transicao: getComputedStyle(document.querySelector('.botao')).transitionDuration,
      atraso: getComputedStyle(document.querySelector('.botao')).transitionDelay,
      animacao: estilo.animationDuration,
      iteracoes: estilo.animationIterationCount,
      rolagem: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });
  assert.ok(duracoes(reduzido.transicao).every(ms => ms <= 0.01), JSON.stringify(reduzido));
  assert.equal(reduzido.atraso, '0s');
  assert.ok(duracoes(reduzido.animacao).every(ms => ms <= 0.01), JSON.stringify(reduzido));
  assert.equal(reduzido.iteracoes, '1');
  assert.equal(reduzido.rolagem, 'auto');
});
