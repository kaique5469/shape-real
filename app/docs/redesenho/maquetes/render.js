// uso: node render.js <arquivo.html> <prefixo> [escala] [360]  (grava em png/ ou png360/ ao lado do HTML; crie as pastas antes)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [,, arq, pref, esc] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1800, height: 1200 }, deviceScaleFactor: Number(esc || 2) });
  const erros = [];
  p.on('pageerror', e => erros.push(String(e)));
  p.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  await p.goto('file://' + path.resolve(arq));
  await p.evaluate(() => document.fonts.ready);
  if (process.argv[5] === '360') await p.evaluate(() => document.querySelectorAll('section.tela:not(.desk)').forEach(t => t.classList.add('s360')));
  await p.waitForTimeout(300);
  const fontes = await p.evaluate(() => [...document.fonts].map(f => f.family + ':' + f.status));
  const telas = await p.$$('section.tela, .quadro, .folha');
  const out = path.dirname(path.resolve(arq)) + (process.argv[5]==='360' ? '/png360/' : '/png/');
  for (const t of telas) {
    const id = await t.getAttribute('id');
    await t.screenshot({ path: out + pref + '-' + id + '.png' });
  }
  // estouro: elementos que passam da borda da tela
  const estouro = await p.evaluate(() => {
    const r = [];
    document.querySelectorAll('section.tela').forEach(s => {
      const R = s.getBoundingClientRect();
      s.querySelectorAll('*').forEach(e => {
        const q = e.getBoundingClientRect();
        if (q.width && (q.right > R.right + 1 || q.left < R.left - 1) && !e.closest('.hoje-hero .corpo') ) r.push(s.id + ' ' + e.tagName + '.' + e.className.toString().slice(0,30) + ' ' + Math.round(q.left - R.left) + '..' + Math.round(q.right - R.left));
      });
    });
    return r.slice(0, 30);
  });
  console.log(JSON.stringify({ telas: telas.length, fontes: [...new Set(fontes)], erros, estouro }, null, 1));
  await b.close();
})();
