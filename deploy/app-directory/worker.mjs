import banner from './banner.webp';
import bannerSmall from './banner-small.webp';

const apps = [
  [
    "Berry",
    "Offline productivity",
    "Keep notes, tasks, and files together in a Windows workspace with a separate encrypted Vault.",
    "https://berry.ahamedsaraf18.workers.dev/",
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUiPgogIDx0aXRsZSBpZD0idGl0bGUiPkJlcnJ5IFdpbmRvd3MgYXBwbGljYXRpb24gaWNvbjwvdGl0bGU+CiAgPHJlY3QgeD0iMiIgeT0iMiIgd2lkdGg9IjEyNCIgaGVpZ2h0PSIxMjQiIHJ4PSIyOCIgZmlsbD0iIzY5NDdFQiIgLz4KICA8ZyBmaWxsPSIjRkZGRkZGIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxOS4yIDE5LjIpIHNjYWxlKC43KSI+CiAgICA8cGF0aCBkPSJNNjEgMzBDNTYgMTggNjYgNyA4MyA5Qzg2IDIzIDc1IDMyIDYxIDMwWiIgLz4KICAgIDxjaXJjbGUgY3g9IjQxIiBjeT0iNTUiIHI9IjIxIiAvPgogICAgPGNpcmNsZSBjeD0iODciIGN5PSI1NSIgcj0iMjEiIC8+CiAgICA8Y2lyY2xlIGN4PSI2NCIgY3k9Ijk1IiByPSIyMSIgLz4KICA8L2c+Cjwvc3ZnPg==",
    "berry"
  ],
  [
    "Aftermagic",
    "AI workspace",
    "Chat with AI models and work through ideas in one workspace.",
    "https://aftermagicai.com/",
    "data:image/webp;base64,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",
    "magic"
  ],
  [
    "Loopnet",
    "Learning tools",
    "Explain ideas on an interactive whiteboard with 3D models, plots, and diagrams.",
    "https://loopnet.ahamedsaraf18.workers.dev/",
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJMb29wbmV0IGxvZ28iPgogIDxyZWN0IHg9IjEiIHk9IjEiIHdpZHRoPSI2MiIgaGVpZ2h0PSI2MiIgcng9IjE3IiBmaWxsPSIjMTcxNzE3Ii8+CiAgPHBhdGggZD0iTTIyIDQ0Yy02IDAtMTAtNC0xMC0xMHYtOWMwLTYgNC0xMCAxMC0xMHMxMCA0IDEwIDEwdjE0YzAgNiA0IDEwIDEwIDEwczEwLTQgMTAtMTB2LTljMC02LTQtMTAtMTAtMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI1LjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K",
    "loop"
  ],
  [
    "Utsushi",
    "Motion design",
    "Create and edit motion graphics with a visual canvas, timeline, and keyframes.",
    "https://utsushi.ahamedsaraf18.workers.dev/",
    "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2214%22%20height%3D%2214%22%20rx%3D%223.5%22%20stroke%3D%22%23241f1a%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%227.5%22%20y%3D%227.5%22%20width%3D%2214%22%20height%3D%2214%22%20rx%3D%223.5%22%20fill%3D%22%23241f1a%22%2F%3E%3C%2Fsvg%3E",
    "utsushi"
  ],
  [
    "Bluenet",
    "Seafood marketplace",
    "Explore fresh seafood and connect with coastal sellers in Sri Lanka.",
    "https://bluenets.org/",
    "data:image/webp;base64,UklGRnwEAABXRUJQVlA4IHAEAAAwGgCdASpgAGAAPjEYikOiIaETnfy4IAMEoAlldOI555ndI/q/4WyXPpAxAf2v2Afjb+7+on/WftE7gHmA/jv9M/4X+F9+z0Af8D1AP9P1AHPVfuL8FX7O/uP7PH/qvDv7H0XHi717yeX33wM/AHaQ/n/40/mBxhPEf5J/iuMDSBTHP/B5bvm7/m/374C/5H/Qv9RwRpNRoPgBxxAcAGdssjitKeVfzFJv2K8+VrMKk6FkkcxMXRC5nD4ZQQLh/kd1vcqdtAJinJS+c9Zh6hVx8wvqbJGbxxMgAAD+/q8gAULdV0JKF7gDBdbzdRRr5QzkYNHVC4/k3fe6xt35Qr+ejIJzLbI6n9pYpmo6vum+adRJ1bA9/WnpzvqwzxRRxV7yfMjWHhAZMLiBpxLFZM21OgMlOd7+LgYQM0G/Kt+h+N/8tFe6w6aUkNC/31vI4C/b7nsn4rdQaRADo3Z9ECe5iaR8M1C+voyI7x5JTmaXvvcbLN0t5pnu7ZHMLK8TNsbXF6YpPQXs5Mpd6IjTrraO7lDY6W7HRZDEKq57jVs/S84raIXotiMfJMst2hJNPxn/gL4EbBnCuur4EKF/CIga/RAC4mCWoIfcAPf1IEvqk5W+0eOxDeRHuiAJfZDg5Bv1pMMu2NiKPs0OQVd1blfr/mQWcfWoGmd3ppFVsI7pC75GAAF7h3Y+iZwXKo2Kl3vVmiOODd2aPwJQDeXzZpJz8F1BqlDreD2TiHxYQDZRU0VYb5zl5t4PD2iE9wtaStGej0Pvtdxo/xUV0SMC3XyfCUVhW3tdBulMhv/0pm9hpJCxuxSk8MhE2Ls4mCM3hTnZP1OKa3yCDuFW353zekVXgZEDAQSC8mgBmFSEj2df9XzuY2QUD7CrKeCpmJbDPv1EsepNXlpAzClyinoP+JcLe/fsBvNMS+X5H7hKxtXm5lFbUVmn4dCJKfIA8JkG1lN/jY/WThqkaRYU2iWEjM0xZaXdf65+pPAb0//9l0CG2ADrADy6+g2k2LH1GiH9oT0bhbAf0sMj75/5cGAzn24xSh73LR4UAJ7ETyc8KezRFJOZBd8zD5zIqrBNLb5IlemVt4ngpdOR6fPAvjALyRMjQT/RD88aeAp9Gfw1a8ooSfQ+/6UdTDb2BqIZ9S+0cZu9FCiqJq9Mv32ocV2F3wyTStuVl7eZvw2UVl8TfUC6XodNwlgTmTO0iOu/Gy4+o8L2kIbGWfU92G2c9BENNXQEKmfrdPaM4AjDtaZn5XHMBH4Uk4RtETebjYDXwvdgI1i6YPUkm4vzmsIEAQ8p/juHOY8JwE3d2O2Xdb5R6H3dLykiik3khHYWWXeTKyQGsNQmtsRzyu1dBNShiilPRevJ0moVABQP+gY5NkZAdnm6uKveYGMoRMN+hb2/KChjXoPXn4JS+sX9EWUmySHSEwQTEmwIK/Rp2CID5mG7m0UwjD4AQqQ0aCHcvbe5PI5tjFGoSu7C9JRbDz2QRtIJLSD+VDexl5DEb1SnB82AAAAAAA==",
    "blue"
  ],
  [
    "Gedgo",
    "Online store",
    "Shop phone accessories online in Sri Lanka.",
    "https://gedgo.lk/",
    "data:image/webp;base64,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",
    "ged"
  ],
  [
    "Vengmo",
    "Smart retail",
    "Explore the VM-24 Pro connected vending concept and the planned operator experience in Sri Lanka.",
    "https://vengmo.com/",
    "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cpath%20d%3D%22M14%2014h10l8%2026%208-26h10L37%2050H27L14%2014Z%22%20fill%3D%22%23473a22%22%2F%3E%3C%2Fsvg%3E",
    "vengmo",
    "Visit website"
  ],
  [
    "BrainCell",
    "AI memory · prototype",
    "A shared memory layer designed to help AI assistants retain and retrieve selected project context.",
    "https://orsenlabs.com/portfolio/software/braincell",
    "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%235144a4%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M12%2012%205%205M12%2012l7-7M12%2012l7%207M12%2012l-7%207%22%2F%3E%3Cpath%20d%3D%22M12%209a3%203%200%201%201%200%206%203%203%200%200%201%200-6Z%22%2F%3E%3Cpath%20d%3D%22M5%203a2%202%200%201%201%200%204%202%202%200%200%201%200-4ZM19%203a2%202%200%201%201%200%204%202%202%200%200%201%200-4ZM19%2017a2%202%200%201%201%200%204%202%202%200%200%201%200-4ZM5%2017a2%202%200%201%201%200%204%202%202%200%200%201%200-4Z%22%2F%3E%3C%2Fsvg%3E",
    "braincell",
    "View project"
  ]
];

const logo = '/images/orsen-logo-black-640-v1.webp';
const css = `
@font-face{font-family:Inter;src:url(/fonts/inter-1.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}
body{margin:0;background:#f5f5f0;color:#1b2131;font:16px/1.55 Inter,system-ui,sans-serif}
.wrap{width:min(1104px,calc(100% - 72px));margin:auto}
header{display:flex;align-items:center;justify-content:space-between;min-height:82px;gap:18px}
.brand{display:inline-flex;align-items:center;min-height:44px}.brand img{width:125px;height:auto;display:block}
.header-label,.eyebrow,.section-label,.category,.art-note{font:650 .7rem/1.3 Inter,system-ui,sans-serif;letter-spacing:.15em;text-transform:uppercase}
.header-label{color:#535866;display:flex;align-items:center;gap:8px}
.header-label:before,.eyebrow:before{content:"";background:#7460f2;border-radius:50%;width:7px;height:7px;display:block}
 .hero{position:relative;isolation:isolate;display:flex;align-items:center;min-height:clamp(320px,32vw,370px);overflow:hidden;border-radius:26px;background:#0b0a10;color:#fff;padding:clamp(28px,5.6vw,65px);border:1px solid #201b2e;box-shadow:0 18px 42px -28px #29214480}
.hero-image,.hero-image img,.hero::after{position:absolute;inset:0;width:100%;height:100%}
.hero-image{z-index:-2}.hero-image img{display:block;object-fit:cover;object-position:center}
.hero::after{content:"";z-index:-1;background:linear-gradient(90deg,#08070ae8 0%,#08070abb 29%,#08070a45 62%,transparent 100%)}
.hero-copy{max-width:510px}
.eyebrow{color:#e8dbff;display:flex;align-items:center;gap:9px}
.eyebrow:before{background:#bd9dff;box-shadow:0 0 12px #a871ff91}
h1{font-size:clamp(3.45rem,8.2vw,7.1rem);font-weight:680;line-height:.97;letter-spacing:-.09em;margin:17px 0 18px;color:#fff}
.hero p{color:#e8e2ef;max-width:340px;margin:0;font-size:clamp(.94rem,2vw,1.1rem)}
.collection{margin:42px 0 44px}
.collection-heading{display:flex;justify-content:space-between;align-items:center;margin:0 0 14px;padding:0 2px}
.section-label{margin:0;color:#505567}.count{font-size:.76rem;color:#535866;font-variant-numeric:tabular-nums}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.card{--tint:#eeeafe;--accent:#5144a4;--tile:var(--tint);display:flex;flex-direction:column;min-width:0;min-height:238px;position:relative;padding:22px 23px 19px;background:#fff;box-shadow:0 1px 2px #1b213105;color:inherit;text-decoration:none;border:1px solid #e0e1e8;border-radius:18px;transition:transform .18s,border-color .18s,box-shadow .18s}
.card.magic{--tint:#f0ebfc;--tile:#211a32;--accent:#603b9a}.card.loop{--tint:#e5f5ed;--accent:#24634d}.card.utsushi{--tint:#f4efe9;--tile:#f5eadd;--accent:#705338}.card.blue{--tint:#e8f2ff;--tile:#fff;--accent:#285b91}.card.ged{--tint:#fff0e7;--accent:#99401c}
.card.vengmo{--tint:#f2eadb;--accent:#705632}.card.braincell{--tint:#eeedff;--accent:#5144a4}.icon{display:grid;place-items:center;width:54px;height:54px;border-radius:15px;background:var(--tile);border:1px solid color-mix(in srgb,var(--accent),transparent 81%);margin-bottom:15px}
.icon img{width:37px;height:37px;display:block;object-fit:contain}
.magic .icon img{width:38px;height:38px}.blue .icon img{width:50px;height:50px}
.category{color:var(--accent);letter-spacing:.105em}
h3{font-size:1.53rem;line-height:1.12;letter-spacing:-.045em;margin:5px 0 7px}
.card p{color:#53596a;font-size:.89rem;line-height:1.5;margin:0 0 15px}
.open{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:10px;border-top:1px solid #edeef2;color:#363346;font-size:.79rem;font-weight:690;gap:8px}
.open-label{display:grid;gap:2px}.app-host{font-size:.69rem;font-weight:450;color:#53596a;overflow-wrap:anywhere}.arrow{flex:none;width:26px;height:26px;display:grid;place-items:center;border-radius:100%;background:var(--tint);color:var(--accent);font-size:16px;line-height:1}
@media(hover:hover){.card:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--accent),white 60%);box-shadow:0 11px 24px #1b213112}}
.card:focus-visible,.brand:focus-visible{outline:3px solid #6250d5;outline-offset:4px}
footer{padding:16px 0 28px;border-top:1px solid #dfe0e4;color:#535866;font-size:.78rem}
@media(max-width:810px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero-image img{object-position:61% center}}
@media(max-width:525px){.wrap{width:calc(100% - 36px)}header{min-height:66px}.brand img{width:106px}.header-label{font-size:.61rem}.hero{min-height:244px;padding:27px 23px;border-radius:19px}.hero-image img{object-position:64% center}.hero::after{background:linear-gradient(90deg,#08070ae0 0%,#08070ab3 48%,#08070a44 100%)}.collection{margin:26px 0 30px}.grid{grid-template-columns:1fr;gap:10px}.card{min-height:205px;padding:18px 19px 15px}.icon{margin-bottom:11px}.card p{margin-bottom:11px}}
@media(prefers-reduced-motion:reduce){.card{transition:none}}
`;
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeRel = 'noopener noreferrer';
function renderApps(){
  const cards = apps.map(([name,category,desc,url,icon,style,label="Open app"]) => `
    <a class="card ${esc(style)}" href="${esc(url)}" target="_blank" rel="${safeRel}" aria-label="${esc(name)} (opens in a new tab)">
      <span class="icon" aria-hidden="true"><img src="${esc(icon)}" alt="" width="48" height="48"></span>
      <span class="category">${esc(category)}</span><h3>${esc(name)}</h3><p>${esc(desc)}</p>
      <span class="open"><span class="open-label">${esc(label)} <span class="app-host">${esc(new URL(url).hostname)}</span></span><span class="arrow" aria-hidden="true">↗</span></span>
    </a>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Apps | Orsen Labs</title><style>${css}</style></head><body><div class="wrap">
  <header><a class="brand" href="/" aria-label="Orsen Labs home"><img src="${logo}" alt="Orsen Labs" width="125" height="22"></a><span class="header-label">Product directory</span></header>
  <main><section class="hero" aria-labelledby="hero-title"><picture class="hero-image" aria-hidden="true"><source media="(max-width: 600px)" srcset="/apps/banner-v3/small.webp"><img src="/apps/banner-v3/large.webp" alt="" width="3000" height="1000" fetchpriority="high"></picture><div class="hero-copy"><span class="eyebrow">Orsen Labs</span><h1 id="hero-title">Our apps.</h1><p>Explore tools for work, learning, and everyday life. Each app opens in a new tab.</p></div></section>
  <section class="collection" aria-labelledby="directory-heading"><div class="collection-heading"><h2 class="section-label" id="directory-heading">Explore the directory</h2><span class="count">${apps.length} apps</span></div><div class="grid">${cards}</div></section>
  </main><footer>Orsen Labs · Creative. Automation. Software.</footer></div></body></html>`;
}
export function serveApps(request){
  const url = new URL(request.url);
  if(url.pathname !== '/apps') return null;
  const headers = {'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=0, must-revalidate', 'Content-Security-Policy':"default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-src 'none'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'; object-src 'none'", 'X-Frame-Options':'DENY', 'Referrer-Policy':'strict-origin-when-cross-origin', 'Permissions-Policy':'camera=(), microphone=(), geolocation=()'};
  if(request.method !== 'GET' && request.method !== 'HEAD') return new Response(null,{status:405,headers:{...headers,Allow:'GET, HEAD'}});
  return new Response(request.method === 'HEAD' ? null : renderApps(),{headers});
}
export default {fetch(request){
  const url = new URL(request.url);
  if(url.hostname !== 'orsenlabs.com' || url.protocol !== 'https:') return new Response('Not found',{status:404});
  if(url.pathname === '/apps/banner-v3/large.webp' || url.pathname === '/apps/banner-v3/small.webp'){
    if(request.method !== 'GET' && request.method !== 'HEAD') return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
    const bytes = url.pathname.endsWith('/small.webp') ? bannerSmall : banner;
    return new Response(request.method === 'HEAD' ? null : bytes,{headers:{
      'Content-Type':'image/webp','Content-Length':String(bytes.byteLength),'Cache-Control':'public, max-age=31536000, immutable','X-Robots-Tag':'noindex','X-Content-Type-Options':'nosniff',
    }});
  }
  return serveApps(request) ?? fetch(request);
}};
