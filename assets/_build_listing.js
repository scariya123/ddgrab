const fs = require('fs');
const R = '&#8377;';
const inr = n => n.toLocaleString('en-IN');

const U = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

const P = [
  { name:'Zenith Over-Ear High-Fidelity Headphones', brand:'Zenith', bkey:'zenith', cat:'Audio', ckey:'audio',
    price:32500, was:38900, rate:4.8, count:'156', colours:'black,sand', badge:'Editors’ choice',
    img:'resources/img/product-zenith-headphones.png', big:'resources/img/product-zenith-headphones.png',
    alt:'Zenith over-ear headphones in matte black',
    desc:'Machined aluminium cups, lambskin pads, adaptive noise cancellation.' },

  { name:'Aura Smart Home Hub, Glass Edition', brand:'Aura', bkey:'aura', cat:'Smart home', ckey:'smart-home',
    price:24990, was:0, rate:4.9, count:'42', colours:'black,silver', badge:'New',
    img:'resources/img/product-aura-smart-hub.png', big:'resources/img/product-aura-smart-hub.png',
    alt:'Aura smart home hub with a glass front panel',
    desc:'Lighting, climate and security on one calm glass panel.' },

  { name:'Sony Wireless Noise-Cancelling Headphones', brand:'Sony', bkey:'sony', cat:'Audio', ckey:'audio',
    price:26990, was:34990, rate:4.7, count:'2,410', colours:'black,silver',
    img:U('1546435770-a3e426bf472b',800), big:U('1546435770-a3e426bf472b',1200),
    alt:'Matte black wireless headphones on a white background',
    desc:'Thirty-hour battery, multipoint pairing, folding travel case.' },

  { name:'Bose Studio Over-Ear Headphones', brand:'Bose', bkey:'bose', cat:'Audio', ckey:'audio',
    price:29500, was:33900, rate:4.6, count:'880', colours:'sand,gold',
    img:U('1484704849700-f032a568e944',800), big:U('1484704849700-f032a568e944',1200),
    alt:'Warm-toned over-ear headphones resting on a wooden surface',
    desc:'Studio-tuned drivers with a warm, unhurried midrange.' },

  { name:'Philips Fidelio Reference Headphones', brand:'Philips', bkey:'philips', cat:'Audio', ckey:'audio',
    price:18990, was:24990, rate:4.4, count:'1,120', colours:'black,graphite',
    img:U('1585771724684-38269d6639fd',800), big:U('1585771724684-38269d6639fd',1200),
    alt:'Dark studio headphones photographed in low light',
    desc:'Open-back reference tuning for long listening sessions.' },

  { name:'Apple MacBook Air 13-inch', brand:'Apple', bkey:'apple', cat:'Laptops', ckey:'laptops',
    price:99900, was:114900, rate:4.9, count:'3,200', colours:'silver,graphite',
    img:U('1593642632823-8f785ba67e45',800), big:U('1593642632823-8f785ba67e45',1200),
    alt:'A thin laptop open on a desk showing a colourful display',
    desc:'Fanless, silent, and good for a full day away from a socket.' },

  { name:'HP Pavilion 15, 12th Gen Intel Core i5', brand:'HP', bkey:'hp', cat:'Laptops', ckey:'laptops',
    price:56990, was:70990, rate:4.3, count:'1,100', colours:'silver,navy',
    img:U('1496181133206-80ce9b88a853',800), big:U('1496181133206-80ce9b88a853',1200),
    alt:'An open laptop on a pale wooden desk',
    desc:'16GB memory, 512GB storage, full-size backlit keyboard.' },

  { name:'Apple iPhone, 256GB', brand:'Apple', bkey:'apple', cat:'Mobiles', ckey:'mobiles',
    price:79900, was:89900, rate:4.8, count:'5,600', colours:'black,white,gold',
    img:U('1511707171634-5f897ff02aa9',800), big:U('1511707171634-5f897ff02aa9',1200),
    alt:'A smartphone displaying its home screen',
    desc:'Ceramic shield front, all-day battery, two-day sensor.' },

  { name:'Samsung Galaxy S Series, 256GB', brand:'Samsung', bkey:'samsung', cat:'Mobiles', ckey:'mobiles',
    price:74999, was:89999, rate:4.6, count:'2,900', colours:'black,sand',
    img:U('1592899677977-9c10ca588bbd',800), big:U('1592899677977-9c10ca588bbd',1200),
    alt:'A smartphone and wireless earbuds arranged on a walnut surface',
    desc:'Adaptive 120Hz display and a night mode that earns its name.' },

  { name:'Apple Watch Series, 45mm', brand:'Apple', bkey:'apple', cat:'Wearables', ckey:'wearables',
    price:41900, was:45900, rate:4.7, count:'1,800', colours:'black,graphite',
    img:U('1546868871-7041f2a55e12',800), big:U('1546868871-7041f2a55e12',1200),
    alt:'A smartwatch with a black sport band',
    desc:'Always-on display, ECG, and crash detection built in.' },

  { name:'Samsung Galaxy Watch, 44mm', brand:'Samsung', bkey:'samsung', cat:'Wearables', ckey:'wearables',
    price:28999, was:32999, rate:4.5, count:'1,240', colours:'white,silver',
    img:U('1523275335684-37898b6baf30',800), big:U('1523275335684-37898b6baf30',1200),
    alt:'A minimal white smartwatch on a pale background',
    desc:'Sleep coaching, body composition, three-day battery.' },
];

const svg = (icon, size, extra) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${extra || ''}><use href="#${icon}"/></svg>`;

const card = p => {
  const disc = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const save = p.was ? p.was - p.price : 0;
  const emi  = Math.round(p.price / 24);
  const badge = p.badge
    ? `<span class="badge badge-ink absolute top-3 left-3 above">${p.badge}</span>`
    : `<span class="badge badge-glass absolute top-3 left-3 above">${disc}% off</span>`;

  return `      <article class="lux pcard p-4 flex flex-col group relative" data-reveal
               data-name="${p.name}" data-cat="${p.cat}" data-price="${R}${inr(p.price)}"
               data-was="${p.was ? R + inr(p.was) : ''}" data-img="${p.big}"
               data-rating="${p.rate}" data-count="${p.count}" data-desc="${p.desc}"
               data-brand="${p.bkey}" data-ckey="${p.ckey}" data-value="${p.price}"
               data-disc="${disc}" data-rate="${p.rate}" data-colours="${p.colours}"
               data-sold="${p.count.replace(/,/g, '')}">
        <div class="frame aspect-[4/5] mb-5">
          <img class="zoom" src="${p.img}" alt="${p.alt}" loading="lazy" decoding="async" width="800" height="1000">
          ${badge}
          <div class="absolute top-3 right-3 flex flex-col gap-2 above">
            <button class="act js-wish" aria-pressed="false" aria-label="Save ${p.name} to wishlist">${svg('i-heart', 17)}</button>
            <button class="act js-comp" aria-pressed="false" aria-label="Add ${p.name} to compare">${svg('i-compare', 17)}</button>
          </div>
          <button class="quick js-qv above">${svg('i-eye', 15)} Quick view</button>
        </div>

        <div class="pbody flex flex-col flex-1">
          <p class="text-[10px] tracking-[.2em] uppercase text-ink-soft">${p.brand}</p>
          <h3 class="text-[14.5px] font-medium leading-snug clamp2 mt-2 min-h-[42px]">
            <a href="product-detail.html" class="stretch">${p.name}</a>
          </h3>
          <p class="text-[12.5px] text-ink-soft leading-relaxed clamp2 mt-2">${p.desc}</p>

          <div class="flex items-center gap-1.5 text-[12px] mt-3.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#C8A96A" stroke="none"><use href="#i-star"/></svg>
            <span class="font-semibold">${p.rate}</span><span class="text-ink-soft">(${p.count})</span>
          </div>

          <div class="mt-4 flex items-baseline gap-2.5 flex-wrap">
            <span class="text-[19px] font-semibold tracking-[-.01em]">${R}${inr(p.price)}</span>
            ${p.was ? `<span class="text-[13px] text-ink-soft line-through">${R}${inr(p.was)}</span>` : ''}
          </div>
          ${save ? `<p class="text-[12.5px] text-ink-soft mt-1.5">You save ${R}${inr(save)}</p>` : `<p class="text-[12.5px] text-ink-soft mt-1.5">Launch price</p>`}

          <p class="mt-3.5 inline-flex w-fit items-center gap-1.5 text-[11px] font-medium text-ink-soft border border-line rounded-full px-2.5 py-1">
            ${svg('i-card', 12)} No-cost EMI from ${R}${inr(emi)}/mo
          </p>

          <button class="btn btn-ghost btn-sm w-full mt-5 above pcta">
            ${svg('i-bag', 15)} Add to cart
          </button>
        </div>
      </article>`;
};

fs.writeFileSync('assets/_cards.html', P.map(card).join('\n'));
console.log('generated', P.length, 'cards');
