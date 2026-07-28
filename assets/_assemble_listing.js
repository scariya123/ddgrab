/* Builds product-listing.html from index.html's shell so the header, footer,
   quick-view modal, icon sprite and asset links stay byte-identical across pages. */
const fs = require('fs');

let h = fs.readFileSync('index.html', 'utf8');
const main = fs.readFileSync('assets/_listing_main.html', 'utf8')
  .replace('<!--PRODUCTS-->', fs.readFileSync('assets/_cards.html', 'utf8'));

const a = h.indexOf('<main id="main">') + '<main id="main">'.length;
const b = h.indexOf('</main>');
h = h.slice(0, a) + '\n' + main + '\n' + h.slice(b);

h = h.replace('<title>DDGRAB | Curated Technology, Furniture &amp; Appliances</title>',
              '<title>Electronics | DDGrab</title>');
h = h.replace(/<meta name="description" content="[^"]*">/,
              '<meta name="description" content="Curated technology crafted for modern living. Shop headphones, laptops, phones and smart home from DDGrab.">');
h = h.replace('<a class="navlink hover:text-ink" href="product-listing.html">Electronics</a>',
              '<a class="navlink hover:text-ink text-ink" href="product-listing.html" aria-current="page">Electronics</a>');

const pageCss = [
  '<style>',
  '  #grid.list-view{grid-template-columns:1fr;gap:20px}',
  '  #grid.list-view .pcard{flex-direction:row;padding:16px}',
  '  #grid.list-view .pcard .frame{flex:0 0 210px;width:210px;aspect-ratio:1;margin-bottom:0}',
  '  #grid.list-view .pcard .pbody{padding-left:28px;justify-content:center}',
  '  #grid.list-view .pcard .pcta{max-width:230px}',
  '  #grid.list-view .pcard .clamp2{-webkit-line-clamp:3;line-clamp:3}',
  '  @media(max-width:700px){',
  '    #grid.list-view .pcard{flex-direction:column}',
  '    #grid.list-view .pcard .frame{width:100%;flex:none;aspect-ratio:4/5;margin-bottom:20px}',
  '    #grid.list-view .pcard .pbody{padding-left:0}',
  '    #grid.list-view .pcard .pcta{max-width:none}',
  '  }',
  '  @media(max-width:1023px){',
  '    #filters.filters-open{position:fixed;inset:0;z-index:80;display:block;overflow-y:auto;',
  '      background:var(--canvas);padding:20px}',
  '    #filters.filters-open .lux{box-shadow:none}',
  '  }',
  '</style>',
  ''
].join('\n');
h = h.replace('</head>', pageCss + '</head>');

h = h.replace('<script src="assets/ddgrab.js"></script>',
              '<script src="assets/ddgrab.js"></script>\n<script src="assets/listing.js"></script>');

fs.writeFileSync('product-listing.html', h);
console.log('product-listing.html', h.length, 'bytes |', (h.match(/class="lux pcard/g) || []).length, 'cards');
