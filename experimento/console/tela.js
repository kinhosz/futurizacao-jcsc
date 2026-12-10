// Pega-Pega · Console — versão final do experimento (tema 15: o navegador como console).
// Esta página é a TELA (projetor / tela compartilhada no Meet): roda a arena 3D
// (three.js, WebGPU com volta para WebGL), mostra um QR code e é a autoridade do jogo.
// Os celulares abrem controle.html: não desenham 3D, só mandam a direção e o "correr".
// A conexão é direta entre navegadores (WebRTC via Trystero, sinalização Nostr). Sem servidor de jogo.
//
// Regras: alguém está "com o pega" (chapéu vermelho). Encostou em outro, passa o pega.
// Quem acabou de ser pego fica parado 1,5 s, e não pode devolver na hora para quem o pegou.
// Ganha quem passar MENOS tempo com o pega na rodada.
//
// Parâmetros de URL:
//   ?sala=nome    sala (padrão "aula")
//   ?segundos=60  duração da rodada (padrão 90)
//   ?webgl        força WebGL, para comparação

import * as THREE from 'three';
import { joinRoom, selfId, getRelaySockets } from 'trystero';
import qrcode from 'qrcode-generator';

const T0 = performance.now();
const params = new URLSearchParams(location.search);
const SALA = (params.get('sala') || 'aula').toLowerCase();
const L = 11;                          // meia largura da arena
const RAIO = 0.5;
const VELOCIDADE = 5;
const VEL_PEGADOR = 5.5;               // o pegador é um pouco mais rápido
const CORRIDA = { mult: 1.9, dura: 450, recarga: 3000 };
const CONGELA = 1500, SEM_VOLTA = 2500;
const DURACAO_RODADA = (Number(params.get('segundos')) || 90) * 1000;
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
const seg = ms => ms == null ? '–' : (ms / 1000).toFixed(1) + 's';

// mesma fórmula de cor do controle.js (o celular pinta o fundo com a cor do seu boneco)
function matizDe(id) { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 360; }
const corDe = id => new THREE.Color().setHSL(matizDe(id) / 360, 0.7, 0.55);
const css = id => `hsl(${matizDe(id)},70%,55%)`;

// ---------- QR code ----------
const linkControle = new URL(`controle.html?sala=${encodeURIComponent(SALA)}${sufixoTurn}`, location.href).href;
{
  const qr = qrcode(0, 'M');
  qr.addData(linkControle); qr.make();
  $('qr').innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
  $('link').textContent = linkControle.replace(/^https?:\/\//, '');
}

// ---------- cena 3D ----------
const caixa = $('cena');
const renderer = new THREE.WebGPURenderer({ antialias: true, forceWebGL: params.has('webgl') });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
caixa.appendChild(renderer.domElement);
let backend = 'carregando';
try { await renderer.init(); backend = renderer.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL'; }
catch (e) { backend = 'falhou'; console.error(e); }

const cena = new THREE.Scene();
cena.background = new THREE.Color(0x87b6d8);
cena.fog = new THREE.Fog(0x87b6d8, 35, 70);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
cena.add(new THREE.HemisphereLight(0xdfefff, 0x4a5a3a, 1.4));
const sol = new THREE.DirectionalLight(0xfff4e0, 2.6);
sol.position.set(8, 18, 6); sol.castShadow = true;
sol.shadow.mapSize.set(2048, 2048);
Object.assign(sol.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 });
cena.add(sol);

// chão xadrez em duas cores (InstancedMesh: uma chamada de desenho)
{
  const n = 2 * L, ladrilhos = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.2, 1),
    new THREE.MeshStandardMaterial({ roughness: 0.9 }), n * n);
  const tmp = new THREE.Object3D(), a = new THREE.Color(0x7cb860), b = new THREE.Color(0x6aa852);
  for (let i = 0; i < n * n; i++) {
    const x = i % n, z = Math.floor(i / n);
    tmp.position.set(x - L + 0.5, -0.1, z - L + 0.5); tmp.updateMatrix();
    ladrilhos.setMatrixAt(i, tmp.matrix); ladrilhos.setColorAt(i, (x + z) % 2 ? a : b);
  }
  ladrilhos.receiveShadow = true; cena.add(ladrilhos);
  // terreno em volta
  const fora = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: 0x5b8f45 }));
  fora.rotation.x = -Math.PI / 2; fora.position.y = -0.21; fora.receiveShadow = true; cena.add(fora);
}

// obstáculos (caixas e muretas) — quem foge pode se esconder atrás
const obstaculos = [
  { x: -5, z: -4, w: 2, d: 2, h: 1.4, cor: 0xc98b4f },
  { x: 5, z: -4, w: 2, d: 2, h: 1.4, cor: 0xc98b4f },
  { x: -5, z: 4.5, w: 2, d: 2, h: 1.4, cor: 0xc98b4f },
  { x: 5, z: 4.5, w: 2, d: 2, h: 1.4, cor: 0xc98b4f },
  { x: 0, z: 0, w: 4, d: 1, h: 1, cor: 0xd9d4c7 },
  { x: 0, z: -7.5, w: 1, d: 3, h: 1, cor: 0xd9d4c7 },
  { x: 0, z: 7.5, w: 1, d: 3, h: 1, cor: 0xd9d4c7 },
  { x: -8.5, z: 0, w: 3, d: 1, h: 1, cor: 0xd9d4c7 },
  { x: 8.5, z: 0, w: 3, d: 1, h: 1, cor: 0xd9d4c7 },
];
for (const o of obstaculos) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(o.w, o.h, o.d), new THREE.MeshStandardMaterial({ color: o.cor, roughness: 0.7 }));
  m.position.set(o.x, o.h / 2, o.z); m.castShadow = m.receiveShadow = true; cena.add(m);
}
// muretas da borda
for (const [x, z, w, d] of [[0, -L - 0.25, 2 * L + 1, 0.5], [0, L + 0.25, 2 * L + 1, 0.5], [-L - 0.25, 0, 0.5, 2 * L], [L + 0.25, 0, 0.5, 2 * L]]) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.6, d), new THREE.MeshStandardMaterial({ color: 0x8a7f6c }));
  m.position.set(x, 0.3, z); m.castShadow = m.receiveShadow = true; cena.add(m);
}

function colidir(p) {
  const lim = L - RAIO;
  p.x = Math.max(-lim, Math.min(lim, p.x)); p.z = Math.max(-lim, Math.min(lim, p.z));
  for (const o of obstaculos) {
    const cx = Math.max(o.x - o.w / 2, Math.min(o.x + o.w / 2, p.x));
    const cz = Math.max(o.z - o.d / 2, Math.min(o.z + o.d / 2, p.z));
    const dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz);
    if (d < RAIO) {
      if (d > 1e-4) { p.x = cx + dx / d * RAIO; p.z = cz + dz / d * RAIO; }
      else p.x = o.x + (p.x < o.x ? -1 : 1) * (o.w / 2 + RAIO);   // centro dentro da caixa
    }
  }
}

function enquadrar() {
  const w = caixa.clientWidth, h = caixa.clientHeight;
  camera.aspect = w / h;
  const d = 2 * L * (camera.aspect < 1.3 ? 1.4 / camera.aspect : 1.08);
  camera.position.set(0, d * 1.0, d * 0.5);
  camera.lookAt(0, 0, -0.6);
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
enquadrar();
addEventListener('resize', enquadrar);

// ---------- bonecos ----------
const geo = {
  corpo: new THREE.CapsuleGeometry(0.36, 0.45, 6, 16),
  olho: new THREE.SphereGeometry(0.1, 12, 8),
  pupila: new THREE.SphereGeometry(0.055, 8, 6),
  chapeu: new THREE.ConeGeometry(0.3, 0.55, 16),
  aro: new THREE.TorusGeometry(0.6, 0.06, 8, 32),
};
const mat = {
  branco: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 }),
  preto: new THREE.MeshStandardMaterial({ color: 0x111111 }),
  vermelho: new THREE.MeshStandardMaterial({ color: 0xe8262b, emissive: 0x550000, roughness: 0.4 }),
  aro: new THREE.MeshBasicMaterial({ color: 0xff3030 }),
};
function criarBoneco(cor) {
  const g = new THREE.Group();
  const corpo = new THREE.Mesh(geo.corpo, new THREE.MeshStandardMaterial({ color: cor, roughness: 0.45 }));
  corpo.position.y = 0.6; corpo.castShadow = true; g.add(corpo);
  for (const lado of [-1, 1]) {
    const olho = new THREE.Mesh(geo.olho, mat.branco); olho.position.set(lado * 0.14, 0.82, 0.3); g.add(olho);
    const pup = new THREE.Mesh(geo.pupila, mat.preto); pup.position.set(lado * 0.14, 0.82, 0.38); g.add(pup);
  }
  const chapeu = new THREE.Mesh(geo.chapeu, mat.vermelho); chapeu.position.y = 1.28; chapeu.castShadow = true; chapeu.visible = false; g.add(chapeu);
  const aro = new THREE.Mesh(geo.aro, mat.aro); aro.rotation.x = -Math.PI / 2; aro.position.y = 0.03; aro.visible = false; g.add(aro);
  g.scale.setScalar(1.3);
  g.userData = { corpo, chapeu, aro };
  return g;
}

// ---------- jogadores (cada um é um celular-controle) ----------
const jogadores = new Map();
function criarJogador(id, nome) {
  let j = jogadores.get(id);
  if (j) { j.nome = nome; j.etiqueta.textContent = nome; return j; }
  const cor = corDe(id), boneco = criarBoneco(cor);
  cena.add(boneco);
  const etiqueta = document.createElement('div');
  etiqueta.className = 'nome'; etiqueta.style.color = css(id); etiqueta.textContent = nome;
  document.body.appendChild(etiqueta);
  j = { id, nome, cor, boneco, etiqueta, x: 0, z: 0, dir: [0, 0], ang: 0, ultimaEntrada: 0,
        corridaAte: 0, corridaPronta: 0, congeladoAte: 0, tempoCom: 0, pegou: 0, foiPego: 0,
        info: null, diag: null, ping: null, saiu: null, entradas: 0 };
  posicaoAleatoria(j);
  jogadores.set(id, j);
  return j;
}
function posicaoAleatoria(j) {
  for (let k = 0; k < 30; k++) {
    j.x = (Math.random() - 0.5) * (2 * L - 2); j.z = (Math.random() - 0.5) * (2 * L - 2);
    const livre = obstaculos.every(o => Math.abs(j.x - o.x) > o.w / 2 + 0.8 || Math.abs(j.z - o.z) > o.d / 2 + 0.8);
    const longe = [...jogadores.values()].every(o => o === j || o.saiu || Math.hypot(o.x - j.x, o.z - j.z) > 2.5);
    if (livre && longe) break;
  }
}
const ativos = () => [...jogadores.values()].filter(j => !j.saiu && j.info);

// ---------- pega-pega ----------
let pegador = null, semVolta = { id: null, ate: 0 };
function definirPegador(id, motivo) {
  pegador = id;
  for (const j of jogadores.values()) { j.boneco.userData.chapeu.visible = j.id === id; j.boneco.userData.aro.visible = j.id === id; }
  const j = jogadores.get(id);
  $('banner').innerHTML = j ? `<span style="color:${css(id)}">${esc(j.nome)}</span> está com o pega!` : '';
  if (motivo) registrar(motivo);
  enviarEstado();
}
function sortearPegador() {
  const a = ativos();
  if (a.length < 2) { if (pegador) definirPegador(null); return; }
  const j = a[Math.floor(Math.random() * a.length)];
  j.congeladoAte = performance.now() + CONGELA;
  definirPegador(j.id, `🎲 ${j.nome} começa com o pega`);
}
function verificarPega(t) {
  const p = jogadores.get(pegador);
  if (!p || p.saiu || t < p.congeladoAte) return;
  for (const o of jogadores.values()) {
    if (o === p || o.saiu || !o.info) continue;
    if (o.id === semVolta.id && t < semVolta.ate) continue;
    if (Math.hypot(o.x - p.x, o.z - p.z) < RAIO * 2.6) {
      p.pegou++; o.foiPego++;
      o.congeladoAte = t + CONGELA;
      semVolta = { id: p.id, ate: t + SEM_VOLTA };
      dados.pegas.push({ t: agora(), pegador: p.nome, pego: o.nome });
      definirPegador(o.id, `👋 ${p.nome} pegou ${o.nome}`);
      return;
    }
  }
}

// ---------- rede ----------
const falhas = [];
const sala = joinRoom({ appId: APP_ID, ...(TURN && { turnConfig: TURN }) }, SALA, {
  onJoinError: d => {
    falhas.push({ t: agora(), par: d.peerId, erro: String(d.error).slice(0, 120) });
    registrar(`falha de conexão com ${nomeDe(d.peerId)}: ${String(d.error).slice(0, 80)}`, 'ruim');
  }
});
const oi = sala.makeAction('oi');         // tela→todos {tela:true}; controle→tela {nome, aparelho, ...}
const mov = sala.makeAction('mov');       // controle→tela [dx, dz]
const corre = sala.makeAction('corre');   // controle→tela (apertou "correr")
const estado = sala.makeAction('estado'); // tela→controles {fimEm, placar, pegador, final}
const diag = sala.makeAction('diag');     // controle→tela {ping, falhas, relays, pares, modo, sensor}

const nomeDe = id => jogadores.get(id)?.nome || (id ? id.slice(0, 5) : '?');

sala.onPeerJoin = id => { oi.send({ tela: true, backend }, { target: id }); atualizarStatus(); };
sala.onPeerLeave = id => {
  const j = jogadores.get(id);
  if (j && !j.saiu) {
    j.saiu = agora(); j.boneco.visible = false; j.etiqueta.style.display = 'none';
    registrar(`${j.nome} saiu`);
    if (pegador === id) sortearPegador();
  }
  atualizarStatus(); atualizarPainel();
};
oi.onMessage = (d, { peerId }) => {
  if (d.tela) { registrar('⚠ outra tela abriu a mesma sala', 'ruim'); return; }
  const novo = !jogadores.has(peerId) || jogadores.get(peerId).saiu;
  const j = criarJogador(peerId, String(d.nome || 'anônimo').slice(0, 14));
  j.saiu = null; j.boneco.visible = true;
  j.info = { ...d, chegouNaTela: agora() };
  if (novo) registrar(`${j.nome} entrou · ${d.aparelho?.so}/${d.aparelho?.nav} · achou a tela em ${seg(d.tViuTela)} · jogando em ${seg(d.tClicou)}`, 'bom');
  if (!pegador || jogadores.get(pegador)?.saiu) sortearPegador();
  else enviarEstado(peerId);
  atualizarPainel();
};
mov.onMessage = (d, { peerId }) => {
  const j = jogadores.get(peerId); if (!j || j.saiu || !Array.isArray(d)) return;
  let [x, z] = d.map(Number); x = x || 0; z = z || 0;
  const m = Math.hypot(x, z);
  j.dir = m > 1 ? [x / m, z / m] : [x, z];
  j.ultimaEntrada = performance.now();
  j.entradas++;
};
corre.onMessage = (_, { peerId }) => {
  const j = jogadores.get(peerId), t = performance.now();
  if (!j || t < j.corridaPronta) return;
  j.corridaAte = t + CORRIDA.dura; j.corridaPronta = t + CORRIDA.recarga;
};
diag.onMessage = (d, { peerId }) => { const j = jogadores.get(peerId); if (j) j.diag = d; };

function placar() {   // menos tempo com o pega = melhor
  return ativos().sort((a, b) => a.tempoCom - b.tempoCom).map(j => [j.id, +j.tempoCom.toFixed(1), j.nome]);
}
function enviarEstado(target, final = false) {
  const t = performance.now();
  const msg = { fimEm: fimRodada ? fimRodada - Date.now() : null, placar: placar(), pegador, final,
    congelados: ativos().filter(j => j.congeladoAte > t).map(j => j.id) };
  estado.send(msg, target ? { target } : undefined);
}

// ---------- rodada ----------
let fimRodada = null;
const dados = { jogo: 'pega-pega', sala: SALA, versao: 'console', backendTela: backend,
  inicio: new Date().toISOString(), eventos: [], rodadas: [], pegas: [] };

function iniciarRodada() {
  for (const j of jogadores.values()) { j.tempoCom = 0; j.pegou = 0; j.foiPego = 0; if (!j.saiu) posicaoAleatoria(j); }
  fimRodada = Date.now() + DURACAO_RODADA;
  $('fim').style.display = 'none';
  registrar(`▶ rodada iniciada (${DURACAO_RODADA / 1000}s) com ${ativos().length} jogadores`);
  sortearPegador();
}
function terminarRodada() {
  fimRodada = null;
  const p = placar();
  enviarEstado(null, true);
  registrar('■ fim da rodada: ' + p.map(([, s, n]) => `${n} ${s}s`).join(', '));
  dados.rodadas.push({ fim: new Date().toISOString(),
    placar: ativos().map(j => ({ nome: j.nome, segundosComOPega: +j.tempoCom.toFixed(1), pegou: j.pegou, foiPego: j.foiPego })) });
  $('ranking').innerHTML = p.map(([id, s, n]) => `<li><span style="color:${css(id)}">${esc(n)}</span> — ${s}s com o pega</li>`).join('') || '<li>ninguém jogou</li>';
  $('fim').style.display = 'flex';
  setTimeout(() => { if (!fimRodada) $('fim').style.display = 'none'; }, 10000);
}
$('iniciar').onclick = iniciarRodada;
$('iniciar').textContent = `Iniciar rodada (${DURACAO_RODADA / 1000}s)`;

// ---------- laço principal: a tela move todo mundo e decide quem pegou quem ----------
let ultimo = performance.now(), quadros = 0, fps = 0, tFps = performance.now();
const v = new THREE.Vector3();
renderer.setAnimationLoop(() => {
  const t = performance.now(), dtReal = (t - ultimo) / 1000, dt = Math.min(0.05, dtReal); ultimo = t;
  quadros++; if (t - tFps > 1000) { fps = Math.round(quadros * 1000 / (t - tFps)); quadros = 0; tFps = t; }
  const w = caixa.clientWidth, h = caixa.clientHeight;
  const emRodada = fimRodada !== null;
  for (const j of jogadores.values()) {
    if (j.saiu) continue;
    if (t - j.ultimaEntrada > 800) j.dir = [0, 0];   // controle sumiu: para o boneco
    const congelado = t < j.congeladoAte;
    let vel = (j.id === pegador ? VEL_PEGADOR : VELOCIDADE) * (t < j.corridaAte ? CORRIDA.mult : 1);
    if (congelado) vel = 0;
    j.x += j.dir[0] * vel * dt; j.z += j.dir[1] * vel * dt;
    colidir(j);
    if (j.id === pegador && emRodada) j.tempoCom += dtReal;   // tempo de relógio, não depende do fps
    // animação: vira para onde anda, balança ao andar, treme quando congelado
    const andando = Math.hypot(j.dir[0], j.dir[1]) > 0.1 && !congelado;
    if (andando) {
      const alvo = Math.atan2(j.dir[0], j.dir[1]);
      let d = alvo - j.ang; d = Math.atan2(Math.sin(d), Math.cos(d)); j.ang += d * Math.min(1, dt * 14);
    }
    const b = j.boneco;
    b.position.set(j.x + (congelado ? Math.sin(t / 25) * 0.04 : 0), andando ? Math.abs(Math.sin(t / 90)) * 0.18 : 0, j.z);
    b.rotation.y = j.ang;
    b.userData.corpo.scale.set(1, andando ? 0.95 + Math.abs(Math.cos(t / 90)) * 0.08 : 1, 1);
    if (j.id === pegador) b.userData.aro.scale.setScalar(1 + Math.sin(t / 150) * 0.12);
    v.set(j.x, 2.2, j.z).project(camera);
    j.etiqueta.style.display = 'block';
    j.etiqueta.style.left = ((v.x + 1) / 2 * w) + 'px';
    j.etiqueta.style.top = ((1 - v.y) / 2 * h) + 'px';
    j.etiqueta.style.opacity = congelado ? 0.5 : 1;
  }
  verificarPega(t);
  if (emRodada) {
    const r = fimRodada - Date.now();
    $('relogio').textContent = r > 0 ? `${Math.floor(r / 60000)}:${String(Math.floor(r / 1000) % 60).padStart(2, '0')}` : '';
    if (r <= 0) terminarRodada();
  } else $('relogio').textContent = '';
  renderer.render(cena, camera);
});

let ultimoPlacar = '';
setInterval(() => {
  const html = placar().map(([id, s, n]) =>
    `<div${id === pegador ? ' class="com"' : ''}><span style="color:${css(id)}">${id === pegador ? '🔴 ' : ''}${esc(n)}</span><b>${s.toFixed(1)}s</b></div>`).join('');
  if (html !== ultimoPlacar) { $('placar').innerHTML = html || '<div class="vazio">esperando jogadores…</div>'; ultimoPlacar = html; }
}, 300);

setInterval(() => {
  enviarEstado();   // placar, relógio e quem está com o pega para os celulares
  for (const id of Object.keys(sala.getPeers()))
    sala.ping(id).then(ms => { const j = jogadores.get(id); if (j) j.ping = ms; }).catch(() => {});
  atualizarStatus(); atualizarPainel();
  try { localStorage.setItem('pega-pega-console-' + SALA, JSON.stringify(exportar())); } catch {}
}, 1000);

// ---------- status, painel de dados ----------
function atualizarStatus() {
  let relays = 0; try { relays = Object.values(getRelaySockets()).filter(s => s.readyState === 1).length; } catch {}
  const n = ativos().length;
  $('status').textContent = `sala "${SALA}" · ${n} controle${n === 1 ? '' : 's'} · 3D em ${backend} · ${fps} fps · relays ${relays}`;
}
function registrar(txt, cls) {
  dados.eventos.push({ hora: new Date().toISOString(), t: agora(), txt });
  const el = document.createElement('div');
  el.textContent = `${new Date().toLocaleTimeString('pt-BR')}  ${txt}`; if (cls) el.className = cls;
  $('log').prepend(el);
}
function exportar() {
  return { ...dados, fim: new Date().toISOString(), linkControle,
    jogadores: [...jogadores.values()].map(j => ({ nome: j.nome, ...j.info, diag: j.diag, ping: j.ping,
      entradasRecebidas: j.entradas, saiu: j.saiu })),
    falhasVistasPelaTela: falhas };
}
const mediana = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
function atualizarPainel() {
  const js = [...jogadores.values()].filter(j => j.info);
  $('rConectados').textContent = js.filter(j => !j.saiu).length;
  $('rTempo').textContent = seg(mediana(js.map(j => j.info.tClicou).filter(x => x != null)));
  const inc = js.filter(j => j.diag?.sensor === 'concedida').length;
  const tentou = js.filter(j => j.diag?.sensor && j.diag.sensor !== 'não tentou').length;
  $('rInclina').textContent = tentou ? `${inc}/${tentou}` : '–';
  $('rFalhas').textContent = falhas.length + js.reduce((s, j) => s + (j.diag?.falhas || 0), 0);
  $('tabela').innerHTML = js.map(j => {
    const i = j.info, d = j.diag || {};
    return `<tr${j.saiu ? ' style="opacity:.45"' : ''}>
      <td style="color:${css(j.id)}">${esc(j.nome)}</td>
      <td>${esc(i.aparelho?.so)} / ${esc(i.aparelho?.nav)}</td>
      <td>${seg(i.tViuTela)}</td>
      <td>${seg(i.tClicou)}</td>
      <td>${esc(d.modo || 'toque')}</td>
      <td class="${d.sensor === 'concedida' ? 'bom' : d.sensor && d.sensor !== 'não tentou' ? 'ruim' : ''}">${esc(d.sensor || '–')}</td>
      <td>${j.ping != null ? Math.round(j.ping) + 'ms' : '–'}</td>
      <td>${j.pegou} / ${j.foiPego}</td></tr>`;
  }).join('');
}
const mostrarDados = vis => { $('dados').style.display = vis ? 'block' : 'none'; };
$('verDados').onclick = () => mostrarDados(true);
$('fecharDados').onclick = () => mostrarDados(false);
addEventListener('keydown', e => {
  if (e.key === 'p') mostrarDados($('dados').style.display !== 'block');
  if (e.key === ' ' && !fimRodada) { e.preventDefault(); iniciarRodada(); }
});
$('baixar').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(exportar(), null, 2)], { type: 'application/json' }));
  a.download = `pega-pega-${SALA}-${new Date().toISOString().slice(0, 16).replace(':', 'h')}.json`;
  a.click();
};
if (params.has('debug')) window.__jogo = { jogadores, get pegador() { return pegador; } };
registrar(`tela abriu a sala "${SALA}" · 3D em ${backend} · id ${selfId.slice(0, 5)}`);
atualizarStatus();
