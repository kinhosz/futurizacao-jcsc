// Teste automático do Pega-Pega · Console: uma tela + N controles em Chrome headless.
// Uso:  npm i puppeteer-core   (com PUPPETEER_SKIP_DOWNLOAD=1, usando o Chrome instalado)
//       node teste-headless.mjs [URL_BASE_DO_CONSOLE] [N_CONTROLES]
// Ex.:  node teste-headless.mjs http://localhost:8000/console/ 3
//       node teste-headless.mjs https://kinhosz.github.io/futurizacao-jcsc/experimento/console/ 2
// Precisa de internet (relays Nostr e STUN públicos), mesmo com servidor local.
// Notas: ?webgl porque o WebGPU headless não aparece em prints; ~3 fps no swiftshader é normal;
// cada controle usa um contexto separado (= janela anônima), senão o apelido é compartilhado;
// ?debug expõe window.__jogo na tela (posições, pegador).
import puppeteer from 'puppeteer-core';
const BASE = process.argv[2] || 'http://localhost:8000/console/';
const N = Number(process.argv[3] || 2);
const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
const SALA = 'teste' + Date.now() % 100000;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const tela = await b.newPage(); await tela.setViewport({ width: 1600, height: 900 });
await tela.goto(`${BASE}?webgl&debug&sala=${SALA}&segundos=15`); await sleep(3000);
const ctrls = [];
for (let i = 0; i < N; i++) {
  const ctx = await b.createBrowserContext(); const p = await ctx.newPage();
  await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await p.goto(`${BASE}controle.html?sala=${SALA}`); await sleep(500);
  await p.type('#apelido', 'bot' + i); await p.click('#entrar'); ctrls.push(p);
}
await sleep(10000);
console.log('tela:', await tela.$eval('#status', e => e.textContent));
// o controle aplica toLowerCase() em e.key, então 'arrowup' funciona
const tecla = (p, k, t) => p.evaluate((k, t) => dispatchEvent(new KeyboardEvent(t, { key: k })), k, t);
await tela.keyboard.press('Space');
for (const [i, p] of ctrls.entries()) await tecla(p, i % 2 ? 'arrowdown' : 'arrowup', 'keydown');
await sleep(18000);
for (const p of ctrls) console.log('controle:', await p.$eval('#papel', e => e.textContent));
console.log('log da tela:\n' + await tela.$eval('#log', e => e.innerText));
await tela.screenshot({ path: 'tela.png' });
await b.close();
