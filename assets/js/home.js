/* Landing page behaviour. Everything readable is in the HTML; this adds motion and the tools. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = JSON.parse($('#data').textContent), T = D.t, root = document.body.dataset.root, rtl = document.documentElement.dir === 'rtl';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('still'), NS = 'http://www.w3.org/2000/svg';
  const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.append(e); return e; };
  const ink = '#0b2f44', clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  if (!calm) gsap.registerPlugin(ScrollTrigger);

  /* loops that only run while on screen */
  const loops = [];
  const loop = (node, fn) => {
    const o = { on: false, fn }; loops.push(o);
    new IntersectionObserver(e => { o.on = e[e.length - 1].isIntersecting; }, { rootMargin: '60px' }).observe(node);
  };
  const tick = t => { for (const o of loops) if (o.on) o.fn(t); requestAnimationFrame(tick); };

  /* ---------- header ---------- */
  const top = $('.top'), burger = $('.burger'), nav = $('#nav');
  const onScroll = () => top.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const menu = o => { document.body.classList.toggle('menu', o); burger.setAttribute('aria-expanded', o); };
  burger.onclick = () => menu(!document.body.classList.contains('menu'));
  nav.onclick = e => e.target.closest('a') && menu(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu')) { menu(false); burger.focus(); } });
  // switching language keeps your place on the page
  const lang = $('[data-lang]');
  lang.addEventListener('click', () => {
    const s = $$('main section[id]').filter(x => x.getBoundingClientRect().top < innerHeight * .4).pop();
    if (s && s.id !== 'hero') lang.hash = s.id;
  });

  /* ---------- headings stretch like cloth: width axis in English, kashida in Arabic ---------- */
  const stretch = (h, max = 3) => {
    const ks = $$('.k', h); let last = -1;
    return v => {
      if (!rtl) return h.style.setProperty('--wd', (82 + v * 33).toFixed(1) + '%');
      const n = Math.round(v * max); if (n === last) return; last = n;
      ks.forEach(k => { k.textContent = 'ـ'.repeat(n); });
    };
  };

  /* ---------- hero ---------- */
  const hero = $('#hero'), copy = $('.hero-copy'), lines = $$('.statement span');
  let cloth = null;
  if (!calm && window.Cloth) cloth = Cloth($('#cloth'), `${root}assets/img/surgeon-${innerWidth * devicePixelRatio > 1000 ? 1600 : 900}.webp`, rtl);
  const h1 = stretch($('h1'), 5);
  if (!cloth) { hero.classList.add('still'); h1(.6); }
  else {
    document.documentElement.classList.add('gl');
    gsap.to(cloth, { open: 1, duration: 3.2, ease: 'power3.out' });
    const reveal = delay => gsap.to(cloth, { win: 1, duration: 1.5, delay, ease: 'expo.out' });
    const o = { v: 0 }; h1(0);
    gsap.to(o, { v: 1, duration: 2, delay: .15, ease: 'power3.out', onUpdate: () => h1(o.v) });
    const under = () => { cloth.below = copy.offsetTop + copy.offsetHeight; }; under(); addEventListener('resize', under); document.fonts.ready.then(under);
    cloth.tx = cloth.mx = innerWidth * .5; cloth.ty = cloth.my = innerHeight * .4;
    hero.addEventListener('pointermove', e => { cloth.tx = e.clientX; cloth.ty = e.clientY; cloth.tm = 1; }, { passive: true });
    hero.addEventListener('pointerleave', () => { cloth.tm = 0; });
    loop(hero, t => {
      const r = hero.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, 1);
      cloth.hole = clamp(p / .55, 0, 1); cloth.frame(t);
      const a = clamp(1 - p / .2, 0, 1);
      copy.style.opacity = a; copy.style.transform = `translateY(${-p * 160}px)`; copy.style.pointerEvents = a > .3 ? '' : 'none';
      lines.forEach((l, i) => { const k = clamp((p - .48 - i * .11) / .12, 0, 1); l.style.opacity = k; l.style.transform = `translateY(${(1 - k) * 40}px)`; });
    });
    // the logo assembles on the cloth, then takes its place in the header
    let seen = 1; try { seen = sessionStorage.getItem('enayah-in'); sessionStorage.setItem('enayah-in', 1); } catch {}
    if (!seen && scrollY < 10) {
      const m = $('.top .mark'), b = m.getBoundingClientRect(), s = Math.min(innerHeight * .5, 420) / b.height;
      reveal(1.9);
      gsap.timeline()
        .set(m, { x: innerWidth / 2 - b.left - b.width / 2, y: innerHeight * .46 - b.top - b.height / 2, scale: s, transformOrigin: '50% 50%' })
        .fromTo($$('.mk-red path', m), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .8, stagger: .1, ease: 'power3.out' }, .1)
        .fromTo($('.mk-crescent', m), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .7, ease: 'power2.inOut' }, .35)
        .fromTo([$('.mk-ar', m), $('.mk-en', m)], { opacity: 0 }, { opacity: 1, duration: .5 }, .7)
        .to(m, { x: 0, y: 0, scale: 1, duration: 1, ease: 'power3.inOut', clearProps: 'transform' }, 1.45)
        .fromTo(['h1', '.hero-copy p', '.hero-copy .row', '.brand-name', '.nav', '.lang', '.cta', '.burger'], { opacity: 0 }, { opacity: 1, duration: .6, clearProps: 'opacity' }, 1.85);
    } else reveal(.2);
  }

  if (!calm) {
    $$('h2.stretch').forEach(h => { const f = stretch(h), hold = () => { h.style.minHeight = ''; f(1); h.style.minHeight = h.offsetHeight + 'px'; };
      document.fonts.ready.then(() => { hold(); f(0); ScrollTrigger.create({ trigger: h, start: 'top 95%', end: 'top 35%', scrub: .6, onUpdate: s => f(s.progress) }); }); });
    $$('.window').forEach(w => {
      gsap.fromTo(w, { clipPath: 'inset(38% 34% 38% 34% round 26px)' }, { clipPath: 'inset(0% 0% 0% 0% round 26px)', ease: 'none', scrollTrigger: { trigger: w, start: 'top 92%', end: 'top 38%', scrub: .5 } });
    });
    gsap.from('.certs li', { x: rtl ? 60 : -60, opacity: 0, duration: .7, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.certs', start: 'top 82%' } });
    gsap.from('.years li', { opacity: 0, y: 24, duration: .6, stagger: .12, ease: 'power2.out', scrollTrigger: { trigger: '.years', start: 'top 88%' } });
  } else $$('h2.stretch').forEach(h => stretch(h)(.5));

  /* ---------- drapes: units are inches, origin at the top of the patient's head ---------- */
  const R = (x, y, w, h, r = 0) => r
    ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`
    : `M${x} ${y}h${w}v${h}h${-w}z`;
  const TT = (W, y0, y1, w, y2) => `M${-W} ${y0}H${W}V${y1}H${w}V${y2}H${-w}V${y1}H${-W}z`;
  // o outline, b bounds, re reinforcement, w window, c window centre, soft pouches and flaps
  const DR = {
    cardio: { o: TT(46, -6, 26, 31, 104), b: [-46, -6, 92, 110], re: [R(-11, 8, 22, 64)], w: [R(-6.5, 12, 13, 54, 4)], c: [0, 24], soft: [R(-17, 12, 6, 56, 1), R(11, 12, 6, 56, 1)] },
    neuro: { o: TT(48, -26, 14, 36, 92), b: [-48, -26, 96, 118], re: [R(-13, -9, 26, 24)], w: [R(-4.5, -1.5, 9, 8, 3)], c: [0, 2], soft: ['M-11 -7L0 -24L11 -7z'] },
    eent: { o: R(-40, -22, 80, 84), b: [-40, -22, 80, 84], re: [R(-12, -5, 24, 17)], w: [R(-.2, 2.4, 4.6, 4, 2)], c: [2, 4], soft: [R(-10, 0, 7, 9, 1), R(4.5, 13, 8, 7, 1)] },
    obgyn: { o: TT(50, -14, 22, 36, 106), b: [-50, -14, 100, 120], re: [R(-12, 12, 24, 42)], w: ['M-4.5 25H4.5L6 34.5H-6z'], c: [0, 30], soft: [R(-10, 47, 7, 5, 1), R(3, 47, 7, 5, 1)] },
    uro: { o: TT(42, -8, 28, 18, 104), b: [-42, -8, 84, 112], re: [R(-8, 14, 16, 72)], w: [R(-2, 33, 4, 6.5, 1.8)], c: [0, 36], soft: [R(-5, 66, 10, 10, .5)] },
    ortho: { o: R(-45, -18, 90, 124), b: [-45, -18, 90, 124], re: [], w: [R(1.6, 46.5, 6, 7.5, 3)], c: [4.6, 50], over: 1, soft: ['M-14 42H23L4.6 66z'] },
    angio: { o: TT(40, -8, 60, 27, 104), b: [-40, -8, 80, 112], re: [R(-12, 26, 10, 18), R(2, 26, 10, 18)], w: [R(-8.5, 31, 4, 5.5, 1), R(4.5, 31, 4, 5.5, 1)], c: [0, 34], soft: [] },
    general: { o: TT(49, -10, 32, 20.5, 89), b: [-49, -10, 98, 99], re: [R(-9, 12, 18, 40)], w: [R(-5, 18, 10, 13, 2)], c: [0, 25], soft: ['M-17 38L-9 34V42L-15 46z', R(3, 44, 5, 5, .5)] },
  };
  const svg = $('#table');
  svg.innerHTML = `<defs>
    <linearGradient id="dF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9def5"/><stop offset=".5" stop-color="#8ec5ea"/><stop offset="1" stop-color="#68a9d6"/></linearGradient>
    <pattern id="dH" width="1.5" height="1.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.5" height="1.5" fill="#6bacd8"/><path d="M0 0V1.5" stroke="${ink}" stroke-width=".36"/></pattern>
    <linearGradient id="dS" x1="0" x2="1"><stop offset="0" stop-color="#c99b78"/><stop offset=".5" stop-color="#e6c0a0"/><stop offset="1" stop-color="#c08f6c"/></linearGradient>
    <clipPath id="dC"><rect/></clipPath></defs>
    <rect x="-13" y="-5" width="26" height="80" rx="3" fill="#123f58"/><rect x="-10" y="-2" width="20" height="74" rx="2" fill="#1b4f6c"/>
    <g id="body" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <g stroke="#d8ae8c"><path d="M-7.600 13.500C-10.500 17-11.400 24-11.600 34" stroke-width="3.900"/><path d="M7.600 13.500C10.500 17 11.400 24 11.600 34" stroke-width="3.900"/><path d="M-4.300 35C-4.800 46-4.400 56-4 66" stroke-width="5.600"/><path d="M4.300 35C4.800 46 4.400 56 4 66" stroke-width="5.600"/></g>
      <path fill="url(#dS)" d="M-2 8H2V10.400C5 10.800 8.600 11.400 10 13.800C10 18.800 7.400 22.800 7.400 26.800C7.400 30.800 8.400 33.800 8 37.800H-8C-8.400 33.800-7.400 30.800-7.400 26.800C-7.400 22.800-10 18.800-10 13.800C-8.600 11.400-5 10.800-2 10.400Z"/>
      <ellipse cx="0" cy="4.600" rx="3.300" ry="4.500" fill="#e0b896"/><path d="M-3.500 3.600A3.500 4.200 0 0 1 3.500 3.600Z" fill="#9ccbea"/>
    </g><g id="sheet"></g><g id="dims" fill="#fff" font-size="3.300" text-anchor="middle"></g>`;
  const sheet = $('#sheet'), dims = $('#dims'), clip = $('#dC rect'), tabs = $$('.tabs button');
  // cloth opens fold by fold, with a short rest at each crease
  const stair = k => { const n = 3, s = Math.min(n - 1, Math.floor(k * n)), f = k * n - s; return (s + f * f * (3 - 2 * f)) / n; };
  const st = { x: 0, y: 0 }; let cur = -1, flaps = [];
  const inch = s => s.split('x').map(n => n + '″').join(' × '), cm = s => s.split('x').map(n => Math.round(n * 2.54)).join(' × ');
  const paint = () => {
    const d = DR[D.drapes[cur].id], [bx, by, bw, bh] = d.b, kx = stair(st.x), ky = stair(st.y), m = (a, b, t) => a + (b - a) * t;
    const x0 = m(d.c[0] - 8, bx, kx), x1 = m(d.c[0] + 8, bx + bw, kx), y0 = m(d.c[1] - 6, by, ky), y1 = m(d.c[1] + 6, by + bh, ky);
    for (const [k, v] of [['x', x0], ['y', y0], ['width', x1 - x0], ['height', y1 - y0]]) clip.setAttribute(k, v);
    const a = Math.sin(Math.PI * Math.min(1, kx)) * 5 + (kx < .01 ? 3 : 0), b = Math.sin(Math.PI * Math.min(1, ky)) * 5 + (ky < .01 ? 3 : 0);
    [[x0, y0, a, y1 - y0], [x0, y0, x1 - x0, b], [x1 - a, y0, a, y1 - y0], [x0, y1 - b, x1 - x0, b]].forEach((r, i) => {
      flaps[i].setAttribute('d', R(r[0], r[1], Math.max(0, r[2]), Math.max(0, r[3])));
    });
  };
  const build = i => {
    cur = i; const d = DR[D.drapes[i].id], [bx, by, bw, bh] = d.b; sheet.textContent = '';
    const g = el('g', { 'clip-path': 'url(#dC)' }, sheet);
    el('path', { d: d.o }, el('clipPath', { id: 'dO' }, g));
    el('path', { d: d.o + d.w.join(''), 'fill-rule': 'evenodd', fill: 'url(#dF)' }, g);
    const c = el('g', { stroke: '#fff', 'stroke-opacity': .5, 'stroke-width': .35, 'clip-path': 'url(#dO)' }, g);
    for (let k = 1; k < 6; k++) el('path', { d: `M${bx + bw * k / 6} ${by}v${bh}M${bx} ${by + bh * k / 6}h${bw}` }, c);
    el('use', { href: '#body', opacity: .17 }, g);
    el('path', { d: d.re.join('') + d.w.join(''), 'fill-rule': 'evenodd', fill: 'url(#dH)', stroke: ink, 'stroke-width': .3 }, g);
    d.soft.forEach(s => el('path', { d: s, fill: '#d6ecf9', 'fill-opacity': .9, stroke: ink, 'stroke-width': .3 }, g));
    if (d.over) el('path', { d: d.w.join(''), fill: 'url(#dS)' }, g);
    el('path', { d: d.w.join(''), fill: 'none', stroke: '#fff', 'stroke-width': 1 }, g);
    el('path', { d: d.o, fill: 'none', stroke: '#e9f5fc', 'stroke-width': .5 }, g);
    flaps = [0, 1, 2, 3].map(k => el('path', { fill: k % 2 ? '#a5d2ee' : '#d3eaf8', 'fill-opacity': .92, 'clip-path': 'url(#dO)' }, g));
    dims.textContent = ''; const s = D.drapes[i].size;
    if (s) {
      const p = s.split('x').map(Number), W = p[0], LN = p[p.length - 1], u = rtl ? 'سم' : 'cm';
      el('path', { d: `M${bx} ${by - 4}v-3M${bx + bw} ${by - 4}v-3M${bx} ${by - 5.5}h${bw}M${bx + bw + 4} ${by}h3M${bx + bw + 4} ${by + bh}h3M${bx + bw + 5.5} ${by}v${bh}`, stroke: '#fff', 'stroke-width': .35, fill: 'none' }, dims);
      el('text', { x: 0, y: by - 8 }, dims).textContent = `${W}″ / ${Math.round(W * 2.54)} ${u}`;
      el('text', { transform: `translate(${bx + bw + 7.5} ${by + bh / 2}) rotate(90)` }, dims).textContent = `${LN}″ / ${Math.round(LN * 2.54)} ${u}`;
    }
    paint();
  };
  const info = i => {
    const d = D.drapes[i]; $('#d-name').textContent = d.name; $('#d-code').textContent = d.code || T.none; $('#d-size-row').hidden = !d.size;
    if (d.size) $('#d-size').innerHTML = `<span dir="ltr">${inch(d.size)}</span> <small><span dir="ltr">${cm(d.size)}</span> ${T.cm}</small>`;
    const a = $('#d-link'); a.href = `catalogue/?c=${d.cat}`; a.textContent = d.n ? T.all.replace('{n}', d.n).replace('{c}', d.label) : T.gen;
    tabs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
    $('#stage').setAttribute('aria-labelledby', tabs[i].id);
  };
  let tl = null;
  const show = i => {
    info(i);
    if (calm) { st.x = st.y = 1; build(i); return; }
    if (tl) tl.kill(); tl = gsap.timeline();
    if (cur >= 0 && st.x > 0) tl.to(dims, { opacity: 0, duration: .15 }, 0).to(st, { y: 0, duration: .35, ease: 'power2.in', onUpdate: paint }, 0).to(st, { x: 0, duration: .3, ease: 'power2.in', onUpdate: paint }, .25);
    tl.call(() => { build(i); }).set(dims, { opacity: 0 })
      .fromTo(st, { x: 0 }, { x: 1, duration: .95, ease: 'none', onUpdate: paint, immediateRender: false }, '+=.05')
      .fromTo(st, { y: 0 }, { y: 1, duration: 1.05, ease: 'none', onUpdate: paint, immediateRender: false }, '-=.1')
      .to(dims, { opacity: 1, duration: .4 });
  };
  tabs.forEach((b, i) => {
    b.onclick = () => show(i);
    b.onkeydown = e => {
      const k = { ArrowDown: 1, ArrowRight: rtl ? -1 : 1, ArrowUp: -1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      if (k) { e.preventDefault(); const n = (i + k + tabs.length) % tabs.length; tabs[n].focus(); show(n); }
    };
  });
  info(0); st.x = st.y = calm ? 1 : 0; build(0); dims.style.opacity = calm ? 1 : 0;
  if (!calm) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); show(0); } }, { threshold: .3 }).observe($('#stage'));
  const stage = $('#stage');
  stage.addEventListener('pointermove', e => { // the theatre light follows the pointer
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--lx', (e.clientX - r.left) / r.width * 100 + '%'); stage.style.setProperty('--ly', (e.clientY - r.top) / r.height * 100 + '%');
  });

  /* ---------- gowns ---------- */
  const fluid = $('#fluid'), gown = $('#gown'), ticks = $$('.ticks button'); let level = 1;
  const setLevel = i => {
    level = i; const l = D.levels[i];
    gown.dataset.level = i; fluid.value = i; fluid.setAttribute('aria-valuetext', l.name); fluid.style.setProperty('--p', i / 4 * 100 + '%');
    $('#g-name').textContent = l.full; $('#g-text').textContent = l.text; ticks.forEach((b, k) => b.classList.toggle('on', k === i));
    $('#g-codes').innerHTML = l.variants.map(v => `<li><b>${v[0]}</b> <span dir="ltr">${v[1]}</span></li>`).join('');
  };
  fluid.oninput = () => setLevel(+fluid.value); ticks.forEach((b, i) => { b.onclick = () => setLevel(i); }); setLevel(1);
  const rain = $('#rain');
  if (!calm) {
    const c = rain.getContext('2d'), drops = [], sec = $('#gowns'), gp = new Path2D($('#gown-path').getAttribute('d')), rate = [.6, 4, 14, 34, 60];
    let w = 0, h = 0, d = 1, pt = 0, acc = 0, box = { x: 0, y: 0, s: 1 };
    const size = () => {
      w = sec.clientWidth; h = sec.clientHeight; d = Math.min(devicePixelRatio || 1, 1.5); rain.width = w * d; rain.height = h * d;
      const a = gown.getBoundingClientRect(), b = sec.getBoundingClientRect(), s = Math.min(a.width / 520, a.height / 620);
      box = { x: a.left - b.left + (a.width - 520 * s) / 2, y: a.top - b.top + (a.height - 620 * s) / 2, s };
    };
    addEventListener('resize', size); size(); document.fonts.ready.then(size);
    loop(sec, t => {
      const dt = Math.min(.05, Math.max(0, (t - pt) / 1000)); pt = t; if (Math.abs(sec.clientHeight - h) > 2) size();
      acc += rate[level] * dt * clamp(w / 1300, .6, 1.1);
      while (acc > 1) { acc--; const on = Math.random() < .62; drops.push({ x: on ? box.x + Math.random() * 520 * box.s : Math.random() * w, y: -20, v: 520 + Math.random() * 260, r: 1.6 + Math.random() * 2.6, hit: 0, q: .04 + Math.random() * .4 }); }
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
      for (let i = drops.length; i--;) {
        const o = drops[i], gx = (o.x - box.x) / box.s, gy = (o.y - box.y) / box.s;
        c.setTransform(1, 0, 0, 1, 0, 0); const over = gx > 0 && gx < 520 && gy > 0 && gy < 600 && c.isPointInPath(gp, gx, gy); c.setTransform(d, 0, 0, d, 0, 0);
        if (over && !o.hit) { o.q -= dt; if (o.q < 0 || gy > 470) { o.hit = 1; o.r *= 1.5; o.v = 26 + Math.random() * 60; } }
        if (o.hit === 1 && !over) { o.hit = 2; o.v = 300; }
        o.v = o.hit === 1 ? Math.min(150, o.v + 30 * dt) : o.v + 700 * dt;
        o.y += o.v * dt; if (o.y > h + 20) { drops.splice(i, 1); continue; }
        if (o.hit === 1) { // beads and rolls off
          c.fillStyle = 'rgba(11,47,68,.28)'; c.beginPath(); c.ellipse(o.x + 1.5, o.y + 2, o.r, o.r * 1.15, 0, 0, 7); c.fill();
          c.fillStyle = 'rgba(235,247,254,.95)'; c.beginPath(); c.ellipse(o.x, o.y, o.r, o.r * 1.15, 0, 0, 7); c.fill();
          c.fillStyle = 'rgba(80,150,195,.55)'; c.beginPath(); c.arc(o.x + o.r * .25, o.y + o.r * .3, o.r * .55, 0, 7); c.fill();
        } else {
          const L = clamp(o.v * .022, 6, 26); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = o.r * .8; c.lineCap = 'round';
          c.beginPath(); c.moveTo(o.x, o.y - L); c.lineTo(o.x, o.y); c.stroke();
        }
      }
    });
  }

  /* ---------- wraps ---------- */
  const sheets = $('#sheets'); let g = 'KC100', one = 0, pick = '36x36';
  const choose = (s, code) => {
    pick = s; $('#w-code').textContent = code; $('#w-size').innerHTML = `<span dir="ltr">${inch(s)}</span> <small><span dir="ltr">${cm(s)}</span> ${T.cm}</small>`;
    $$('button', sheets).forEach(b => b.setAttribute('aria-pressed', b.dataset.z === s));
  };
  const area = s => s.split('x').reduce((p, n) => p * n, 1);
  const drawWraps = anim => {
    const v = [...D.wraps.find(w => w.g === g && w.o === one).v].sort((a, b) => area(b[1]) - area(a[1])); sheets.textContent = ''; sheets.dataset.g = g;
    v.forEach(([code, s]) => {
      const [a, b] = s.split('x').map(Number), e = document.createElement('button');
      e.type = 'button'; e.dataset.z = s; e.style.height = a / 60 * 100 + '%'; e.style.width = b / 90 * 100 + '%'; e.setAttribute('aria-label', `${code}, ${a} × ${b} ${T.in}`);
      e.innerHTML = `<span dir="ltr">${a === b ? a : a + '×' + b}″</span>`;
      e.onclick = e.onfocus = () => choose(s, code); e.onpointerenter = ev => ev.pointerType === 'mouse' && choose(s, code); sheets.append(e);
    });
    const m = v.find(x => x[1] === pick) || v.find(x => x[1] === '36x36'); choose(m[1], m[0]);
    if (anim && !calm) gsap.from($$('button', sheets), { scale: 0, duration: .55, stagger: .035, ease: 'power3.out', transformOrigin: rtl ? '100% 100%' : '0% 100%', clearProps: 'transform' });
  };
  const seg = (id, f) => $$(`#${id} button`).forEach(b => { b.onclick = () => { $$(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', x === b)); f(b); drawWraps(1); }; });
  seg('w-grade', b => { g = b.dataset.g; }); seg('w-one', b => { one = +b.dataset.o; }); drawWraps();
  if (!calm) ScrollTrigger.create({ trigger: sheets, start: 'top 80%', once: true, onEnter: () => drawWraps(1) });

  /* ---------- belts: spacing is the real time between two items ---------- */
  const SZ = { masks: [13, 9], iso: [34, 26], acc: [22, 22], gown: [38, 30], pack: [52, 38] }, t0 = performance.now();
  $$('.belt').forEach(b => {
    const cv = $('canvas', b), c = cv.getContext('2d'), n = $('[data-now]', b), r = b.dataset.rate / 86400, [iw, ih] = SZ[b.dataset.k], sp = 64; let w = 0, h = 0;
    const draw = t => {
      const d = Math.min(devicePixelRatio || 1, 2);
      if (cv.clientWidth !== w || cv.clientHeight !== h) { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; }
      const s = Math.max(0, (t - t0) / 1000), gap = sp / r, run = calm ? 0 : s * sp;
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
      c.fillStyle = 'rgba(80,0,10,.34)'; c.fillRect(0, h - 9, w, 9); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1;
      for (let x = run % 16 - 16; x < w; x += 16) { const X = rtl ? w - x : x; c.beginPath(); c.moveTo(X, h - 9); c.lineTo(X + (rtl ? 5 : -5), h); c.stroke(); }
      for (let x = run % gap - gap; x < w + iw; x += gap) {
        const X = rtl ? w - x - iw : x, y = h - 10 - ih;
        c.fillStyle = '#fff'; c.beginPath(); c.roundRect ? c.roundRect(X, y, iw, ih, 2.5) : c.rect(X, y, iw, ih); c.fill();
        c.fillStyle = '#a9d5f0'; c.fillRect(X, y + ih * .62, iw, ih * .38); c.fillStyle = 'rgba(11,47,68,.28)'; c.fillRect(X + iw * .5, y, 1, ih); if (ih > 20) c.fillRect(X, y + ih * .31, iw, 1);
      }
      n.textContent = Math.floor(s * r).toLocaleString('en');
    };
    if (calm) { draw(t0); setInterval(() => { n.textContent = Math.floor((performance.now() - t0) / 1000 * r).toLocaleString('en'); }, 1000); } else loop(b, draw);
  });

  /* ---------- map ---------- */
  const mc = $('#map'), mx = mc.getContext('2d'), M = D.map, rb = $$('.regions button'), font = getComputedStyle(document.body).fontFamily; let reg = 1, rt = 0, route = calm ? 1 : 0, auto = true;
  const map = t => {
    const w = mc.clientWidth, h = w / M.ar, d = Math.min(devicePixelRatio || 1, 2);
    if (mc.width !== Math.round(w * d)) { mc.width = Math.round(w * d); mc.height = Math.round(h * d); }
    mx.setTransform(d, 0, 0, d, 0, 0); mx.clearRect(0, 0, w, h);
    const N = M.rows.length, sx = w / (M.rows[0].length - .5), sy = h / N, rx = M.riyadh[0] * w, ry = M.riyadh[1] * h, age = (t - rt) / 1000;
    for (let j = 0; j < N; j++) {
      const row = M.rows[j], o = (N - 1 - j) % 2 ? .5 : 0;
      for (let i = 0; i < row.length; i++) {
        const q = row[i]; if (q === '.') continue;
        const x = (i + o) * sx, y = (j + .5) * sy, on = +q === reg; let r = sx * .3; mx.fillStyle = on ? '#fff' : q === '0' ? '#174a66' : '#4f8fb8';
        if (on) { const k = clamp(age * 2.2 - Math.hypot(x - rx, y - ry) / w * 3, 0, 1); r = sx * (.3 + .32 * Math.sin(Math.PI * k) + .1 * k); if (k <= 0) mx.fillStyle = '#4f8fb8'; }
        mx.beginPath(); mx.arc(x, y, r, 0, 7); mx.fill();
      }
    }
    if (!calm) route = Math.min(1, route + .012); mx.lineCap = 'round'; // routes are stitched out of Riyadh
    for (const k in M.to) {
      const ex = M.to[k][0] * w, ey = M.to[k][1] * h, len = Math.hypot(ex - rx, ey - ry), qx = (rx + ex) / 2, qy = (ry + ey) / 2 - len * .32, on = +k === reg;
      mx.strokeStyle = on ? '#ff5a66' : 'rgba(255,255,255,.5)'; mx.lineWidth = on ? 3 : 1.6; mx.setLineDash([7, 6]); mx.lineDashOffset = calm ? 0 : -t / 45;
      mx.beginPath(); mx.moveTo(rx, ry);
      for (let u = .04; u <= route + .001; u += .04) mx.lineTo((1 - u) ** 2 * rx + 2 * u * (1 - u) * qx + u * u * ex, (1 - u) ** 2 * ry + 2 * u * (1 - u) * qy + u * u * ey);
      mx.stroke(); mx.setLineDash([]);
      if (route > .98) { mx.fillStyle = on ? '#ff5a66' : '#fff'; mx.beginPath(); mx.arc(ex, ey, on ? 6 : 4, 0, 7); mx.fill(); }
    }
    mx.fillStyle = '#e8273a'; mx.beginPath(); mx.arc(rx, ry, 8, 0, 7); mx.fill(); mx.strokeStyle = '#fff'; mx.lineWidth = 2.5; mx.stroke();
    mx.font = `600 ${Math.max(14, w * .024)}px ${font}`; mx.textAlign = 'center'; mx.lineWidth = 5; mx.strokeStyle = '#08283b';
    const lb = rtl ? 'الرياض' : 'Riyadh'; mx.strokeText(lb, rx, ry + 32); mx.fillStyle = '#fff'; mx.fillText(lb, rx, ry + 32);
    if (auto && !calm && age > 2.6) setReg(reg % 5 + 1);
  };
  const setReg = (i, user) => { reg = i; rt = performance.now(); if (user) auto = false; rb.forEach(b => b.setAttribute('aria-pressed', +b.dataset.r === i)); if (calm) map(1e9); };
  rb.forEach(b => { b.onclick = () => setReg(+b.dataset.r, 1); b.onpointerenter = e => e.pointerType === 'mouse' && setReg(+b.dataset.r, 1); });
  setReg(1); if (calm) addEventListener('resize', () => map(1e9)); else loop(mc, map);

  /* ---------- the mark: its three columns, one per parent company ---------- */
  const big = $('.big-mark'), tw = $$('.mk-red path', big), ps = $$('.parents li');
  ps.forEach(p => {
    const on = () => { big.firstElementChild.classList.add('pick'); tw.forEach((x, i) => x.classList.toggle('on', i === +p.dataset.t)); ps.forEach(x => x.classList.toggle('on', x === p)); };
    const off = () => { big.firstElementChild.classList.remove('pick'); ps.forEach(x => x.classList.remove('on')); };
    p.onpointerenter = p.onfocus = on; p.onpointerleave = p.onblur = off;
  });
  if (!calm) gsap.timeline({ scrollTrigger: { trigger: big, start: 'top 78%', end: 'top 18%', scrub: .6 } })
    .fromTo(tw, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, stagger: .18, duration: 1, ease: 'power2.out' })
    .fromTo($('.mk-crescent', big), { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: .8 }, .7)
    .fromTo($('.mk-ar', big), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: .6 }, 1.1)
    .fromTo($$('.mk-en path', big), { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: .08, duration: .4 }, 1.1);

  /* ---------- pack builder ---------- */
  const form = $('#form'), pack = $('#pack'), msg = $('#f-msg'), qty = { gown: 2, drape: 1, wrap: 1 }, store = 'enayah-request', markup = $('.top .mark').innerHTML.replace(/mA/g, 'mP');
  let items = []; try { items = JSON.parse(localStorage.getItem(store)) || []; } catch {}
  const COL = { gown: '#8ec5ea', drape: '#6fb0dc', side: '#a8d4ef', pouch: '#e3f2fb', legs: '#b9def5', wrap: '#cfe3f7', head: '#c9e6f7', mask: '#ffffff', cover: '#f3f6f8' };
  const HT = { gown: 26, drape: 30, side: 20, pouch: 14, legs: 18, wrap: 16, head: 12, mask: 10, cover: 28 };
  pack.innerHTML = `<path d="M60 466L230 548L400 466L230 384Z" fill="${ink}" opacity=".2"/><g id="stack"></g>`;
  const shade = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const stack = add => {
    const s = $('#stack'); s.textContent = ''; let y = 0, last = null;
    const list = $$('.part').flatMap(p => Array(Math.min(4, qty[p.dataset.p] || 0)).fill(p.dataset.p)), total = list.reduce((a, k) => a + HT[k] + 3, 0), k = Math.min(1, 270 / Math.max(total, 1));
    const slab = (hh, w, col) => {
      const q = el('g', {}, s), cx = 230, by = 452 - y, dx = 150 * w, dy = 72 * w;
      el('path', { d: `M${cx - dx} ${by - hh}v${hh}L${cx} ${by + dy}v${-hh}Z`, fill: shade(col, .82) }, q); el('path', { d: `M${cx + dx} ${by - hh}v${hh}L${cx} ${by + dy}v${-hh}Z`, fill: shade(col, .66) }, q);
      el('path', { d: `M${cx - dx} ${by - hh}L${cx} ${by + dy - hh}L${cx + dx} ${by - hh}L${cx} ${by - dy - hh}Z`, fill: col }, q);
      el('path', { d: `M${cx - dx} ${by - hh / 2}L${cx} ${by + dy - hh / 2}L${cx + dx} ${by - hh / 2}`, stroke: ink, 'stroke-opacity': .28, 'stroke-width': 1.5, fill: 'none' }, q);
      y += hh + 3; return q;
    };
    slab(14, 1.06, '#ffffff'); list.forEach(p => { last = slab(HT[p] * k, .78 + .2 * (HT[p] / 30), COL[p]); });
    const m = el('g', { transform: `translate(230 ${455 - y}) matrix(.88 .42 -.88 .42 0 0) scale(.118) translate(-404 -500)` }, s); m.innerHTML = markup;
    if (add && last && !calm) { gsap.from(last, { y: -170, opacity: 0, duration: .5, ease: 'bounce.out' }); gsap.from(m, { opacity: 0, duration: .3, delay: .35 }); }
  };
  const parts = $$('.part'), sync = p => { const n = qty[p.dataset.p] || 0; $('output', p).textContent = n; p.classList.toggle('has', n > 0); };
  parts.forEach(p => { sync(p); $$('button', p).forEach(b => { b.onclick = () => { const k = p.dataset.p, was = qty[k] || 0; qty[k] = clamp(was + +b.dataset.s, 0, 99); sync(p); stack(qty[k] > was); }; }); });
  stack();
  const picked = () => {
    const b = $('#picked'), u = $('ul', b); b.hidden = !items.length; u.textContent = '';
    items.forEach(([k, n]) => {
      const li = document.createElement('li'), x = document.createElement('button'); li.textContent = n; x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', `${T.remove} ${n}`);
      x.onclick = () => { items = items.filter(i => i[0] !== k); try { localStorage.setItem(store, JSON.stringify(items)); } catch {} picked(); }; li.append(x); u.append(li);
    });
  };
  picked();
  const text = () => {
    const v = n => form.elements[n].value.trim(), l = [`${T.proc}: ${v('proc')}`, ''], has = parts.filter(p => qty[p.dataset.p]);
    if (has.length) { l.push(`${T.parts}:`); has.forEach(p => l.push(`- ${qty[p.dataset.p]} × ${$('span', p).textContent}`)); l.push(''); }
    if (items.length) { l.push(`${T.codes}:`); items.forEach(i => l.push(`- ${i[1]}`)); l.push(''); }
    for (const n of ['qty', 'name', 'org', 'note']) if (v(n)) l.push(`${T[n]}: ${v(n)}`);
    return l.join('\n').trim();
  };
  const ready = () => { const ok = Object.values(qty).some(Boolean) || items.length; if (!ok) msg.textContent = T.empty; return ok; };
  form.onsubmit = e => { e.preventDefault(); if (!ready()) return; location.href = `mailto:info@enayah.com?subject=${encodeURIComponent(`${T.subject}: ${form.elements.proc.value}`)}&body=${encodeURIComponent(text().replace(/\n/g, '\r\n'))}`; msg.textContent = T.opened; };
  $('#copy').onclick = async () => {
    if (!ready()) return; const s = text();
    try { await navigator.clipboard.writeText(s); } catch { const a = document.createElement('textarea'); a.value = s; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    msg.textContent = T.copied;
  };

  $('[data-year]').textContent = new Date().getFullYear();
  requestAnimationFrame(tick); if (!calm) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
