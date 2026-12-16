/* Catalogue: search, category filter and the request list shared with the landing page. */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], store = 'enayah-request';
  const q = $('#q'), chips = $$('.chips button'), cards = $$('.card'), count = $('#count'), basket = $('#basket'), burger = $('.burger');
  $('.top').classList.add('solid'); $('[data-year]').textContent = new Date().getFullYear();
  burger.onclick = () => burger.setAttribute('aria-expanded', document.body.classList.toggle('menu'));
  // forgiving search: alef, ta marbuta, diacritics and Arabic digits all match
  const norm = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ً-ْـ]/g, '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\/(),،"®-]/g, ' ');
  cards.forEach(c => { c.hay = ' ' + norm(c.dataset.s); });
  let f = new URLSearchParams(location.search).get('c') || ''; if (!chips.some(b => b.dataset.f === f)) f = '';
  const run = () => {
    const w = norm(q.value).split(/\s+/).filter(Boolean); let n = 0;
    cards.forEach(c => { const ok = (!f || c.dataset.c === f) && w.every(x => ['', 'ال', 'وال', 'لل', 'و'].some(a => c.hay.includes(' ' + a + x))); c.hidden = !ok; n += ok; });
    chips.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); count.textContent = n ? count.dataset.one.replace('{n}', n) : count.dataset.none;
    const u = new URL(location); f ? u.searchParams.set('c', f) : u.searchParams.delete('c'); history.replaceState(null, '', u);
  };
  chips.forEach(b => { b.onclick = () => { f = b.dataset.f; run(); }; }); q.oninput = run; run();
  const on = chips.find(b => b.dataset.f === f); if (f && on) on.parentElement.scrollLeft = on.offsetLeft - 60;
  const lang = $('[data-lang]'); lang.addEventListener('click', () => { lang.search = location.search; });
  let items = []; try { items = JSON.parse(localStorage.getItem(store)) || []; } catch {}
  const adds = $$('.add').map(b => ({ b, v: JSON.parse(b.dataset.add), off: b.textContent }));
  const sync = () => {
    adds.forEach(({ b, v, off }) => { const is = items.some(i => i[0] === v[0]); b.setAttribute('aria-pressed', is); b.textContent = is ? b.dataset.on : off; });
    basket.hidden = !items.length; const s = basket.firstElementChild; s.textContent = `${s.dataset.label} (${items.length})`;
  };
  adds.forEach(({ b, v }) => { b.onclick = () => { const i = items.findIndex(x => x[0] === v[0]); i < 0 ? items.push(v) : items.splice(i, 1); try { localStorage.setItem(store, JSON.stringify(items)); } catch {} sync(); }; });
  sync();
})();
