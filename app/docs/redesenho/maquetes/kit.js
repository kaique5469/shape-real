// Shape Real · "Chão de academia" · peças desenhadas (maquete)
(function(){
const COR = {a:'#d92b24',b:'#1f56f2',c:'#ffc21a',d:'#12843f',e:'#eceee9',f:'#a9afb6'};
const ESC = {a:'#7d140f',b:'#0d2a7d',c:'#9a6f00',d:'#084420',e:'#9a9d98',f:'#5d636a'};
const TINTA = {a:'#fff',b:'#fff',c:'#15171a',d:'#fff',e:'#15171a',f:'#15171a'};
const VB = {'fem-front':'-50 -40 734 1538','fem-back':'756 0 774 1448','mas-front':'0 0 724 1448','mas-back':'724 0 724 1448'};
let uid = 0;

// Anilha de frente (bumper plate): aro, face, sulco, cubo de aço com furo, letra e kg em relevo
function placa(el){
  const k = el.dataset.letra.toLowerCase(), cor = COR[k] || k, esc = ESC[k] || '#333', tinta = TINTA[k] || '#fff';
  const kg = el.dataset.kg || '', id = 'p' + (++uid), letra = el.dataset.letra.toUpperCase();
  const gravada = tinta === '#fff' ? 'rgba(255,255,255,.92)' : 'rgba(20,22,25,.88)';
  el.innerHTML = `<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
  <defs>
    <radialGradient id="${id}f" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="${cor}"/><stop offset=".62" stop-color="${cor}"/><stop offset="1" stop-color="${esc}"/></radialGradient>
    <linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".45" stop-color="#b9bfc6"/><stop offset=".55" stop-color="#8d949c"/><stop offset="1" stop-color="#dfe3e7"/></linearGradient>
    <radialGradient id="${id}s" cx="50%" cy="50%" r="50%"><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
  </defs>
  <circle cx="100" cy="100" r="99" fill="${esc}"/>
  <circle cx="100" cy="100" r="95" fill="url(#${id}f)"/>
  <circle cx="100" cy="100" r="95" fill="url(#${id}s)"/>
  <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(0,0,0,.16)" stroke-width="1.5"/>
  <circle cx="100" cy="100" r="47" fill="none" stroke="rgba(0,0,0,.30)" stroke-width="4"/>
  <circle cx="100" cy="100" r="44.5" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="1"/>
  <circle cx="100" cy="100" r="31" fill="url(#${id}a)"/>
  <circle cx="100" cy="100" r="31" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>
  <circle cx="100" cy="100" r="25" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1"/>
  <circle cx="100" cy="100" r="13.5" fill="#0b0c0d"/>
  <circle cx="100" cy="100" r="13.5" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/>
  <text x="100" y="47" text-anchor="middle" dominant-baseline="central" font-family="Big Shoulders" font-weight="900" font-size="46" fill="${gravada}" style="paint-order:stroke" stroke="rgba(0,0,0,.18)" stroke-width="1">${letra}</text>
  ${kg ? `<text x="100" y="155" text-anchor="middle" dominant-baseline="central" font-family="Big Shoulders" font-weight="900" font-size="19" letter-spacing="1.5" fill="${gravada}" opacity=".85">${kg} KG</text>` : ''}
  </svg>`;
}

// Corpo: músculos acesos nas cores do treino (desenho MIT, react-muscle-highlighter)
function corpo(el){
  const key = (el.dataset.sexo || 'fem') + '-' + (el.dataset.lado || 'front');
  const base = el.dataset.base || '#272b30', cabelo = el.dataset.cabelo || base;
  const map = {};
  (el.dataset.acesas || '').split(',').filter(Boolean).forEach(p => { const [s,c] = p.split(':'); map[s] = COR[c] || c; });
  const contorno = el.dataset.contorno || 'rgba(0,0,0,.55)';
  let out = '';
  for (const part of window.CORPO[key]) {
    const f = map[part.slug] || (part.slug === 'hair' ? cabelo : base);
    for (const d of part.d) out += `<path d="${d}" fill="${f}" stroke="${contorno}" stroke-width="3"/>`;
  }
  el.innerHTML = `<svg viewBox="${VB[key]}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${out}</svg>`;
}

// Barra carregada (vista de lado): anilhas por lado, da mais pesada para a mais leve
function barra(el){
  const lados = (el.dataset.anilhas || '').split(',').filter(Boolean).map(s => { const [kg,c] = s.split(':'); return {kg:parseFloat(kg.replace(',','.')), c}; });
  const H = {25:86,20:86,15:72,10:58,5:42,2.5:32,1.25:26};
  const W = {25:16,20:15,15:14,10:12,5:9,2.5:7,1.25:6};
  const id = 'b' + (++uid);
  let x = 128, plates = '';
  for (const p of lados) {
    const h = H[p.kg] || 40, w = W[p.kg] || 8, cor = COR[p.c] || p.c, esc = ESC[p.c] || '#444';
    plates += `<rect x="${x}" y="${50-h/2}" width="${w}" height="${h}" rx="2.5" fill="${cor}"/><rect x="${x}" y="${50-h/2}" width="${w}" height="${h}" rx="2.5" fill="url(#${id}g)"/><rect x="${x+w-2}" y="${50-h/2}" width="2" height="${h}" fill="${esc}" opacity=".7"/>`;
    x += w + 1.5;
  }
  el.innerHTML = `<svg viewBox="${el.dataset.recorte || '0 0 300 100'}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
   <defs><linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f4"/><stop offset=".5" stop-color="#8f969e"/><stop offset="1" stop-color="#c9ced4"/></linearGradient>
   <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".30"/></linearGradient></defs>
   <rect x="0" y="46.5" width="118" height="7" rx="2" fill="url(#${id}m)"/>
   <rect x="112" y="38" width="12" height="24" rx="2" fill="url(#${id}m)"/>
   <rect x="124" y="44" width="176" height="12" rx="3" fill="url(#${id}m)"/>
   ${plates}
   <rect x="${x+2}" y="40" width="9" height="20" rx="2" fill="#2b2f34"/><rect x="${x+11}" y="47" width="10" height="6" rx="1" fill="#2b2f34"/>
  </svg>`;
}

// Ícones de traço (desenhados aqui, traço 2)
const I = {
  check:'<path d="M5 12.5l4.2 4.2L19 7"/>',
  seta:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  volta:'<path d="M15 5l-7 7 7 7"/>',
  mais:'<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
  hoje:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  ficha:'<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h7M8.5 18h4"/>',
  evol:'<path d="M4 19h16"/><path d="M5 15l4-4 3.5 2.5L19 7"/><path d="M15 7h4v4"/>',
  dieta:'<path d="M4 11h16a8 8 0 01-16 0z"/><path d="M9 7c0-2 1.5-2 1.5-4M13.5 7c0-2 1.5-2 1.5-4"/>',
  conta:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1.4-3.6 4.2-5.2 7.5-5.2s6.1 1.6 7.5 5.2"/>',
  alunos:'<circle cx="9" cy="8.5" r="3.6"/><path d="M2.8 19.5c1.1-3.2 3.4-4.6 6.2-4.6s5.1 1.4 6.2 4.6"/><path d="M15.5 5.3a3.4 3.4 0 010 6.4M17.6 14.9c1.9.6 3.1 2.1 3.7 4.6"/>',
  modelos:'<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
  whats:'<path d="M12 3.6a8.4 8.4 0 00-7.3 12.6L3.6 20.4l4.3-1.1A8.4 8.4 0 1012 3.6z"/><path d="M9 8.8c.2 2.6 3.4 5.9 6.1 6.2.6 0 1.1-.6 1.2-1.2l-1.8-.9-.9.9c-1.1-.5-2.2-1.6-2.7-2.7l.9-.9-.9-1.8c-.6.1-1.2.6-1.2 1.2" stroke-width="1.6"/>',
  partilha:'<path d="M12 15V3.5M7.5 8L12 3.5 16.5 8"/><path d="M5 12.5V19a1.5 1.5 0 001.5 1.5h11A1.5 1.5 0 0019 19v-6.5"/>',
  trofeu:'<path d="M7.5 4h9v5.5a4.5 4.5 0 01-9 0z"/><path d="M7.5 6H4.5c0 3 1.4 4.6 3.4 4.9M16.5 6h3c0 3-1.4 4.6-3.4 4.9M12 14v3.5M8.5 20.5h7M9.5 17.5h5"/>',
  relogio:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4.2l2.6 1.6M10 2.8h4"/>',
  msg:'<path d="M4 6.5A2.5 2.5 0 016.5 4h11A2.5 2.5 0 0120 6.5v8a2.5 2.5 0 01-2.5 2.5H10l-4.5 3.5V17h0A2.5 2.5 0 014 14.5z"/>',
  sino:'<path d="M6 16.5V11a6 6 0 1112 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 004 0"/>',
  raio:'<path d="M13 3L5.5 13.5H11l-1 7.5 7.5-10.5H12z"/>',
  dor:'<path d="M12 3.5l9 16H3z"/><path d="M12 10v4.2M12 17v.3"/>',
  baixar:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19.5h14"/>',
  troca:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  lapis:'<path d="M15.5 4.5l4 4L9 19H5v-4z"/>',
  fogo:'<path d="M12 21c4 0 6.5-2.6 6.5-6.3 0-3.7-2.8-6-4.2-9.2-1.6 2.4-2.1 4-2.1 5.6-1.2-.7-2-2-2.2-3.6-2.3 2-4.5 4.5-4.5 7.4C5.5 18.4 8 21 12 21z"/>',
  olho:'<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  cadeado:'<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 017 0v2.7"/>',
  colar:'<rect x="6" y="5" width="12" height="16" rx="2.4"/><path d="M9.5 5V3.5h5V5"/>'
};
function icone(el){
  const n = el.dataset.i, w = el.dataset.w || 2;
  el.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||''}</svg>`;
}

document.querySelectorAll('[data-placa]').forEach(placa);
document.querySelectorAll('[data-corpo]').forEach(corpo);
document.querySelectorAll('[data-barra]').forEach(barra);
document.querySelectorAll('[data-i]').forEach(icone);
document.querySelectorAll('.led').forEach(e => { if(!e.dataset.fantasma) e.dataset.fantasma = e.textContent.replace(/[0-9]/g,'8'); });
})();
