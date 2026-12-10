// Pega-Pega · Console — página do CONTROLE (celular).
// Não carrega 3D: só encontra a tela na sala, manda a direção (toque ou inclinação)
// e o "correr", e mostra se você está com o pega. Registra quanto tempo levou para achar a tela e se o sensor funcionou.

import { joinRoom, selfId, getRelaySockets } from 'trystero';

const T0 = performance.now();
const params = new URLSearchParams(location.search);
const SALA = (params.get('sala') || 'aula').toLowerCase();
const APP_ID = 'tmi-ufpe-jcsc-pega-pega-console';

// TURN opcional (só quando o link tem ?turn). Sem ?turn, continua só conexão direta.
//   ?turn                      usa o Open Relay público (sem conta)
//   ?turn=turn:host:porta&tu=usuario&tp=senha   usa outro servidor TURN
const TURN = params.has('turn') ? (() => {
  const url = params.get('turn');
  if (url) return [{ urls: url.split(','), username: params.get('tu') || undefined, credential: params.get('tp') || undefined }];
  return [{ urls: ['turn:openrelay.metered.ca:80', 'turn:openrelay.metered.ca:443', 'turns:openrelay.metered.ca:443?transport=tcp'],
            username: 'openrelayproject', credential: 'openrelayproject' }];
})() : undefined;
const sufixoTurn = params.has('turn') ? '&' + ['turn', 'tu', 'tp'].filter(k => params.has(k))
  .map(k => params.get(k) ? `${k}=${encodeURIComponent(params.get(k))}` : k).join('&') : '';

const $ = id => document.getElementById(id);
const agora = () => Math.round(performance.now() - T0);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function matizDe(id) { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 360; }
const css = id => `hsl(${matizDe(id)},70%,55%)`;
const cssEscura = id => `hsl(${matizDe(id)},55%,30%)`;

function descreverAparelho() {
  const ua = navigator.userAgent;
  const so = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad'
    : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows'
    : /Mac OS X/.test(ua) ? (navigator.maxTouchPoints > 1 ? 'iPad' : 'Mac')
    : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : 'outro';
  const nav = /SamsungBrowser/.test(ua) ? 'Samsung' : /Edg\//.test(ua) ? 'Edge'
    : /OPR\//.test(ua) ? 'Opera' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
    : /CriOS|Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'outro';
  return { so, nav, velocidadeEstimada: navigator.connection?.effectiveType || null,
    tela: `${screen.width}x${screen.height}`, toque: navigator.maxTouchPoints > 0 };
}
const aparelho = descreverAparelho();

// ---------- rede ----------
const telas = new Set();
const falhas = [];
let tViuTela = null, tClicou = null, meuNome = '', entrou = false, ping = null;

const sala = joinRoom({ appId: APP_ID, ...(TURN && { turnConfig: TURN }) }, SALA, {
  onJoinError: d => falhas.push({ t: agora(), erro: String(d.error).slice(0, 120) })
});
const oi = sala.makeAction('oi');
const mov = sala.makeAction('mov');
const corre = sala.makeAction('corre');
const estado = sala.makeAction('estado');
const diag = sala.makeAction('diag');

const meuOi = () => ({ nome: meuNome, aparelho, tViuTela, tClicou, tCarregou: tCarregou });
const tCarregou = agora();

oi.onMessage = (d, { peerId }) => {
  if (!d.tela) return;                 // outros celulares não importam
  if (!telas.has(peerId)) {
    telas.add(peerId);
    if (tViuTela === null) tViuTela = agora();
  }
  if (entrou) oi.send(meuOi(), { target: peerId });
  atualizarStatus();
};
sala.onPeerLeave = id => { telas.delete(id); atualizarStatus(); };

let fimRodada = null, souPegador = false;
estado.onMessage = (d, { peerId }) => {
  if (!telas.has(peerId)) return;
  fimRodada = d.fimEm != null ? Date.now() + d.fimEm : null;
  const pos = d.placar.findIndex(([id]) => id === selfId);
  $('pontos').textContent = (pos >= 0 ? d.placar[pos][1] : 0).toFixed(1) + 's';
  $('legenda').textContent = pos >= 0 && d.placar.length > 1
    ? `com o pega · ${pos + 1}º de ${d.placar.length}` : 'com o pega';
  const agoraSou = d.pegador === selfId;
  if (agoraSou && !souPegador && entrou) navigator.vibrate?.([200, 80, 200]);   // fui pego!
  souPegador = agoraSou;
  $('jogo').classList.toggle('com', souPegador);
  const nomePegador = d.placar.find(([id]) => id === d.pegador)?.[2];
  if (!d.pegador) { $('papel').textContent = 'esperando mais gente…'; $('subpapel').textContent = 'o pega-pega começa com 2 jogadores'; }
  else if (souPegador) {
    $('papel').textContent = 'VOCÊ ESTÁ COM O PEGA!';
    $('subpapel').textContent = (d.congelados || []).includes(selfId) ? 'espere… já vai poder correr' : 'encoste em alguém para passar';
  } else {
    $('papel').textContent = 'FUJA!';
    $('subpapel').textContent = (d.congelados || []).includes(selfId) ? 'congelado por um instante' : `${nomePegador || '?'} está com o pega`;
  }
  if (d.final && entrou) {
    $('ranking').innerHTML = d.placar.map(([id, s, nome]) =>
      `<li${id === selfId ? ' style="font-weight:800"' : ''}><span style="color:${css(id)}">${esc(nome)}</span> — ${s.toFixed(1)}s</li>`).join('');
    $('fim').style.display = 'flex';
    navigator.vibrate?.([120, 60, 120]);
  } else if (d.fimEm != null && $('fim').style.display === 'flex') $('fim').style.display = 'none';
};
$('fecharFim').onclick = () => { $('fim').style.display = 'none'; };

// ---------- entrada ----------
try { $('apelido').value = localStorage.getItem('pinta-chao-apelido') || ''; } catch {}
let wakeLock = null;
async function entrar() {
  if (entrou) return;
  meuNome = ($('apelido').value.trim() || 'anônimo').slice(0, 14);
  try { localStorage.setItem('pinta-chao-apelido', meuNome); } catch {}
  tClicou = agora(); entrou = true;
  $('meuNome').textContent = meuNome;
  $('jogo').style.background = `linear-gradient(${css(selfId)}, ${cssEscura(selfId)})`;
  $('entrada').style.display = 'none';
  for (const t of telas) oi.send(meuOi(), { target: t });
  try { wakeLock = await navigator.wakeLock?.request('screen'); } catch {}   // tela do celular não apaga
}
$('entrar').onclick = entrar;
$('apelido').addEventListener('keydown', e => { if (e.key === 'Enter') entrar(); });
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible' && entrou) { try { wakeLock = await navigator.wakeLock?.request('screen'); } catch {} }
});

// ---------- toque (manche virtual: encoste e arraste em qualquer lugar) ----------
let toque = null;
const manche = $('manche');
$('area').addEventListener('pointerdown', e => {
  if (!entrou) return;
  toque = { x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, id: e.pointerId };
  manche.style.display = 'block'; manche.style.left = e.clientX + 'px'; manche.style.top = e.clientY + 'px';
  if (modo === 'inclinação') { modo = 'toque'; $('inclinar').textContent = 'Usar inclinação'; }
});
addEventListener('pointermove', e => {
  if (!toque || e.pointerId !== toque.id) return;
  toque.dx = e.clientX - toque.x0; toque.dy = e.clientY - toque.y0;
  const m = Math.min(1, Math.hypot(toque.dx, toque.dy) / 55), a = Math.atan2(toque.dy, toque.dx);
  manche.firstElementChild.style.transform = `translate(calc(-50% + ${Math.cos(a) * m * 40}px), calc(-50% + ${Math.sin(a) * m * 40}px))`;
});
const soltar = e => { if (toque && e.pointerId === toque.id) { toque = null; manche.style.display = 'none'; } };
addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);

// teclado, para testar no computador
const teclas = new Set();
addEventListener('keydown', e => { if (entrou) teclas.add(e.key.toLowerCase()); });
addEventListener('keyup', e => teclas.delete(e.key.toLowerCase()));

// ---------- inclinação (DeviceOrientation; no iPhone exige pedir permissão) ----------
let modo = 'toque', sensor = 'não tentou', base = null, incl = null, eventosSensor = 0;
addEventListener('deviceorientation', e => {
  if (e.beta == null || e.gamma == null) return;
  eventosSensor++;
  if (modo !== 'inclinação') return;
  if (!base) base = { beta: e.beta, gamma: e.gamma };
  incl = { x: (e.gamma - base.gamma) / 22, z: (e.beta - base.beta) / 22 };
});
$('inclinar').onclick = async () => {
  if (modo === 'inclinação') { modo = 'toque'; incl = null; $('inclinar').textContent = 'Usar inclinação'; return; }
  try {
    if (typeof DeviceOrientationEvent?.requestPermission === 'function') {
      sensor = (await DeviceOrientationEvent.requestPermission()) === 'granted' ? 'concedida' : 'negada';
    } else sensor = 'concedida';
  } catch (e) { sensor = 'erro: ' + String(e.message || e).slice(0, 40); }
  if (sensor !== 'concedida') { mostrarAviso('O navegador não liberou o sensor de inclinação. Use o dedo.', 4000); return; }
  const antes = eventosSensor;
  base = null; modo = 'inclinação';
  $('inclinar').textContent = 'Voltar ao toque';
  setTimeout(() => {
    if (eventosSensor === antes) {
      sensor = 'sem eventos'; modo = 'toque';
      $('inclinar').textContent = 'Usar inclinação';
      mostrarAviso('Este aparelho não mandou dados de inclinação. Use o dedo.', 4000);
    }
  }, 1200);
};

function direcao() {
  let x = 0, z = 0;
  if (teclas.has('arrowleft') || teclas.has('a')) x -= 1;
  if (teclas.has('arrowright') || teclas.has('d')) x += 1;
  if (teclas.has('arrowup') || teclas.has('w')) z -= 1;
  if (teclas.has('arrowdown') || teclas.has('s')) z += 1;
  if (toque) { const m = Math.hypot(toque.dx, toque.dy); if (m > 8) { x = toque.dx / Math.max(m, 55); z = toque.dy / Math.max(m, 55); } }
  else if (modo === 'inclinação' && incl) {
    x = Math.abs(incl.x) < 0.15 ? 0 : incl.x; z = Math.abs(incl.z) < 0.15 ? 0 : incl.z;
  }
  const m = Math.hypot(x, z); if (m > 1) { x /= m; z /= m; }
  return [+x.toFixed(2), +z.toFixed(2)];
}

// botão CORRER: arrancada curta, recarrega em 3 s (a tela é quem confere)
function correr(e) {
  e?.preventDefault();
  if (!entrou || !telas.size || $('correr').disabled) return;
  corre.send(1, { target: [...telas] });
  navigator.vibrate?.(30);
  $('correr').disabled = true;
  setTimeout(() => { $('correr').disabled = false; }, 3000);
}
$('correr').addEventListener('pointerdown', correr);
addEventListener('keydown', e => { if (e.key === ' ') correr(e); });

// manda a direção ~15 vezes por segundo, só para a tela
setInterval(() => {
  if (!entrou || !telas.size) return;
  mov.send(direcao(), { target: [...telas] });
}, 66);

// ---------- relógio, status, diagnóstico ----------
setInterval(() => {
  if (fimRodada !== null) {
    const r = fimRodada - Date.now();
    $('relogio').textContent = r > 0 ? `${Math.floor(r / 60000)}:${String(Math.floor(r / 1000) % 60).padStart(2, '0')}` : '';
  } else $('relogio').textContent = '';
}, 250);

function mostrarAviso(txt, ms) {
  $('aviso').style.display = txt ? 'block' : 'none'; if (txt) $('aviso').textContent = txt;
  if (ms) setTimeout(() => mostrarAviso(null), ms);
}
function atualizarStatus() {
  const txt = telas.size ? `conectado à tela${ping != null ? ` · ${Math.round(ping)}ms` : ''}` : 'procurando a tela…';
  $('status').textContent = txt;
  $('estadoRede').textContent = telas.size ? 'tela encontrada ✔' : 'procurando a tela…';
}
setInterval(() => {
  let relays = 0; try { relays = Object.values(getRelaySockets()).filter(s => s.readyState === 1).length; } catch {}
  const t = [...telas][0];
  if (t) sala.ping(t).then(ms => { ping = ms; }).catch(() => {});
  if (t) diag.send({ ping, falhas: falhas.length, relays, pares: Object.keys(sala.getPeers()).length,
    modo, sensor, veTela: true }, { target: [...telas] });
  if (!telas.size && agora() > 20_000) {
    mostrarAviso(relays === 0
      ? 'Não consegui falar com a rede de sinalização. Avise no chat: seu aparelho e se está no Wi-Fi ou 4G.'
      : 'Não achei a tela. Se estiver no 4G, tente o Wi-Fi. Avise no chat: seu aparelho e a sua rede.');
  } else if (telas.size && $('aviso').textContent.startsWith('Não ')) mostrarAviso(null);
  atualizarStatus();
}, 2000);
atualizarStatus();
