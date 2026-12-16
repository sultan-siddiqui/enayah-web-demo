// Builds the static site: node tools/build.mjs
// Output goes to the repository root, ready for GitHub Pages. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { products, categories, wraps, gowns } from './catalogue.mjs';

const SITE = 'https://www.enayah.com'; // canonical domain used for SEO tags and the sitemap
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, 'tools', f), 'utf8');
const logo = JSON.parse(read('logo.json'));
const map = JSON.parse(read('map.json'));
const V = Date.now().toString(36);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');

/* ---------- logo ---------- */
const mark = (id, cls = '') => `<svg class="mark ${cls}" viewBox="98 84 612 834" role="img" aria-label="ENAYAH عناية">
<g class="mk-ink"><path class="mk-crescent" d="${logo.crescent}"/><g class="mk-ar"><path d="${logo.arabic[0]}"/><path d="${logo.arabic[1]}"/>
<mask id="${id}"><rect width="900" height="950" fill="#fff"/>${logo.dots.map(d => `<circle cx="${d[0]}" cy="${d[1]}" r="21" fill="#000"/>`).join('')}</mask>
<path mask="url(#${id})" fill-rule="evenodd" d="${logo.arabic[2]}"/>${logo.dots.map(d => `<circle cx="${d[0]}" cy="${d[1]}" r="13.5"/>`).join('')}</g>
<g class="mk-en">${logo.letters.map(l => `<path d="${l}"/>`).join('')}</g></g>
<g class="mk-red">${logo.towers.map(t => `<path d="${t}"/>`).join('')}</g></svg>`;

/* ---------- shared shell ---------- */
function shell({ lang, page, title, desc, body, scripts, data }) {
  const ar = lang === 'ar', L = (en, a) => (ar ? a : en);
  const depth = (ar ? 1 : 0) + (page ? 1 : 0), r = '../'.repeat(depth) || './';
  const home = page ? '../' : './', cat = page ? './' : 'catalogue/';
  const other = ar ? `${r}${page ? page + '/' : ''}` : `${r}ar/${page ? page + '/' : ''}`;
  const enUrl = `${SITE}/${page ? page + '/' : ''}`, arUrl = `${SITE}/ar/${page ? page + '/' : ''}`;
  const nav = [['drapes', 'Drapes', 'الأغطية'], ['gowns', 'Gowns', 'الأرواب'], ['wraps', 'Wraps', 'أغلفة التعقيم'], ['factory', 'Factory', 'المصنع'], ['quality', 'Quality', 'الجودة'], ['company', 'Company', 'الشركة']];
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'Arabian Medical Products Manufacturing Company (ENAYAH)',
    alternateName: ['ENAYAH', 'الشركة العربية لتصنيع المنتجات الطبية', 'عناية'], url: SITE + '/', logo: SITE + '/assets/img/logo.svg', foundingDate: '1991-11',
    email: 'info@enayah.com', telephone: '+966114985895', faxNumber: '+966114985903',
    address: { '@type': 'PostalAddress', streetAddress: 'Second Industrial City', postOfficeBoxNumber: '355033', postalCode: '11383', addressLocality: 'Riyadh', addressCountry: 'SA' },
    sameAs: ['https://www.linkedin.com/company/enayah', 'https://x.com/enayahrhd'],
  };
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${ar ? arUrl : enUrl}">
<link rel="alternate" hreflang="en" href="${enUrl}">
<link rel="alternate" hreflang="ar" href="${arUrl}">
<link rel="alternate" hreflang="x-default" href="${enUrl}">
<meta name="theme-color" content="#9ccbea">
<meta property="og:type" content="website"><meta property="og:site_name" content="ENAYAH">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${ar ? arUrl : enUrl}"><meta property="og:image" content="${SITE}/assets/img/og.jpg">
<meta property="og:locale" content="${ar ? 'ar_SA' : 'en_US'}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${r}assets/img/icon-180.png">
<link rel="manifest" href="${r}site.webmanifest">
<link rel="preload" href="${r}assets/fonts/${ar ? 'alexandria-ar' : 'mona-sans'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/site.css?v=${V}">
<script>document.documentElement.classList.add('js');if(/\\/index\\.html$/.test(location.pathname))history.replaceState(null,'',location.pathname.slice(0,-10)+location.search+location.hash)</script>
<script type="application/ld+json">${json(org)}</script>
</head>
<body data-root="${r}" data-page="${page || 'home'}">
<a class="skip" href="#main">${L('Skip to content', 'انتقل إلى المحتوى')}</a>
<header class="top" id="top">
  <a class="brand" href="${home}" aria-label="${L('Enayah home', 'الصفحة الرئيسية لعناية')}">${mark('mA')}<span class="brand-name">${L('Arabian Medical Products Manufacturing Company', 'الشركة العربية لتصنيع المنتجات الطبية')}</span></a>
  <nav class="nav" id="nav" aria-label="${L('Main', 'القائمة الرئيسية')}">
    ${nav.map(n => `<a href="${page ? home : ''}#${n[0]}">${L(n[1], n[2])}</a>`).join('')}
    <a href="${cat}"${page ? ' aria-current="page"' : ''}>${L('Catalogue', 'دليل المنتجات')}</a>
    <a class="nav-cta" href="${page ? home : ''}#request">${L('Request a quote', 'اطلب عرض سعر')}</a>
  </nav>
  <a class="lang" href="${other}" lang="${ar ? 'en' : 'ar'}" hreflang="${ar ? 'en' : 'ar'}" data-lang>${ar ? 'English' : 'العربية'}</a>
  <a class="btn red cta" href="${page ? home : ''}#request">${L('Request a quote', 'اطلب عرض سعر')}</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${L('Menu', 'القائمة')}"><i></i><i></i></button>
</header>
<main id="main">${body}</main>
<footer class="foot">
  <div class="wrap foot-grid">
    <div class="foot-mark">${mark('mF', 'light')}</div>
    <div class="foot-info">
      <p class="foot-name">${L('Arabian Medical Products Manufacturing Company', 'الشركة العربية لتصنيع المنتجات الطبية')}</p>
      <address>${L('Second Industrial City, P.O. Box 355033<br>Riyadh 11383, Saudi Arabia', 'المدينة الصناعية الثانية، ص.ب 355033<br>الرياض 11383، المملكة العربية السعودية')}</address>
      <p><a href="tel:+966114985895" dir="ltr">+966 11 498 5895</a><br><a href="tel:+966114985907" dir="ltr">+966 11 498 5907</a><br><a href="mailto:info@enayah.com">info@enayah.com</a></p>
    </div>
    <div class="foot-links">
      ${nav.map(n => `<a href="${page ? home : ''}#${n[0]}">${L(n[1], n[2])}</a>`).join('')}<a href="${cat}">${L('Catalogue', 'دليل المنتجات')}</a>
      <a href="https://www.linkedin.com/company/enayah" rel="noopener" target="_blank">LinkedIn</a><a href="https://x.com/enayahrhd" rel="noopener" target="_blank">X</a>
    </div>
  </div>
  <div class="wrap foot-end"><span>© <span data-year>2026</span> ENAYAH</span>
    <details><summary>${L('Photo credits', 'حقوق الصور')}</summary><ul dir="ltr">
      <li>Surgeon in theatre and surgeon with loupes: Balikian Facial Plastic Surgery, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, via Wikimedia Commons (cropped)</li>
      <li>Theatre light: Tyler Frew MD, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via Wikimedia Commons (cropped)</li>
      <li>Riyadh skyline: Ahmed, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via Wikimedia Commons (cropped)</li></ul></details>
  </div>
</footer>
${data ? `<script type="application/json" id="data">${json(data)}</script>` : ''}
${scripts.map(s => `<script src="${r}assets/js/${s}?v=${V}" defer></script>`).join('\n')}
</body></html>
`;
}

/* ---------- landing ---------- */
function landing(lang) {
  const ar = lang === 'ar', L = (en, a) => (ar ? a : en), r = ar ? '../' : './';
  const img = (n, a, b, w, h, alt, sizes = '(max-width:900px) 92vw, 46vw') => `<img src="${r}assets/img/${n}-${b}.webp" srcset="${r}assets/img/${n}-${a}.webp ${a}w, ${r}assets/img/${n}-${b}.webp ${b}w" sizes="${sizes}" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt}">`;
  const count = c => products.filter(p => p.cat === c).length;
  const K = '<span class="k"></span>'; // kashida slot, stretched by the script on Arabic headings

  const drapes = [
    { id: 'cardio', code: '89452' }, { id: 'neuro', code: '89062' }, { id: 'eent', code: '89354' }, { id: 'obgyn', code: '79520' },
    { id: 'uro', code: '79540' }, { id: 'ortho', code: '89265' }, { id: 'angio', code: '' }, { id: 'general', code: '79117' },
  ].map(d => {
    const p = d.id === 'angio' ? products.find(x => x.img === 'generalangiopack') : products.find(x => x.code === d.code);
    const c = d.id === 'general' ? ['General surgery', 'الجراحة العامة'] : categories[d.id];
    return { id: d.id, label: L(...c), name: p[lang], code: p.code, size: p.size, n: d.id === 'general' ? 0 : count(d.id), cat: d.id === 'general' ? 'obgyn' : d.id };
  });

  const levels = [
    [L('Basic', 'أساسي'), L('A lighter gown for outpatient, ophthalmic and other procedures with little or no blood.', 'روب خفيف للعيادات الخارجية وجراحات العيون والإجراءات التي يقل فيها الدم أو ينعدم.')],
    [L('Standard', 'قياسي'), L('Suits most surgical procedures. Our widest choice of sizes, up to XX-Large and extra long.', 'يناسب معظم العمليات الجراحية، وبأوسع نطاق من المقاسات حتى XX-Large والطول الإضافي.')],
    [L('Reinforced', 'معزز'), L('Fluid-resistant, with fabric reinforcements in the sleeves and chest.', 'مقاوم للسوائل، مع طبقات قماش معززة في الأكمام والصدر.')],
    [L('Impervious', 'غير منفذ'), L('For fluid-intensive cases. Plastic film is bonded to the sleeves, chest and abdomen.', 'للحالات كثيفة السوائل. طبقة بلاستيكية ملتصقة بمناطق الأكمام والصدر والبطن.')],
    [L('Specialty', 'تخصصي'), L('Fluid-proof reinforcements for maximum protection, and extra length that still covers when seated.', 'تعزيزات مانعة للسوائل لأقصى حماية، وطول إضافي يغطي الساقين عند الجلوس.')],
  ].map((l, i) => ({ name: l[0], text: l[1], full: gowns[i][lang], variants: gowns[i].variants }));

  const belts = [
    ['masks', 300000, L('Face masks', 'كمامات')], ['iso', 100000, L('Isolation gowns', 'أرواب عزل')],
    ['acc', 80000, L('Accessories, such as head covers', 'مستلزمات مثل أغطية الرأس')], ['gown', 70000, L('Surgical gowns', 'أرواب جراحية')], ['pack', 50000, L('Surgical packs', 'حزم جراحية')],
  ];
  const regions = [[1, L('Saudi Arabia', 'السعودية')], [2, L('GCC', 'الخليج العربي')], [3, L('Middle East', 'الشرق الأوسط')], [4, L('North Africa', 'شمال أفريقيا')], [5, L('Europe', 'أوروبا')]];
  const sizes = [...new Set(wraps.flatMap(w => w.variants.map(v => v[1])))].length;

  const procedures = L(
    ['Ophthalmic', 'Neurosurgery', 'ENT', 'Cardiovascular', 'Orthopaedic', 'Obstetric', 'Gynaecology', 'Urology', 'Vascular', 'Plastic surgery', 'Anaesthesia', 'Transplant', 'Other'],
    ['العيون', 'الأعصاب', 'الأنف والأذن والحنجرة', 'القلب والأوعية', 'العظام', 'الولادة', 'أمراض النساء', 'المسالك البولية', 'الأوعية الدموية', 'الجراحة التجميلية', 'التخدير', 'زراعة الأعضاء', 'أخرى']);
  const parts = [['gown', 'Surgical gown', 'روب جراحي'], ['drape', 'Main drape', 'غطاء جراحي رئيسي'], ['side', 'Side drape', 'غطاء جانبي'], ['pouch', 'Fluid pouch', 'جيب تجميع السوائل'],
    ['legs', 'Leggings', 'أغطية الساقين'], ['wrap', 'Sterilization wrap', 'غلاف تعقيم'], ['head', 'Head cover', 'غطاء رأس'], ['mask', 'Face mask', 'كمامة'], ['cover', 'Industrial coverall', 'بدلة واقية صناعية']];

  const body = `
<section class="hero" id="hero">
  <div class="hero-pin">
    <canvas id="cloth" aria-hidden="true"></canvas>
    <img class="hero-still" src="${r}assets/img/surgeon-900.webp" width="900" height="938" alt="${L('A surgeon in a blue surgical gown working under a theatre light', 'جرّاح يرتدي روبًا جراحيًا أزرق ويعمل تحت إضاءة غرفة العمليات')}">
    <div class="hero-copy">
      <h1 class="stretch">${L('Enayah means care.', `<span class="ln">اسمنا عن${K}اية،</span> <span class="ln">وصنعتنا حماية.</span>`)}</h1>
      <p>${L('We make the gowns, drapes, packs and sterilization wraps that stand between a patient and infection. Made in Riyadh since 1992.', 'نصنع في الرياض منذ 1992 الأرواب والأغطية والحزم الجراحية وأغلفة التعقيم التي تقف بين المريض والعدوى.')}</p>
      <div class="row"><a class="btn red" href="#request">${L('Request a quote', 'اطلب عرض سعر')}</a><a class="btn line" href="catalogue/">${L('See the catalogue', 'تصفّح المنتجات')}</a></div>
    </div>
    <p class="statement"><span>${L('Between every patient and every infection,', 'بين كل مريض وكل عدوى')}</span> <span>${L('there is one layer.', 'طبقة واحدة.')}</span> <span>${L('We make it.', 'نحن نصنعها.')}</span></p>
  </div>
</section>

<section class="drapes" id="drapes">
  <div class="wrap drapes-grid">
    <div class="drapes-text">
      <h2 class="stretch">${L('Every operation needs a different window.', `لكل عم${K}لية نافذتها.`)}</h2>
      <p class="lead">${L('A drape covers everything except the place where the surgeon works. Choose a specialty and watch ours open.', 'الغطاء الجراحي يحجب كل شيء إلا موضع عمل الجرّاح. اختر التخصص وشاهد كيف يُفرد الغطاء.')}</p>
      <div class="tabs" role="tablist" aria-label="${L('Specialty', 'التخصص')}">${drapes.map((d, i) => `<button role="tab" type="button" id="tab-${d.id}" aria-controls="stage" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-d="${i}">${d.label}</button>`).join('')}</div>
    </div>
    <div class="stage" id="stage" role="tabpanel" aria-labelledby="tab-cardio">
      <svg id="table" viewBox="-66 -32 132 148" aria-hidden="true"></svg>
      <div class="ticket" aria-live="polite">
        <p class="ticket-name" id="d-name">${esc(drapes[0].name)}</p>
        <dl><div><dt>${L('Code', 'الرمز')}</dt><dd id="d-code">${drapes[0].code}</dd></div><div id="d-size-row" hidden><dt>${L('Size', 'المقاس')}</dt><dd id="d-size"></dd></div></dl>
        <a id="d-link" href="catalogue/?c=cardio">${L('See all', 'عرض الكل')}</a>
      </div>
    </div>
  </div>
</section>

<section class="gowns" id="gowns">
  <canvas id="rain" aria-hidden="true"></canvas>
  <div class="wrap gowns-grid">
    <div class="gowns-head">
      <h2 class="stretch">${L('More fluid, more gown.', `كلما زادت السوائل، زادت الحم${K}اية.`)}</h2>
      <p class="lead">${L('Five levels of protection. Slide to match the case.', 'خمسة مستويات من الحماية. حرّك المؤشر بحسب الحالة.')}</p>
    </div>
    <div class="gown-fig"><svg id="gown" viewBox="0 0 520 620" data-level="1" role="img" aria-label="${L('Surgical gown with its protected zones', 'روب جراحي تظهر عليه مناطق الحماية')}">
      <defs>
        <linearGradient id="gF" x1="0" x2="1"><stop offset="0" stop-color="#6fb0dc"/><stop offset=".35" stop-color="#9fd0ef"/><stop offset=".7" stop-color="#86c0e6"/><stop offset="1" stop-color="#5c9fcf"/></linearGradient>
        <linearGradient id="gP" x1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d5878"/><stop offset=".45" stop-color="#0d3a54"/><stop offset="1" stop-color="#072636"/></linearGradient>
        <pattern id="gH" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#5a9fd0"/><path d="M0 0V9" stroke="#0d3a54" stroke-width="2.4"/></pattern>
        <clipPath id="gC"><path d="M222 50C236 68 284 68 298 50L350 72C392 92 412 130 430 190L478 372L428 390L372 240L394 584Q260 606 126 584L148 240L92 390L42 372L90 190C108 130 128 92 170 72Z"/></clipPath>
      </defs>
      <path d="M42 372L92 390L98 414Q70 418 44 398ZM478 372L428 390L422 414Q450 418 476 398Z" fill="#fff"/>
      <path id="gown-path" fill="url(#gF)" d="M222 50C236 68 284 68 298 50L350 72C392 92 412 130 430 190L478 372L428 390L372 240L394 584Q260 606 126 584L148 240L92 390L42 372L90 190C108 130 128 92 170 72Z"/>
      <g clip-path="url(#gC)">
        <path class="z z-spec" fill="url(#gP)" d="M60 236L160 196L212 120H308L360 196L460 236L500 420V620H20V420Z"/>
        <path class="z z-rein" fill="url(#gH)" d="M66 226L150 262L98 400L30 380ZM454 226L370 262L422 400L490 380ZM196 150H324V392H196Z"/>
        <path class="z z-film" fill="url(#gP)" d="M66 214L152 250L98 400L30 380ZM454 214L368 250L422 400L490 380ZM186 140H334V420H186Z"/>
        <path d="M222 50Q176 150 150 244M298 50Q344 150 370 244" fill="none" stroke="#0b2f44" stroke-opacity=".35" stroke-width="2"/>
        <path d="M178 590Q190 470 172 340M232 598Q226 500 236 440M318 598Q330 480 314 430M352 590Q340 480 354 350M74 330Q96 280 104 220M444 330Q424 280 418 220" fill="none" stroke="#0b2f44" stroke-opacity=".16" stroke-width="10" stroke-linecap="round"/>
        <path d="M126 338Q260 352 394 338" fill="none" stroke="#0b2f44" stroke-opacity=".5" stroke-width="5"/>
      </g>
      <path d="M336 344c18-22 34-18 30-4s-24 10-30 4c-2 30-12 46-20 58M336 344c8 24 20 42 34 50" fill="none" stroke="#0b2f44" stroke-width="5" stroke-linecap="round"/>
      <path d="M222 50C236 68 284 68 298 50C284 58 236 58 222 50Z" fill="#0b2f44"/>
    </svg></div>
    <div class="gown-panel">
      <p class="gown-name" id="g-name">${esc(levels[1].full)}</p>
      <p id="g-text">${levels[1].text}</p>
      <input id="fluid" type="range" min="0" max="4" step="1" value="1" aria-label="${L('Expected fluid', 'كمية السوائل المتوقعة')}" aria-valuetext="${levels[1].name}">
      <div class="ticks" aria-hidden="true">${levels.map((l, i) => `<button type="button" tabindex="-1" data-l="${i}">${l.name}</button>`).join('')}</div>
      <ul class="codes" id="g-codes" aria-label="${L('Codes and sizes', 'الرموز والمقاسات')}">${levels[1].variants.map(v => `<li><b>${v[0]}</b> <span dir="ltr">${v[1]}</span></li>`).join('')}</ul>
      <p class="small">${L('Set-in sleeve, reinforced-sleeve and tie-back versions are in the', 'الأكمام المركّبة والأكمام المعززة والربط الخلفي متوفرة في')} <a href="catalogue/?c=gowns">${L('catalogue', 'دليل المنتجات')}</a>.</p>
    </div>
  </div>
</section>

<section class="wraps" id="wraps">
  <div class="wrap wraps-grid">
    <div class="wraps-text">
      <h2 class="stretch">${L('A wrap for every tray.', `غلاف لكل صي${K}نية.`)}</h2>
      <p class="lead">${L(`KIMGUARD sterilization wrap in three grades, standard or <span class="nw">One-Step</span>, and ${sizes} sizes. Pick one to see it at scale.`, `أغلفة التعقيم KIMGUARD بثلاث درجات، القياسية أو <bdi dir="ltr" class="nw">One-Step</bdi>، وبـ ${sizes} مقاسًا. اختر مقاسًا لتراه بنسبته الحقيقية.`)}</p>
      <div class="seg" role="group" aria-label="${L('Grade', 'الدرجة')}" id="w-grade">${['KC100', 'KC200', 'KC500'].map((g, i) => `<button type="button" aria-pressed="${!i}" data-g="${g}">${g}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="${L('Type', 'النوع')}" id="w-one"><button type="button" aria-pressed="true" data-o="0">${L('Standard', 'قياسي')}</button><button type="button" aria-pressed="false" data-o="1">One-Step</button></div>
      <p class="w-out" aria-live="polite"><b id="w-code">10736</b><span id="w-size"></span></p>
    </div>
    <div class="sheets" id="sheets" role="group" aria-label="${L('Wrap sizes', 'مقاسات الأغلفة')}"></div>
  </div>
</section>

<section class="factory" id="factory">
  <div class="wrap">
    <div class="factory-head">
      <h2 class="stretch">${L('What one day in Riyadh can make.', `ما يصن${K}عه يوم واحد في الرياض.`)}</h2>
      <p class="lead">${L('Each belt moves at its real pace: daily capacity, spread over 24 hours. The counters started when you opened this page.', 'كل خط يتحرك بإيقاعه الحقيقي: الطاقة اليومية موزعة على 24 ساعة. بدأت العدادات منذ فتحت هذه الصفحة.')}</p>
    </div>
    <div class="belts">${belts.map(b => `<div class="belt" data-k="${b[0]}" data-rate="${b[1]}"><p class="belt-name">${b[2]}</p><p class="belt-day"><b>${b[1].toLocaleString('en')}</b> ${L('a day', 'يوميًا')}</p><canvas aria-hidden="true"></canvas><p class="belt-now"><b data-now>0</b> ${L('since you arrived', 'منذ وصولك')}</p></div>`).join('')}</div>
    <p class="small">${L('Capacity figures given by Enayah to', 'أرقام الطاقة الإنتاجية كما صرّحت بها عناية لصحيفة')} <a href="https://www.arabnews.com/node/1712386/saudi-arabia" rel="noopener" target="_blank">Arab News</a>${L(', July 2020.', '، يوليو 2020.')}</p>
  </div>
</section>

<section class="quality" id="quality">
  <div class="wrap quality-grid">
    <figure class="window tall">${img('loupes', 1200, 700, 1200, 1438, L('Close view of a surgeon wearing a mask and a headlight', 'لقطة قريبة لجرّاح يرتدي كمامة ومصباح رأس'))}</figure>
    <div>
      <h2 class="stretch">${L('Made to be looked at this closely.', `صُنعت لتتحمل هذا التد${K}قيق.`)}</h2>
      <ul class="certs">
        <li><b>ISO 13485</b><span>${L('Certified quality management for medical devices', 'شهادة نظام إدارة الجودة للأجهزة الطبية')}</span></li>
        <li><b>CE</b><span>${L('Products carry the CE mark under European directive 93/42/EEC, Annex V', 'تحمل المنتجات علامة CE وفق التوجيه الأوروبي <bdi dir="ltr">93/42/EEC</bdi>، الملحق الخامس')}</span></li>
        <li><b>FDA</b><span>${L('Registered with the US Food and Drug Administration', 'مسجلة لدى إدارة الغذاء والدواء الأمريكية')}</span></li>
      </ul>
    </div>
  </div>
  <div class="wrap sterile">
    <figure class="window wide">${img('theatre-light', 1600, 900, 1600, 1067, L('A gloved hand adjusting an operating theatre light', 'يد بقفاز تضبط إضاءة غرفة العمليات'))}</figure>
    <div><h3>${L('Sterilized under our own roof', 'تعقيم داخل منشأتنا')}</h3>
    <p>${L('The plant has its own sterilization facility. Our newest ethylene oxide lines treat the gas before it is released, turning it into less harmful compounds: lower emissions, and safer work for the people who run them.', 'يضم المصنع منشأة تعقيم خاصة به. تعالج أحدث خطوطنا العاملة بأكسيد الإيثيلين الغاز قبل إطلاقه وتحوّله إلى مركبات أقل ضررًا، لانبعاثات أقل وتشغيل أكثر أمانًا للعاملين عليها.')}</p></div>
  </div>
</section>

<section class="reach" id="reach">
  <div class="wrap reach-grid">
    <div class="reach-text">
      <h2 class="stretch">${L('From Riyadh, in a few days.', `من الرياض، خلال أي${K}ام.`)}</h2>
      <p class="lead">${L('Being made here means arriving sooner. We supply hospitals across the Kingdom and the Gulf within days, and ship on to the Middle East, North Africa and Europe.', 'التصنيع هنا يعني وصولًا أسرع. نزوّد المستشفيات في المملكة والخليج خلال أيام، ونشحن إلى الشرق الأوسط وشمال أفريقيا وأوروبا.')}</p>
      <ul class="regions">${regions.map(x => `<li><button type="button" data-r="${x[0]}" aria-pressed="${x[0] === 1}">${x[1]}</button></li>`).join('')}</ul>
      <figure class="window wide">${img('riyadh', 1600, 900, 1600, 750, L('Riyadh skyline with the towers of the King Abdullah Financial District', 'أفق مدينة الرياض وأبراج مركز الملك عبدالله المالي'))}</figure>
    </div>
    <div class="map"><canvas id="map" role="img" aria-label="${L('Map of the markets Enayah supplies from Riyadh', 'خريطة الأسواق التي تخدمها عناية من الرياض')}"></canvas></div>
  </div>
</section>

<section class="company" id="company">
  <div class="wrap company-grid">
    <div class="big-mark">${mark('mB')}</div>
    <div>
      <h2 class="stretch">${L('Three names stand behind ours.', `ثلاثة أسم${K}اء تقف خلف اسمنا.`)}</h2>
      <p class="lead">${L('Enayah was established in Riyadh in November 1991 as a joint venture.', 'تأسست عناية في الرياض في نوفمبر 1991 مشروعًا مشتركًا.')}</p>
      <ul class="parents">
        <li data-t="0" tabindex="0"><b>${L('SPIMACO', 'الدوائية (سبيماكو)')}</b><span>${L('Saudi Pharmaceutical Industries & Medical Appliances Corporation', 'الشركة السعودية للصناعات الدوائية والمستلزمات الطبية')}</span></li>
        <li data-t="1" tabindex="0"><b>${L('Olayan', 'العليان')}</b><span>${L('Olayan Saudi Holding Company', 'شركة العليان السعودية القابضة')}</span></li>
        <li data-t="2" tabindex="0"><b>Halyard Health</b><span>${L('We are its licensed manufacturer in the region, and work mainly with its surgical fabric', 'نحن المصنّع المرخّص لمنتجاتها في المنطقة، ونعتمد أساسًا على أقمشتها الجراحية')}</span></li>
      </ul>
    </div>
  </div>
  <ol class="wrap years">
    <li><b>1991</b><span>${L('Established in Riyadh', 'التأسيس في الرياض')}</span></li>
    <li><b>1992</b><span>${L('Commercial production begins in June', 'بدء الإنتاج التجاري في يونيو')}</span></li>
    <li><b>2020</b><span>${L('10 million masks planned for a single month', 'خطة لإنتاج 10 ملايين كمامة في شهر واحد')}</span></li>
    <li><b>2026</b><span>${L('New sterilization lines with gas treatment', 'خطوط تعقيم جديدة بتقنية معالجة الغاز')}</span></li>
  </ol>
</section>

<section class="request" id="request">
  <div class="wrap request-grid">
    <form id="form" novalidate>
      <h2 class="stretch">${L('Build your pack.', `كوّن حز${K}متك.`)}</h2>
      <p class="lead">${L('We make to order. Choose the procedure, add what the case needs, and send it to our team.', 'نصنّع حسب الطلب. اختر الإجراء، وأضف ما تحتاجه الحالة، وأرسله إلى فريقنا.')}</p>
      <label for="f-proc">${L('Procedure', 'الإجراء')}</label>
      <select id="f-proc" name="proc">${procedures.map(p => `<option>${p}</option>`).join('')}</select>
      <fieldset><legend>${L('In the pack', 'محتويات الحزمة')}</legend><div class="parts">${parts.map(p => `<div class="part" data-p="${p[0]}"><span>${L(p[1], p[2])}</span><div class="step"><button type="button" data-s="-1" aria-label="${L('Remove', 'إنقاص')} ${L(p[1], p[2])}">−</button><output>0</output><button type="button" data-s="1" aria-label="${L('Add', 'إضافة')} ${L(p[1], p[2])}">+</button></div></div>`).join('')}</div></fieldset>
      <div id="picked" hidden><p>${L('From the catalogue', 'من دليل المنتجات')}</p><ul></ul></div>
      <div class="two"><div><label for="f-name">${L('Your name', 'الاسم')}</label><input id="f-name" name="name" autocomplete="name"></div>
      <div><label for="f-org">${L('Hospital or company', 'المستشفى أو الشركة')}</label><input id="f-org" name="org" autocomplete="organization"></div></div>
      <div class="two"><div><label for="f-qty">${L('Packs per month', 'عدد الحزم شهريًا')}</label><input id="f-qty" name="qty" inputmode="numeric"></div>
      <div><label for="f-note">${L('Anything else', 'ملاحظات أخرى')}</label><input id="f-note" name="note"></div></div>
      <div class="row"><button class="btn red" type="submit">${L('Open in email', 'افتح في البريد')}</button><button class="btn line" type="button" id="copy">${L('Copy the request', 'انسخ الطلب')}</button></div>
      <p class="small" id="f-msg" role="status">${L('This opens a ready-written email to info@enayah.com. Nothing is sent until you press send.', 'يفتح هذا رسالة جاهزة إلى info@enayah.com، ولا يُرسل شيء حتى تضغط إرسال.')}</p>
    </form>
    <div class="packview"><svg id="pack" viewBox="0 0 460 560" aria-hidden="true"></svg></div>
  </div>
</section>`;

  return shell({
    lang, page: '', body, scripts: ['gsap.min.js', 'ScrollTrigger.min.js', 'cloth.js', 'home.js'],
    title: L('Enayah | Surgical gowns, drapes and packs made in Riyadh', 'عناية | أرواب وأغطية وحزم جراحية صُنعت في الرياض'),
    desc: L('Enayah manufactures surgical gowns, drapes, procedure packs and sterilization wraps in Riyadh, Saudi Arabia, for hospitals across the Kingdom, the GCC, the Middle East, North Africa and Europe.', 'تصنّع عناية الأرواب والأغطية والحزم الجراحية وأغلفة التعقيم في الرياض، وتزوّد بها المستشفيات في المملكة والخليج والشرق الأوسط وشمال أفريقيا وأوروبا.'),
    data: {
      drapes, levels, map: { ...map }, wraps: wraps.map(w => ({ g: w.grade, o: +w.one, v: w.variants })),
      t: { in: L('in', 'بوصة'), cm: L('cm', 'سم'), req: L('Size on request', 'المقاس عند الطلب'), all: L('See all {n} for {c}', 'عرض كل المنتجات ({n}): {c}'), gen: L('See the laparoscopy range', 'عرض منتجات تنظير البطن'), none: L('No code listed', 'حسب الطلب'),
        subject: L('Pack request', 'طلب حزمة'), proc: L('Procedure', 'الإجراء'), parts: L('Contents', 'المحتويات'), codes: L('Catalogue items', 'منتجات من الدليل'), name: L('Name', 'الاسم'), org: L('Hospital or company', 'المستشفى أو الشركة'), qty: L('Packs per month', 'عدد الحزم شهريًا'), note: L('Notes', 'ملاحظات'),
        copied: L('Copied. Paste it into an email or WhatsApp message.', 'تم النسخ. الصقه في رسالة بريد أو واتساب.'), empty: L('Add at least one item to the pack first.', 'أضف عنصرًا واحدًا على الأقل إلى الحزمة أولًا.'), opened: L('Your email app should now be open with the request filled in. If it isn\'t, use Copy the request.', 'من المفترض أن تطبيق البريد مفتوح الآن والطلب جاهز فيه. إن لم يُفتح، استخدم زر نسخ الطلب.'), remove: L('Remove', 'إزالة') },
    },
  });
}

/* ---------- catalogue ---------- */
function catalogue(lang) {
  const ar = lang === 'ar', L = (en, a) => (ar ? a : en), r = ar ? '../../' : '../';
  const typeName = { pack: L('Pack', 'حزمة'), drape: L('Drape', 'غطاء'), gown: L('Gown', 'روب'), wrap: L('Wrap', 'غلاف') };
  const dims = s => s.split('x').map(n => `${n}″`).join(' × '), cm = s => s.split('x').map(n => Math.round(n * 2.54)).join(' × ');
  // drawings live in one sheet per category, 6 across, in catalogue order
  const pic = p => {
    const l = products.filter(x => x.cat === p.cat), i = l.indexOf(p), rows = Math.ceil(l.length / 6);
    return `background-image:url(${r}assets/img/sheet-${p.cat}.webp);background-size:600% ${rows * 100}%;background-position:${(i % 6) * 20}% ${rows > 1 ? +(Math.floor(i / 6) / (rows - 1) * 100).toFixed(3) : 0}%`;
  };
  const card = p => {
    const title = p.one ? `${p[lang]}` : p[lang], key = p.code || p.variants?.[0][0] || p.en;
    return `<li class="card" data-c="${p.cat}" data-t="${p.type}" data-s="${esc([p.code, p.en, p.ar, ...(p.variants || []).map(v => v.join(' '))].filter(Boolean).join(' ').toLowerCase())}">
<div class="card-img"><i class="pic" style="${pic(p)}"></i></div>
<p class="card-code">${p.code || (p.variants ? `<span dir="ltr">${p.variants[0][0]}${p.variants.length > 1 ? '–' + p.variants.at(-1)[0] : ''}</span>` : typeName[p.type])}</p><h2>${esc(title)}</h2>
${p.size ? `<p class="card-size"><span dir="ltr">${dims(p.size)}</span><br><span dir="ltr">${cm(p.size)}</span> ${L('cm', 'سم')}</p>` : ''}
${p.variants ? `<details><summary>${L(`${p.variants.length} sizes`, `المقاسات (${p.variants.length})`)}</summary><ul>${p.variants.map(v => `<li><b>${v[0]}</b> <span dir="ltr">${p.type === 'wrap' ? dims(v[1]) : v[1]}</span></li>`).join('')}</ul></details>` : ''}
<button type="button" class="add" aria-pressed="false" data-add="${esc(JSON.stringify([key, p.code ? `${p.code} ${p[lang]}` : p[lang]]))}">${L('Add to request', 'أضف إلى الطلب')}</button></li>`;
  };
  const codes = products.reduce((n, p) => n + (p.variants ? p.variants.length : p.code ? 1 : 0), 0);
  const body = `<section class="cat"><div class="wrap">
<h1>${L('Catalogue', 'دليل المنتجات')}</h1>
<p class="lead">${L(`${products.length} products and ${codes} order codes. Search by name or code, then add what you need to your request.`, `${products.length} منتجًا و${codes} رمز طلب. ابحث بالاسم أو الرمز، ثم أضف ما تحتاجه إلى طلبك.`)}</p>
<div class="cat-tools"><label class="sr" for="q">${L('Search by name or code', 'ابحث بالاسم أو الرمز')}</label><input id="q" type="search" placeholder="${L('Search by name or code', 'ابحث بالاسم أو الرمز')}" autocomplete="off">
<div class="chips" role="group" aria-label="${L('Category', 'الفئة')}"><button type="button" data-f="" aria-pressed="true">${L('All', 'الكل')}</button>${Object.entries(categories).map(([k, v]) => `<button type="button" data-f="${k}" aria-pressed="false">${L(...v)}</button>`).join('')}</div></div>
<p class="cat-count" id="count" role="status" data-one="${L('Products found: {n}', 'عدد المنتجات: {n}')}" data-none="${L('Nothing matches. Try a shorter code, or call us on +966 11 498 5895.', 'لا توجد نتائج. جرّب جزءًا من الرمز، أو اتصل بنا على ⁦+966 11 498 5895⁩.')}">${L(`Products found: ${products.length}`, `عدد المنتجات: ${products.length}`)}</p>
<ul class="cards">${products.map(card).join('\n')}</ul></div>
<a class="basket btn red" id="basket" href="../#request" hidden><span data-label="${L('Go to request', 'انتقل إلى الطلب')}"></span></a></section>`;
  return shell({ lang, page: 'catalogue', body: body.replaceAll('aria-pressed="false" data-add', `aria-pressed="false" data-on="${L('Added', 'أُضيف')}" data-add`), scripts: ['catalogue.js'],
    title: L('Catalogue | Enayah surgical packs, drapes, gowns and wraps', 'دليل المنتجات | حزم وأغطية وأرواب وأغلفة عناية'),
    desc: L(`Search ${products.length} Enayah products by name or code: surgical packs, drapes, gowns and KIMGUARD sterilization wraps, with sizes.`, `ابحث في ${products.length} منتجًا من عناية بالاسم أو الرمز: حزم وأغطية وأرواب جراحية وأغلفة تعقيم KIMGUARD مع المقاسات.`) });
}

/* ---------- 404, self-contained because GitHub Pages serves it at any depth ---------- */
const notFound = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Enayah</title><meta name="robots" content="noindex">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#9ccbea;color:#0b2f44;font:18px/1.6 system-ui,"Segoe UI",Tahoma,sans-serif;text-align:center}svg{width:130px}main{padding:24px}h1{font-size:clamp(30px,6vw,52px);line-height:1.1;margin:24px 0 8px}p{margin:0 0 8px}a{display:inline-block;margin:14px 6px;padding:13px 24px;border-radius:99px;background:#d41c2b;color:#fff;text-decoration:none;font-weight:600}.mk-ink{fill:#0b2f44}.mk-red{fill:#d41c2b}</style></head>
<body><main>${mark('m4')}<h1>This page isn't here</h1><p>The site has been rebuilt, so old links may have moved.</p><p lang="ar" dir="rtl">الصفحة غير موجودة. أُعيد بناء الموقع وقد تكون الروابط القديمة تغيّرت.</p><a data-h="" href="/">Home</a><a data-h="ar/" href="/ar/" lang="ar">الرئيسية</a></main>
<script>var b=/\\.github\\.io$/.test(location.hostname)?'/'+location.pathname.split('/')[1]+'/':'/';
var old={'SurgicalGowns':'catalogue/?c=gowns','SterilizationWraps':'catalogue/?c=wraps','Cardiovascular':'catalogue/?c=cardio','CardiovascularAngioPacks':'catalogue/?c=angio','NeuroDrapes':'catalogue/?c=neuro','OBAndGYNE':'catalogue/?c=obgyn','OphthalmicAndENT':'catalogue/?c=eent','Ortho':'catalogue/?c=ortho','Urology':'catalogue/?c=uro','OperationRoom':'#request','about_us':'#company','joint_venture':'#company','why_enayah':'#company','quality':'#quality','contact_us':'#request'};
var k=location.pathname.split('/').pop().replace(/\\.html$/,'');if(old[k]!==undefined&&/\\.html$/.test(location.pathname))location.replace(b+old[k]);
document.querySelectorAll('[data-h]').forEach(function(a){a.href=b+a.dataset.h})</script></body></html>`;

const out = (f, s) => { const p = path.join(ROOT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); console.log(f, (s.length / 1024).toFixed(1) + ' KB'); };
out('index.html', landing('en')); out('ar/index.html', landing('ar'));
out('catalogue/index.html', catalogue('en')); out('ar/catalogue/index.html', catalogue('ar'));
out('404.html', notFound); out('.nojekyll', '');
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${['', 'catalogue/'].flatMap(p => ['', 'ar/'].map(l => `\n<url><loc>${SITE}/${l}${p}</loc><xhtml:link rel="alternate" hreflang="en" href="${SITE}/${p}"/><xhtml:link rel="alternate" hreflang="ar" href="${SITE}/ar/${p}"/></url>`)).join('')}\n</urlset>\n`);
out('site.webmanifest', JSON.stringify({ name: 'ENAYAH', short_name: 'ENAYAH', start_url: './', display: 'browser', background_color: '#9ccbea', theme_color: '#9ccbea', icons: [{ src: 'assets/img/favicon.svg', sizes: 'any', type: 'image/svg+xml' }] }));
const full = (ink, red) => mark('m').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace('class="mk-ink"', `fill="${ink}"`).replace('class="mk-red"', `fill="${red}"`);
out('assets/img/logo.svg', full('#103d56', '#e01f2d')); out('assets/img/logo-light.svg', full('#ffffff', '#f0303d'));
out('assets/img/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="120 230 568 568"><rect x="120" y="230" width="568" height="568" rx="110" fill="#fff"/><g transform="translate(404 514) scale(.84) translate(-404 -482)"><path fill="#103d56" d="${logo.crescent}"/><g fill="#e01f2d">${logo.towers.map(t => `<path d="${t}"/>`).join('')}</g></g></svg>`);
