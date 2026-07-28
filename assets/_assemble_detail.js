/* Builds product-detail.html from index.html's shell, so header, footer,
   quick-view modal, icon sprite and asset links stay identical across pages. */
const fs = require('fs');
const R = '&#8377;';
const inr = n => n.toLocaleString('en-IN');
const U = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const ic = (n, s, extra) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${extra || ''}><use href="#${n}"/></svg>`;

/* ---- similar products ---- */
const similar = [
  { n:'Sony Wireless Noise-Cancelling Headphones', b:'Sony', p:26990, w:34990, r:4.7, c:'2,410',
    i:U('1546435770-a3e426bf472b',700), a:'Matte black wireless headphones on a white background',
    d:'Thirty-hour battery, multipoint pairing, folding travel case.' },
  { n:'Bose Studio Over-Ear Headphones', b:'Bose', p:29500, w:33900, r:4.6, c:'880',
    i:U('1484704849700-f032a568e944',700), a:'Warm-toned over-ear headphones on a wooden surface',
    d:'Studio-tuned drivers with a warm, unhurried midrange.' },
  { n:'Philips Fidelio Reference Headphones', b:'Philips', p:18990, w:24990, r:4.4, c:'1,120',
    i:U('1585771724684-38269d6639fd',700), a:'Dark studio headphones photographed in low light',
    d:'Open-back reference tuning for long listening sessions.' },
  { n:'Aura Smart Home Hub, Glass Edition', b:'Aura', p:24990, w:29990, r:4.9, c:'42',
    i:'resources/img/product-aura-smart-hub.png', a:'Aura smart home hub with a glass front panel',
    d:'Lighting, climate and security on one calm glass panel.' }
];

const simCard = p => {
  const disc = Math.round((1 - p.p / p.w) * 100);
  return `    <article class="lux p-4 flex flex-col group relative" data-reveal
             data-name="${p.n}" data-cat="Audio" data-price="${R}${inr(p.p)}" data-was="${R}${inr(p.w)}"
             data-img="${p.i}" data-rating="${p.r}" data-count="${p.c}" data-desc="${p.d}">
      <div class="frame aspect-[4/5] mb-5">
        <img class="zoom" src="${p.i}" alt="${p.a}" loading="lazy" decoding="async" width="700" height="875">
        <span class="badge badge-glass absolute top-3 left-3 above">${disc}% off</span>
        <div class="absolute top-3 right-3 flex flex-col gap-2 above">
          <button class="act js-wish" aria-pressed="false" aria-label="Save ${p.n} to wishlist">${ic('i-heart',17)}</button>
          <button class="act js-comp" aria-pressed="false" aria-label="Add ${p.n} to compare">${ic('i-compare',17)}</button>
        </div>
        <button class="quick js-qv above">${ic('i-eye',15)} Quick view</button>
      </div>
      <p class="text-[10px] tracking-[.2em] uppercase text-ink-soft">${p.b}</p>
      <h3 class="text-[14.5px] font-medium leading-snug clamp2 mt-2 min-h-[42px]">
        <a href="product-detail.html" class="stretch">${p.n}</a>
      </h3>
      <div class="flex items-center gap-1.5 text-[12px] mt-3">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="#C8A96A" stroke="none"><use href="#i-star"/></svg>
        <span class="font-semibold">${p.r}</span><span class="text-ink-soft">(${p.c})</span>
      </div>
      <div class="mt-4 flex items-baseline gap-2.5">
        <span class="text-[19px] font-semibold tracking-[-.01em]">${R}${inr(p.p)}</span>
        <span class="text-[13px] text-ink-soft line-through">${R}${inr(p.w)}</span>
      </div>
      <button class="btn btn-ghost btn-sm w-full mt-5 above">${ic('i-bag',15)} Add to cart</button>
    </article>`;
};

/* ---- recently viewed (glass rail cards) ---- */
const recent = [
  { n:'Aura Smart Home Hub', p:24990, i:'resources/img/product-aura-smart-hub.png', a:'Aura smart home hub' },
  { n:'MacBook Air 13-inch', p:99900, i:U('1593642632823-8f785ba67e45',400), a:'A thin laptop open on a desk' },
  { n:'Apple iPhone, 256GB', p:79900, i:U('1511707171634-5f897ff02aa9',400), a:'A smartphone showing its home screen' },
  { n:'Apple Watch, 45mm', p:41900, i:U('1546868871-7041f2a55e12',400), a:'A smartwatch with a black band' },
  { n:'Galaxy Watch, 44mm', p:28999, i:U('1523275335684-37898b6baf30',400), a:'A minimal white smartwatch' },
  { n:'Stone Designer Lamp', p:12999, i:'resources/img/product-stone-designer-lamp.png', a:'A sculptural stone table lamp' }
];

const recCard = p => `    <a href="product-detail.html" class="glass rounded-card p-4 w-[228px] group block">
      <div class="frame aspect-square mb-4 !bg-white/60">
        <img class="zoom" src="${p.i}" alt="${p.a}" loading="lazy" decoding="async" width="400" height="400">
      </div>
      <h3 class="text-[13.5px] font-medium leading-snug clamp2 min-h-[38px]">${p.n}</h3>
      <p class="text-[15px] font-semibold mt-2">${R}${inr(p.p)}</p>
    </a>`;

/* ---- assemble ---- */
let h = fs.readFileSync('index.html', 'utf8');
const main = fs.readFileSync('assets/_detail_main.html', 'utf8')
  .replace('<!--SIMILAR-->', similar.map(simCard).join('\n'))
  .replace('<!--RECENT-->', recent.map(recCard).join('\n'));

const a = h.indexOf('<main id="main">') + '<main id="main">'.length;
const b = h.indexOf('</main>');
h = h.slice(0, a) + '\n' + main + '\n' + h.slice(b);

h = h.replace('<title>DDGRAB | Curated Technology, Furniture &amp; Appliances</title>',
              '<title>Zenith Over-Ear High-Fidelity Headphones | DDGrab</title>');
h = h.replace(/<meta name="description" content="[^"]*">/,
              '<meta name="description" content="Zenith Over-Ear High-Fidelity Headphones. Machined aluminium, lambskin pads and adaptive noise cancellation. Free delivery and 10-day returns.">');

/* lightbox lives beside the shared quick-view modal */
const lightbox = [
  '<div id="lb" hidden role="dialog" aria-modal="true" aria-label="Product gallery">',
  '  <button id="lb-close" class="absolute top-5 right-5 w-12 h-12 rounded-full grid place-items-center bg-white/12 text-white border border-white/25 hover:bg-white/20 transition-colors duration-300" aria-label="Close gallery">',
  '    ' + ic('i-close', 20),
  '  </button>',
  '  <button id="lb-prev" class="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full grid place-items-center bg-white/12 text-white border border-white/25 hover:bg-white/20 transition-colors duration-300" aria-label="Previous image">',
  '    ' + ic('i-left', 20),
  '  </button>',
  '  <button id="lb-next" class="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full grid place-items-center bg-white/12 text-white border border-white/25 hover:bg-white/20 transition-colors duration-300" aria-label="Next image">',
  '    ' + ic('i-right', 20),
  '  </button>',
  '  <img id="lb-img" alt="" class="max-w-[min(1100px,92vw)] max-h-[86vh] w-auto h-auto object-contain rounded-img">',
  '</div>'
].join('\n');
h = h.replace('<script src="assets/ddgrab.js"></script>',
              lightbox + '\n\n<script src="assets/ddgrab.js"></script>\n<script src="assets/detail.js"></script>');

/* page-scoped offsets: sticky tabs and scroll targets must clear the sticky header */
const pageCss = [
  '<style>',
  '  .ptabs{top:76px}',
  '  #overview,#features,#specs,#reviews,#faq,#similar{scroll-margin-top:150px}',
  '  @media(min-width:1024px){',
  '    .ptabs{top:133px}',
  '    #overview,#features,#specs,#reviews,#faq,#similar{scroll-margin-top:210px}',
  '  }',
  '</style>',
  ''
].join('\n');
h = h.replace('</head>', pageCss + '</head>');

fs.writeFileSync('product-detail.html', h);
console.log('product-detail.html', h.length, 'bytes |', similar.length, 'similar |', recent.length, 'recent');
