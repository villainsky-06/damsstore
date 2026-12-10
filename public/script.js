/* ============ ICONS ============ */
const ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M4 21V11M20 21V11M4 21h16"/><path d="M9 21v-5h6v5"/>',
  dashboard:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  receipt:'<path d="M5 2v20l2.5-1.5L10 22l2-1.5L14 22l2.5-1.5L19 22V2l-2.5 1.5L14 2l-2 1.5L10 2 7.5 3.5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  wallet:'<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M16 13h2M2 10h20"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01M9 18h6"/>',
  code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6z"/>',
  film:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 9h5M2 15h5M17 9h5M17 15h5"/>',
  palette:'<path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4c3 0 5.6-2.5 5.6-5.6C22 6 17.5 2 12 2z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="11.5" r="1"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  server:'<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  headphones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="7" rx="1"/><rect x="17" y="14" width="4" height="7" rx="1"/>',
  package:'<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  whatsapp:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  telegram:'<path d="M21.5 3.5 2.8 10.7c-.8.3-.8 1.4 0 1.7l4.6 1.6 1.8 5.5c.2.6.9.8 1.4.4l2.6-2.1 4.6 3.4c.6.4 1.4.1 1.6-.6L23 4.9c.2-.9-.6-1.5-1.5-1.4z"/>',
  tiktok:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6"/>'
};
const ic = (name, cls='') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.package}</svg>`;
const GOOGLE_G = `<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;

/* ============ STATE ============ */
let token = localStorage.getItem('dams_token');
const S = { config:{storeName:'DAMSSTORE', socials:{}, googleClientId:''}, me:null, categories:[], products:[], transactions:[], topups:[] };
let adminProducts = [], adminTrx = [], adminTopups = [];
let route = 'home', param = null, query = '', category = 'Semua';
let pending = null, authMode = 'login', authErr = '';
let pendingTopup = null; /* { amount, method, externalId, payAmount, paymentUrl } */
let ramPick = {};        /* RAM yang dipilih per produk panel */

/* ============ HELPERS ============ */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const fmtDate = d => new Date(d).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});
const initial = u => esc((u?.name || 'U').trim()[0]?.toUpperCase() || 'U');
const avatarHTML = u => u?.avatar ? `<img src="${esc(u.avatar)}" alt="Foto profil">` : initial(u);
const isAdmin = () => S.me?.role === 'admin';
const categories = () => ['Semua', ...new Set([...(S.categories || []), ...S.products.map(p => p.cat)])];
const thumb = (p, cls='') => p.img ? `<img src="${p.img}" alt="${esc(p.name)}">` : ic(p.icon || 'package', cls);
const statusBadge = s => `<span class="badge ${s === 'Berhasil' || s === 'success' ? 'ok' : s === 'pending' ? 'wait' : s === 'failed' ? 'no' : 'wait'}">${esc(s)}</span>`;

function toast(msg){
  const t = $('#toast');
  t.innerHTML = `${ic('check')}<span>${esc(msg)}</span>`;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2400);
}
function downscale(dataUrl, max, cb){
  const im = new Image();
  im.onload = () => {
    const s = Math.min(1, max / Math.max(im.width, im.height));
    const c = document.createElement('canvas');
    c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    cb(c.toDataURL('image/jpeg', .85));
  };
  im.src = dataUrl;
}
function readImage(file, cb, max = 320){
  if(!file || !file.type.startsWith('image/')) return toast('Pilih file gambar');
  const r = new FileReader();
  r.onload = () => downscale(r.result, max, cb);
  r.readAsDataURL(file);
}

/* ============ API ============ */
async function api(path, opts = {}){
  const headers = {'Content-Type':'application/json'};
  if(token) headers.Authorization = 'Bearer ' + token;
  const r = await fetch(path, {
    method: opts.method || 'GET',
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  const data = await r.json().catch(() => ({}));
  if(!r.ok){
    if(r.status === 401 && token){ setToken(null); }
    throw new Error(data.error || 'Terjadi kesalahan');
  }
  return data;
}
function setToken(t){
  token = t;
  if(t) localStorage.setItem('dams_token', t); else localStorage.removeItem('dams_token');
}
async function refresh(){
  const d = await api('/api/state');
  Object.assign(S, d);
  if(!S.me && token){ setToken(null); }
}
async function loadAdmin(){
  if(!isAdmin()) return;
  const [p, t, u] = await Promise.all([
    api('/api/admin/products'),
    api('/api/admin/transactions'),
    api('/api/admin/topups')
  ]);
  adminProducts = p.products;
  adminTrx = t.transactions;
  adminTopups = u.topups || [];
}
async function reload(){
  await refresh();
  if(route === 'kelola' || route === 'dashboard') await loadAdmin();
  render();
}

/* ============ ANIMATION ============ */
let lenis = null;
function initSmooth(){
  if(typeof Lenis === 'undefined') return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  if(window.gsap){ gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  else { const loop = t => { lenis.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
function scrollTop(){ lenis ? lenis.scrollTo(0, {duration:.8}) : window.scrollTo({top:0, behavior:'smooth'}); }
function enterItems(sel){
  if(!window.gsap) return;
  gsap.fromTo(sel, {y:28, opacity:0, scale:.98}, {y:0, opacity:1, scale:1, duration:.7, stagger:.06, ease:'power3.out', clearProps:'transform,opacity,scale'});
}
function runSplash(){
  const sp = $('#splash');
  const done = () => sp.classList.add('gone');
  $('#splashLogo').innerHTML = 'DAMSSTORE'.split('').map((ch, i) => `<span class="sl ${i >= 4 ? 'w' : ''}">${ch}</span>`).join('');
  /* bintang-bintang di splash */
  const starsEl = $('#splashStars');
  if(starsEl){
    starsEl.innerHTML = Array.from({length:18}, (_,i) => {
      const x = Math.random()*100, y = Math.random()*100, s = 2 + Math.random()*3, d = Math.random()*1.5;
      return `<span class="splash-star" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${d}s"></span>`;
    }).join('');
  }
  if(!window.gsap){ setTimeout(done, 1600); return; }
  gsap.set('.splash-star', {opacity:0, scale:0});
  gsap.timeline({onComplete: done})
    .to('.splash-star', {opacity:.9, scale:1, duration:.8, stagger:{each:.04, from:'random'}, ease:'power2.out'}, 0)
    .from('#splash .sl', {y:48, opacity:0, rotateX:-80, scale:.7, stagger:.05, duration:.75, ease:'back.out(1.7)'}, .1)
    .from('.ring-wrap', {scale:.4, opacity:0, duration:.7, ease:'back.out(1.5)'}, .25)
    .from('#splashTag', {opacity:0, y:10, duration:.5, ease:'power2.out'}, .4)
    .to('#splash .bar span', {width:'100%', duration:1.2, ease:'power2.inOut'}, .2)
    .to('.splash-star', {opacity:0, scale:1.6, duration:.5, stagger:.02, ease:'power1.in'}, '+=.15')
    .to('#splash', {opacity:0, scale:1.04, duration:.55, ease:'power2.in'}, '-=.2');
}
function motionPop(el){
  if(window.Motion && Motion.animate && el) Motion.animate(el, {scale:[.94,1], opacity:[0,1]}, {duration:.3});
}

/* ============ ROUTING ============ */
function canAccess(r){
  if(['riwayat','profile','detail','topup','edit'].includes(r)) return !!S.me;
  if(['dashboard','kelola'].includes(r)) return isAdmin();
  return true;
}
async function go(r, p = null, opts = {}){
  if(!canAccess(r)){
    if(!S.me){ pending = {r, p}; authMode = 'login'; authErr = ''; route = 'login'; param = null; }
    else { toast('Halaman ini khusus admin'); route = 'home'; param = null; }
  } else {
    route = r; param = p;
  }
  try{
    if(isAdmin()) await loadAdmin();
  }catch(e){ toast(e.message); }
  render();
  if(!opts.silentScroll) scrollTop();
}
function adminNotifCount(){
  if(!isAdmin()) return 0;
  const pendingTop = adminTopups.filter(t => t.status === 'pending').length;
  const pendingOrder = adminTrx.filter(t => t.status && t.status !== 'Berhasil').length;
  const failedTop = adminTopups.filter(t => t.status === 'failed').length;
  const failedBuy = adminTrx.filter(t => /gagal|failed/i.test(String(t.status || ''))).length;
  return pendingTop + pendingOrder + failedTop + failedBuy;
}

/* ============ RENDER ============ */
let lastRoute = null;
let bannerVideoEl = null;
function setHtmlIfChanged(el, html, key){
  if(!el) return;
  const k = key ?? html;
  if(el.dataset.cache === k) return;
  el.dataset.cache = k;
  el.innerHTML = html;
}
function render(){
  if(!categories().includes(category)) category = 'Semua';
  document.documentElement.dataset.theme = theme();
  document.body.classList.toggle('is-admin', isAdmin());

  const themeIcon = ic(theme() === 'dark' ? 'sun' : 'moon');
  setHtmlIfChanged($('#themeBtn'), themeIcon, theme());

  const bal = $('#balancePill');
  if(bal){
    const show = !!S.me;
    bal.style.display = show ? '' : 'none';
    if(show) setHtmlIfChanged(bal, `<span class="pl">Saldo </span>${rp(S.me.balance)}`, String(S.me.balance));
    else bal.dataset.cache = '';
  }

  const showSearch = route === 'home' || route === 'produk';
  const searchEl = $('.search');
  if(searchEl){
    searchEl.classList.toggle('is-hidden', !showSearch);
    if(!showSearch){ const inp = $('#search'); if(inp && query){ query = ''; inp.value = ''; } }
  }

  renderNav();

  const views = {home:viewHome, produk:viewProduk, detail:viewDetail, login:viewLogin, riwayat:viewRiwayat,
    profile:viewProfile, edit:viewEdit, topup:viewTopup, dashboard:viewDashboard, kelola:viewKelola};
  const routeChanged = lastRoute !== route;
  lastRoute = route;
  /* Simpan posisi geser baris kategori supaya tidak balik ke awal saat render ulang */
  const prevChips = $('.chips');
  const prevChipsLeft = prevChips ? prevChips.scrollLeft : 0;
  $('#app').innerHTML = (views[route] || viewHome)() + (['home','produk','riwayat','topup','profile','edit','detail'].includes(route) ? footerHTML() : '');
  const chipsEl = $('.chips');
  if(chipsEl){
    chipsEl.scrollLeft = prevChipsLeft;
    /* Pastikan kategori yang dipilih terlihat di layar */
    const on = chipsEl.querySelector('.chip.on');
    if(on){
      const cr = chipsEl.getBoundingClientRect(), or = on.getBoundingClientRect();
      if(or.left < cr.left) chipsEl.scrollLeft -= (cr.left - or.left) + 12;
      else if(or.right > cr.right) chipsEl.scrollLeft += (or.right - cr.right) + 12;
    }
  }
  mountBannerVideo();
  if(routeChanged) enterItems('#app [data-anim]');
  initMarqueeScroll();
}
function theme(){ return localStorage.getItem('dams_theme') || 'dark'; }

function mountBannerVideo(){
  const box = $('#bannerBox');
  if(!box) return;
  if(!bannerVideoEl){
    bannerVideoEl = document.createElement('video');
    bannerVideoEl.src = '/banner.mp4';
    bannerVideoEl.muted = true;
    bannerVideoEl.loop = true;
    bannerVideoEl.playsInline = true;
    bannerVideoEl.autoplay = true;
    bannerVideoEl.setAttribute('playsinline', '');
    bannerVideoEl.poster = '/banner.jpg';
    bannerVideoEl.setAttribute('aria-label', 'Banner');
  }
  if(bannerVideoEl.parentNode !== box) box.appendChild(bannerVideoEl);
  const p = bannerVideoEl.play();
  if(p && p.catch) p.catch(() => {});
}

/* Drag / scroll manual pada produk populer (kiri & kanan) */
function initMarqueeScroll(){
  const el = $('.marquee');
  if(!el || el.dataset.dragReady) return;
  el.dataset.dragReady = '1';
  let down = false, startX = 0, startScroll = 0, moved = false;
  const pause = () => el.classList.add('is-paused');
  const resume = () => { if(!down) el.classList.remove('is-paused'); };
  el.addEventListener('pointerdown', e => {
    if(e.button && e.button !== 0) return;
    down = true; moved = false;
    startX = e.clientX; startScroll = el.scrollLeft;
    el.classList.add('is-dragging', 'is-paused');
    el.setPointerCapture?.(e.pointerId);
  });
  el.addEventListener('pointermove', e => {
    if(!down) return;
    const dx = e.clientX - startX;
    if(Math.abs(dx) > 4) moved = true;
    el.scrollLeft = startScroll - dx;
  });
  const end = e => {
    if(!down) return;
    down = false;
    el.classList.remove('is-dragging');
    if(moved){ e.preventDefault(); e.stopPropagation(); }
    setTimeout(resume, 1200);
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('pointerleave', () => { if(down) end({preventDefault(){}, stopPropagation(){}}); });
  el.addEventListener('wheel', e => {
    if(Math.abs(e.deltaY) > Math.abs(e.deltaX)){
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
    pause();
    clearTimeout(el._resumeT);
    el._resumeT = setTimeout(resume, 1200);
  }, {passive:false});
  el.addEventListener('click', e => { if(moved){ e.preventDefault(); e.stopPropagation(); } }, true);
}

function renderNav(){
  const av = $('#avatar');
  const avKey = S.me ? `u:${S.me.username}:${S.me.avatar || ''}:${S.me.name || ''}` : 'guest';
  setHtmlIfChanged(av, S.me ? avatarHTML(S.me) : ic('user'), avKey);

  const items = [['home','home','Home'],['produk','store','Produk']];
  if(isAdmin()) items.push(['dashboard','dashboard','Dashboard']);
  items.push(['riwayat','receipt','Riwayat'],['topup','wallet','Topup'],['profile','user','Profil']);
  if(isAdmin()) items.push(['kelola','sliders','Kelola']);
  const active = k => (route === k || (k === 'produk' && route === 'detail') || (k === 'profile' && route === 'edit')) ? 'on' : '';
  const notif = adminNotifCount();
  const navHtml = items.map(([k,i,l]) => {
    const dot = (k === 'dashboard' && notif > 0) ? `<span class="nav-dot" aria-label="${notif} notifikasi"></span>` : '';
    return `<button class="nav-item ${active(k)}" data-go="${k}"><span class="nav-ic-wrap">${ic(i)}${dot}</span><span>${l}</span></button>`;
  }).join('');
  const navKey = items.map(([k]) => k + (active(k) ? ':on' : '')).join('|') + (isAdmin() ? '|a' : '') + '|n' + notif;
  setHtmlIfChanged($('#bottomnav'), navHtml, navKey);
  setHtmlIfChanged($('#sidebar'), `<div class="side-brand">DAMS<span>STORE</span></div>` + navHtml, 'side:' + navKey);
}

function chipsHTML(){
  return `<div class="chips" data-anim>${categories().map(c => `<button class="chip ${category === c ? 'on' : ''}" data-act="cat" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
}
function filtered(){
  const q = query.trim().toLowerCase();
  return S.products.filter(p => (category === 'Semua' || p.cat === category) &&
    (!q || (p.name + ' ' + p.cat + ' ' + p.desc).toLowerCase().includes(q)));
}
/* Stok: angka (>=0) atau "unlimited". Kompatibel dengan data lama inStock/unlimited. */
function getStock(p){
  if(p.stock === 'unlimited' || p.unlimited === true) return 'unlimited';
  if(typeof p.stock === 'number' && !isNaN(p.stock)) return Math.max(0, p.stock);
  if(p.inStock === false) return 0;
  if(p.inStock === true) return 1;
  return 0;
}
function isAvailable(p){ const s = getStock(p); return s === 'unlimited' || s > 0; }
function stockLabel(p){
  const s = getStock(p);
  if(s === 'unlimited') return 'Tanpa Batas';
  if(s > 0) return `Stok ${s}`;
  return 'Habis';
}
function stockClass(p){
  const s = getStock(p);
  if(s === 'unlimited') return 'unlim';
  if(s > 0) return 'ok';
  return 'no';
}
function stockInputValue(p){
  const s = getStock(p);
  return s === 'unlimited' ? 'unlimited' : String(s);
}
function priceLabel(p){
  const base = rp(p.price);
  if(p.type === 'panel') return `<small class="per">mulai</small> ${base}`;
  return p.billing === 'monthly' ? `${base}<small class="per">/bulan</small>` : base;
}
function cardHTML(p, cls = '', anim = true){
  const avail = isAvailable(p);
  const longName = String(p.name || '').length > 16;
  return `
    <article class="card glass ${avail ? '' : 'out'} ${cls}" ${anim ? 'data-anim' : ''} data-go="detail" data-p="${esc(p.id)}">
      <div class="thumb">
        ${thumb(p)}
        <span class="badge stock-badge ${stockClass(p)}">${stockLabel(p)}</span>
      </div>
      <div class="pname ${longName ? 'marquee-name' : ''}"><span>${esc(p.name)}</span></div>
      <div class="pcat">${esc(p.cat)}</div>
      <div class="pprice">${priceLabel(p)}</div>
      ${p.type === 'panel'
        ? `<button class="btn buy-btn" data-act="pick-panel" data-p="${esc(p.id)}" ${avail ? '' : 'disabled'}>${ic('cart')} Beli</button>`
        : `<button class="btn buy-btn" data-act="buy" data-p="${esc(p.id)}" ${avail ? '' : 'disabled'}>${ic('cart')} Beli</button>`}
    </article>`;
}
/* Produk dikelompokkan per kategori: judul kategori lalu produknya */
function gridHTML(){
  const list = filtered();
  if(!list.length) return `<div class="empty glass">Produk tidak ditemukan</div>`;
  return categories().filter(c => c !== 'Semua').map(c => {
    const items = list.filter(p => p.cat === c);
    if(!items.length) return '';
    return `
      <section class="catgroup">
        <h3 class="cathead" data-anim>${esc(c)} <small>${items.length} produk</small></h3>
        <div class="grid">${items.map(p => cardHTML(p)).join('')}</div>
      </section>`;
  }).join('');
}
function popularHTML(){
  const list = S.products.filter(p => p.popular);
  if(!list.length) return '';
  const reps = Math.max(1, Math.ceil(10 / list.length));      /* isi satu bagian cukup panjang supaya loop mulus */
  const half = Array.from({length: reps}, () => list).flat();
  const cards = half.map(p => cardHTML(p, 'pcard', false)).join('');
  const dur = Math.round(half.length * 150 / 38);              /* ±38 px per detik, pelan */
  return `
    <section class="pop" id="pop" data-anim ${query.trim() ? 'style="display:none"' : ''}>
      <h2 class="title title-pop"><span class="sparkle-wrap">${ic('sparkle','sparkle-icon')}<span class="star"></span><span class="star"></span><span class="star"></span><span class="star"></span></span> Produk Populer</h2>
      <div class="marquee"><div class="track" style="--dur:${dur}s"><div class="half">${cards}</div><div class="half" aria-hidden="true">${cards}</div></div></div>
    </section>`;
}
function productSection(){
  return `${chipsHTML()}<div id="grid">${gridHTML()}</div>`;
}

function banner(){
  /* Tanpa data-anim supaya tidak kedip saat kembali ke home; video di-mount sekali lewat mountBannerVideo() */
  return `<div class="banner" id="bannerBox" aria-label="Banner ${esc(S.config.storeName)}"></div>`;
}

function footerHTML(){
  const s = S.config.socials || {};
  const items = [['whatsapp','WhatsApp',s.whatsapp],['instagram','Instagram',s.instagram],['telegram','Telegram',s.telegram],['tiktok','TikTok',s.tiktok]]
    .filter(x => x[2]);
  return `
    <footer class="footer">
      <div class="foot-brand">DamsStore</div>
      <p class="foot-text">Penyedia produk digital terpercaya: bot, script, top up, dan akun premium.</p>
      ${items.length ? `<div class="socials">
        ${items.map(([k,label,url]) => `<a class="social" href="${esc(url)}" target="_blank" rel="noopener" title="${label}" aria-label="${label}">${ic(k)}</a>`).join('')}
      </div>` : ''}
      <p class="foot-copy">© ${new Date().getFullYear()} ${esc(S.config.storeName)}</p>
    </footer>`;
}

function viewHome(){
  return `
    ${banner()}
    <section class="hero glass" data-anim>
      <span class="tag">${ic('sparkle')} Toko Digital Terpercaya</span>
      <h1>Selamat datang di <span class="neon">DAMSSTORE</span></h1>
      <p>Temukan produk digital pilihanmu: bot, script, top up, akun premium, dan lainnya.</p>
      <button class="btn" data-go="produk">${ic('cart')} Belanja Sekarang</button>
    </section>
    ${popularHTML()}
    <h2 class="title" data-anim style="margin-top:22px">Katalog Produk</h2>
    ${productSection()}`;
}
function viewProduk(){
  return `${popularHTML()}<h2 class="title" data-anim style="margin-top:22px">Semua Produk</h2>${productSection()}`;
}
const PANEL_RAMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 'unlimited'];
function ramLabel(ram){ return ram === 'unlimited' ? 'Unlimited' : `${ram} GB`; }
function panelPriceFor(cfg, ram){
  if(ram === 'unlimited') return cfg.unlimited;
  return cfg.base + cfg.step * (ram - 1);
}
/* RAM yang dipilih user (default 1 GB). Disimpan sebagai teks: "1".."10" atau "unlimited" */
function currentRam(p){
  const cur = ramPick[p.id];
  return cur === undefined ? '1' : String(cur);
}
function ramValue(s){ return s === 'unlimited' ? 'unlimited' : Number(s); }
function viewDetail(){
  const p = S.products.find(x => x.id === param);
  if(!p) return `<button class="back" data-go="produk">${ic('back')} Kembali</button><div class="empty glass">Produk tidak ditemukan</div>`;
  const isPanel = p.type === 'panel' && p.panelConfig;
  const cfg = p.panelConfig;
  const cur = isPanel ? currentRam(p) : null;
  const priceHTML = isPanel ? rp(panelPriceFor(cfg, ramValue(cur))) : priceLabel(p);
  const avail = isAvailable(p);
  return `
    <button class="back" data-go="produk" data-anim>${ic('back')} Kembali ke produk</button>
    <section class="detail glass" data-anim>
      <div class="dthumb">${thumb(p)}</div>
      <div class="dinfo">
        <span class="pcat">${esc(p.cat)}</span>
        <h2>${esc(p.name)}</h2>
        <div class="pprice big" id="dPrice">${priceHTML}</div>
        <span class="badge ${stockClass(p)}">${getStock(p) === 'unlimited' ? 'Stok Tanpa Batas' : (getStock(p) > 0 ? `Stok ${getStock(p)}` : 'Stok Habis')}</span>
        <p class="muted">${esc(p.desc)}</p>
        ${isPanel ? `
          <h3 class="sub">Pilih kapasitas RAM</h3>
          <div class="ram-grid">
            ${PANEL_RAMS.map(r => {
              const key = String(r);
              return `<button type="button" class="ram-chip ${key === cur ? 'on' : ''}" data-act="pick-ram" data-p="${esc(p.id)}" data-ram="${key}">
                <b>${ramLabel(r)}</b><small>${rp(panelPriceFor(cfg, r))}</small>
              </button>`;
            }).join('')}
          </div>` : ''}
        <p class="muted small">Saldo kamu: ${rp(S.me.balance)}. ${isPanel ? 'Server panel dikirim admin setelah pembelian, cek di Riwayat.' : 'Pembayaran memakai saldo, produk file dikirim otomatis setelah pembelian.'}</p>
        <button class="btn full" data-act="buy" data-p="${esc(p.id)}" data-ram="${esc(cur ?? '')}" ${avail ? '' : 'disabled'}>${ic('cart')} ${avail ? 'Beli Sekarang' : 'Stok Habis'}</button>
      </div>
    </section>`;
}

function viewLogin(){
  const isReg = authMode === 'register';
  const hasGoogle = !!S.config.googleClientId;
  return `
    <section class="auth glass" data-anim>
      <div class="brandmini">DAMS<span>STORE</span></div>
      <p class="muted" style="text-align:center;margin-top:10px;font-size:14px">${pending ? 'Silakan masuk untuk melanjutkan.' : 'Masuk untuk mengakses akunmu.'}</p>
      ${hasGoogle ? `<button class="btn google full" data-act="google" style="margin-top:18px">${GOOGLE_G} Lanjutkan dengan Google</button><div class="divider">atau</div>` : ''}
      <div class="tabs">
        <button class="${!isReg ? 'on' : ''}" data-act="authmode" data-m="login">Masuk</button>
        <button class="${isReg ? 'on' : ''}" data-act="authmode" data-m="register">Daftar</button>
      </div>
      <form id="authForm" class="form">
        ${isReg ? `<label class="field">Nama lengkap<input name="name" required></label>` : ''}
        <label class="field">Username<input name="username" required autocomplete="username"></label>
        <label class="field">Password<input name="password" type="password" required minlength="6" autocomplete="${isReg ? 'new-password' : 'current-password'}"></label>
        ${authErr ? `<div class="err">${esc(authErr)}</div>` : ''}
        <button class="btn full" type="submit">${ic('lock')} ${isReg ? 'Daftar & Masuk' : 'Masuk'}</button>
      </form>
    </section>`;
}

function viewRiwayat(){
  const list = S.transactions;
  return `
    <h2 class="title" data-anim>Riwayat Transaksi</h2>
    ${list.length ? list.map(t => `
      <div class="row glass" data-anim style="flex-direction:column;align-items:stretch">
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div><b>${esc(t.name)}</b><div class="muted small">${esc(t.id)} · ${fmtDate(t.createdAt)}</div></div>
          <div class="right"><b class="neon">${rp(t.price)}</b>${statusBadge(t.status)}</div>
        </div>
        ${t.deliveryLink ? `<a class="btn small" href="${esc(t.deliveryLink)}" target="_blank" rel="noopener" style="align-self:flex-start">${ic('link')} Buka produk</a>` : ''}
        ${t.deliveryText ? `<pre class="delivery">${esc(t.deliveryText)}</pre>` : ''}
        ${t.status !== 'Berhasil' ? `<p class="muted small">Pesanan sedang diproses admin. Detail akan muncul di sini.</p>` : ''}
      </div>`).join('')
    : `<div class="empty glass" data-anim>Belum ada transaksi.<br><br><button class="btn ghost" data-go="produk">${ic('store')} Mulai belanja</button></div>`}`;
}

function viewProfile(){
  const u = S.me;
  const total = S.transactions.reduce((a, t) => a + t.price, 0);
  return `
    <h2 class="title" data-anim>Profil Saya</h2>
    <section class="profile glass" data-anim>
      <div class="pava">${avatarHTML(u)}</div>
      <div class="avtools">
        <label class="photo-btn">${ic('image')} ${u.avatar ? 'Ganti foto' : 'Pasang foto profil'}<input type="file" accept="image/*" data-avatar></label>
        ${u.avatar ? `<button class="badge-btn no" data-act="avatar-del">Hapus foto</button>` : ''}
      </div>
      <h3>${esc(u.name)}</h3>
      <p class="muted">${u.email ? esc(u.email) : '@' + esc(u.username)} · ${u.role === 'admin' ? 'Administrator' : 'Member'}${u.provider === 'google' ? ' · Google' : ''}</p>
      <div class="stats2">
        <div class="glass stat"><span>${rp(u.balance)}</span><small>Saldo</small></div>
        <div class="glass stat"><span>${rp(total)}</span><small>Total belanja</small></div>
      </div>
      <button class="btn full" data-go="topup">${ic('plus')} Top Up Saldo</button>
      <button class="btn ghost full" data-go="edit">${ic('user')} Edit Profil</button>
      <button class="btn ghost full" data-act="logout">${ic('logout')} Keluar</button>
    </section>`;
}

function viewEdit(){
  const u = S.me;
  const google = u.provider === 'google';
  return `
    <button class="back" data-go="profile" data-anim>${ic('back')} Kembali ke profil</button>
    <h2 class="title" data-anim style="margin-top:6px">Edit Profil</h2>
    <section class="editform glass" data-anim>
      <div class="avrow">
        <div class="pava">${avatarHTML(u)}</div>
        <div class="avtools">
          <label class="photo-btn">${ic('image')} ${u.avatar ? 'Ganti foto' : 'Pasang foto profil'}<input type="file" accept="image/*" data-avatar></label>
          ${u.avatar ? `<button class="badge-btn no" type="button" data-act="avatar-del">Hapus foto</button>` : ''}
        </div>
      </div>
      <form id="profileForm" class="form">
        <label class="field">Nama<input name="name" value="${esc(u.name)}" maxlength="40" required></label>
        <label class="field">Username<input name="username" value="${esc(u.username)}" minlength="3" maxlength="20" pattern="[A-Za-z0-9_.]{3,20}" autocomplete="username" required></label>
        <label class="field">Email${google ? ' (dari akun Google, tidak bisa diubah)' : ''}<input name="email" type="email" value="${esc(u.email || '')}" ${google ? 'readonly' : ''} autocomplete="email" placeholder="nama@email.com"></label>
        <h3>${u.hasPassword ? 'Ganti password' : 'Buat password'}</h3>
        <p class="muted small">Kosongkan jika tidak ingin mengubah password.</p>
        ${u.hasPassword ? `<label class="field">Password saat ini<input name="currentPassword" type="password" autocomplete="current-password"></label>` : ''}
        <label class="field">Password baru (min. 6 karakter)<input name="newPassword" type="password" minlength="6" autocomplete="new-password"></label>
        <label class="field">Ulangi password baru<input name="confirmPassword" type="password" minlength="6" autocomplete="new-password"></label>
        <button class="btn full" type="submit">${ic('check')} Simpan perubahan</button>
      </form>
    </section>`;
}

const PRESETS = [20000, 50000, 100000, 250000];
const METHOD_LABEL = { qris:'QRIS', dana:'DANA', gopay:'GoPay', ovo:'OVO', shopeepay:'ShopeePay', linkaja:'LinkAja' };
function paymentConfig(){
  return S.config?.payments || { qrisImage: '/qris.jpg', wallets: [] };
}
function topupHistoryHTML(){
  return `
    <h3 class="sub" data-anim>Riwayat Top Up</h3>
    ${S.topups.length ? S.topups.map(t => `
      <div class="row glass" data-anim>
        <div><b>${rp(t.amount)}</b><div class="muted small">${esc(METHOD_LABEL[t.method] || t.method || 'QRIS')} · ${esc(t.externalId)} · ${fmtDate(t.createdAt)}</div></div>
        ${statusBadge(t.status === 'success' ? 'Berhasil' : t.status === 'failed' ? 'Gagal' : 'Menunggu')}
      </div>`).join('') : `<div class="empty glass" data-anim>Belum ada top up</div>`}`;
}
function viewTopup(){
  const pay = paymentConfig();
  const wallets = pay.wallets || [];

  /* Langkah 2: pilih metode setelah nominal dipilih */
  if(pendingTopup && !pendingTopup.method){
    const amt = pendingTopup.amount;
    return `
      <h2 class="title" data-anim>Pilih metode bayar</h2>
      <section class="glass topup" data-anim>
        <div><small class="muted">Nominal</small><div class="neon big">${rp(amt)}</div></div>
        <div class="pay-methods">
          <button class="pay-method" data-act="pick-method" data-m="qris">
            <span class="pay-name">QRIS</span>
            <span class="pay-sub muted small">Scan QR semua e-wallet & bank</span>
          </button>
          ${wallets.map(w => `
            <button class="pay-method" data-act="pick-method" data-m="${esc(w.id)}">
              <span class="pay-name">${esc(w.name)}</span>
              <span class="pay-sub muted small">${esc(w.number)}</span>
            </button>`).join('')}
        </div>
        <button class="btn ghost full" data-act="cancel-qris">Batal / ganti nominal</button>
      </section>
      ${topupHistoryHTML()}`;
  }

  /* Langkah 3: instruksi bayar (nominal transfer sudah unik dari server) */
  if(pendingTopup && pendingTopup.method){
    const method = pendingTopup.method;
    const label = METHOD_LABEL[method] || method;
    const pay = pendingTopup.payAmount ?? pendingTopup.amount;
    const auto = pendingTopup.autoVerify;
    const payHint = pendingTopup.payAmount && pendingTopup.payAmount !== pendingTopup.amount
      ? `<p class="hint">Transfer <b>${rp(pay)}</b>. Selisih ${rp(pay - pendingTopup.amount)} adalah kode unik supaya pembayaran kamu otomatis terdeteksi. Saldo yang masuk tetap ${rp(pendingTopup.amount)}.</p>`
      : '';
    const checkBtn = `<button class="btn full" data-act="check-topup" id="confirmQrisBtn">${ic('check')} Cek pembayaran</button>`;
    const backBtn = `<button class="btn ghost full" data-act="back-method" style="margin-top:8px">Ganti metode</button>`;
    const footHint = auto
      ? `<p class="hint">Saldo masuk otomatis begitu pembayaran terdeteksi. Jika belum masuk, tunggu sebentar lalu tekan "Cek pembayaran".</p>`
      : `<p class="hint">Saldo masuk setelah admin mengonfirmasi transfer. Simpan bukti pembayaran.</p>`;

    /* Gateway (Meldapay): langsung ke halaman pembayaran */
    if(pendingTopup.paymentUrl){
      return `
        <h2 class="title" data-anim>Bayar Top Up</h2>
        <section class="glass topup qris-box" data-anim>
          <div><small class="muted">Bayar tepat sebesar</small><div class="neon big">${rp(pay)}</div></div>
          <a class="btn full" href="${esc(pendingTopup.paymentUrl)}" target="_blank" rel="noopener">${ic('wallet')} Bayar sekarang</a>
          ${checkBtn}
          ${backBtn}
          ${footHint}
        </section>
        ${topupHistoryHTML()}`;
    }

    if(method === 'qris'){
      const src = paymentConfig().qrisImage || '/qris.jpg';
      return `
        <h2 class="title" data-anim>Bayar via QRIS</h2>
        <section class="glass topup qris-box" data-anim>
          <div><small class="muted">Transfer tepat sebesar</small><div class="neon big">${rp(pay)}</div></div>
          ${payHint}
          <div class="qris-wrap">
            <img src="${esc(src)}" alt="QRIS DAMSSTORE" class="qris-img">
          </div>
          <ol class="qris-steps">
            <li>Buka aplikasi e-wallet / m-banking</li>
            <li>Scan QR di atas atau unggah gambar QRIS</li>
            <li>Masukkan nominal <b>${rp(pay)}</b> (harus sama persis)</li>
            <li>Selesaikan pembayaran, lalu tekan tombol di bawah</li>
          </ol>
          ${checkBtn}
          ${backBtn}
          ${footHint}
        </section>
        ${topupHistoryHTML()}`;
    }

    const wallet = (paymentConfig().wallets || []).find(w => w.id === method);
    const number = wallet?.number || '';
    return `
      <h2 class="title" data-anim>Transfer ${esc(label)}</h2>
      <section class="glass topup qris-box" data-anim>
        <div><small class="muted">Kirim tepat sebesar</small><div class="neon big">${rp(pay)}</div></div>
        ${payHint}
        <div class="ewallet-card">
          <div class="ewallet-name">${esc(label)}</div>
          <div class="ewallet-number" id="ewalletNumber">${esc(number)}</div>
          <button class="btn ghost small" data-act="copy-number" data-n="${esc(number)}">Salin nomor</button>
        </div>
        <ol class="qris-steps">
          <li>Buka aplikasi <b>${esc(label)}</b></li>
          <li>Transfer ke nomor di atas</li>
          <li>Nominal harus <b>${rp(pay)}</b> (persis, termasuk kode unik)</li>
          <li>Setelah berhasil, tekan tombol di bawah</li>
        </ol>
        ${checkBtn}
        ${backBtn}
        ${footHint}
      </section>
      ${topupHistoryHTML()}`;
  }

  /* Langkah 1: pilih nominal */
  return `
    <h2 class="title" data-anim>Top Up Saldo</h2>
    <section class="glass topup" data-anim>
      <div><small class="muted">Saldo saat ini</small><div class="neon big">${rp(S.me.balance)}</div></div>
      <div class="presets">${PRESETS.map(v => `<button class="preset" data-act="preset" data-v="${v}">${rp(v)}</button>`).join('')}</div>
      <form id="topupForm" class="form" style="margin-top:0">
        <label class="field">Nominal (Rp)<input id="topupAmt" name="amount" type="number" min="10000" max="5000000" step="1000" placeholder="Minimal Rp10.000" required></label>
        <button class="btn full" type="submit" id="topupBtn">${ic('wallet')} Lanjut pilih metode</button>
      </form>
      <p class="hint">Bayar lewat QRIS atau e-wallet (DANA, GoPay, OVO, dll). Nominal transfer dibuat unik supaya saldo masuk otomatis.</p>
    </section>
    ${topupHistoryHTML()}`;
}

function viewDashboard(){
  const ready = adminProducts.filter(p => isAvailable(p)).length;
  const rev = adminTrx.reduce((a, t) => a + t.price, 0);
  const pending = adminTrx.filter(t => t.status !== 'Berhasil');
  const pendingTopups = adminTopups.filter(t => t.status === 'pending');
  return `
    <h2 class="title" data-anim>Dashboard Admin</h2>
    <div class="stats">
      <div class="glass stat" data-anim><span>${adminProducts.length}</span><small>Total Produk</small></div>
      <div class="glass stat" data-anim><span>${ready}</span><small>Stok Tersedia</small></div>
      <div class="glass stat" data-anim><span>${adminProducts.length - ready}</span><small>Stok Habis</small></div>
      <div class="glass stat" data-anim><span>${adminTrx.length}</span><small>Transaksi</small></div>
    </div>
    <div class="glass revbox" data-anim><small class="muted">Total pendapatan</small><div class="neon big">${rp(rev)}</div></div>

    <h3 class="sub" data-anim>Top Up Menunggu Konfirmasi (${pendingTopups.length})</h3>
    ${pendingTopups.length ? pendingTopups.map(t => `
      <div class="row glass" data-anim style="flex-direction:column;align-items:stretch;gap:8px">
        <div><b>${rp(t.amount)}</b><div class="muted small">${esc(METHOD_LABEL[t.method] || t.method || 'QRIS')} · @${esc(t.username)} · ${esc(t.externalId)} · ${fmtDate(t.createdAt)}</div></div>
        <div class="row-in">
          <button class="btn small" data-act="approve-topup" data-id="${esc(t.externalId)}">${ic('check')} Setujui</button>
          <button class="btn ghost small" data-act="reject-topup" data-id="${esc(t.externalId)}">Tolak</button>
        </div>
      </div>`).join('') : `<div class="empty glass" data-anim>Tidak ada top up yang menunggu</div>`}

    <h3 class="sub" data-anim>Pesanan Menunggu Pengiriman (${pending.length})</h3>
    ${pending.length ? pending.map(t => `
      <div class="row glass" data-anim style="flex-direction:column;align-items:stretch">
        <div><b>${esc(t.name)}</b><div class="muted small">@${esc(t.username)} · ${esc(t.id)} · ${fmtDate(t.createdAt)}</div></div>
        <form class="inline deliver" data-trx="${esc(t.id)}">
          <div class="row-in">
            <input name="deliveryText" placeholder="Detail akun (email, password, dll)">
            <input name="deliveryLink" placeholder="Link (opsional)">
            <button class="btn small" type="submit">${ic('check')} Tandai terkirim</button>
          </div>
        </form>
      </div>`).join('') : `<div class="empty glass" data-anim>Tidak ada pesanan yang menunggu</div>`}

    <h3 class="sub" data-anim>Transaksi Terbaru</h3>
    ${adminTrx.slice(0, 8).map(t => `
      <div class="row glass" data-anim>
        <div><b>${esc(t.name)}</b><div class="muted small">@${esc(t.username)} · ${fmtDate(t.createdAt)}</div></div>
        <div class="right"><b class="neon">${rp(t.price)}</b>${statusBadge(t.status)}</div>
      </div>`).join('') || `<div class="empty glass" data-anim>Belum ada transaksi</div>`}`;
}

function panelForm(p){
  const c = p.panelConfig || { base: 3000, step: 1000, unlimited: 25000 };
  return `
    <form class="inline panelform" data-panel="${esc(p.id)}" style="width:100%">
      <div class="linkinfo">Harga RAM = harga 1 GB + tambahan per GB × (RAM − 1). Contoh: 1 GB Rp3.000 dan tambahan Rp1.000, maka 4 GB = Rp3.000 + 3 × Rp1.000 = Rp6.000.</div>
      <div class="ram-admin">
        <label class="field">Harga 1 GB (Rp)<input type="number" min="0" name="base" value="${Number(c.base)}"></label>
        <label class="field">Tambahan per GB (Rp)<input type="number" min="0" name="step" value="${Number(c.step)}"></label>
        <label class="field">Harga Unlimited (Rp)<input type="number" min="0" name="unlimited" value="${Number(c.unlimited)}"></label>
      </div>
      <div class="row-in"><button class="btn small" type="submit">Simpan harga RAM</button></div>
    </form>`;
}

function viewKelola(){
  const cats = categories().filter(c => c !== 'Semua');
  const countOf = c => adminProducts.filter(p => p.cat === c).length;
  const catOptions = sel => cats.length
    ? cats.map(c => `<option value="${esc(c)}" ${c === sel ? 'selected' : ''}>${esc(c)}</option>`).join('')
    : '<option value="">Belum ada kategori</option>';
  return `
    <h2 class="title" data-anim>Kelola Produk</h2>
    <p class="muted small" data-anim>Atur kategori, harga, stok, foto, jenis produk, dan daftar link. Setiap pembeli mendapat satu link yang berbeda.</p>

    <h3 class="sub" data-anim>Kategori (${cats.length})</h3>
    <form id="catForm" class="glass inline" data-anim style="padding:14px;margin-top:8px">
      <div class="row-in">
        <input name="name" maxlength="30" placeholder="Nama kategori baru" required>
        <button class="btn small" type="submit">${ic('plus')} Tambah kategori</button>
      </div>
    </form>
    <div class="glass catlist" data-anim>
      ${cats.length ? cats.map(c => `
        <div class="catrow">
          <span><b>${esc(c)}</b> <small class="muted">· ${countOf(c)} produk</small></span>
          <button class="icon-btn danger" data-act="catdel" data-c="${esc(c)}" title="Hapus kategori">${ic('trash')}</button>
        </div>`).join('') : '<div class="muted small">Belum ada kategori.</div>'}
    </div>

    <h3 class="sub" data-anim>Daftar Produk</h3>
    <p class="muted small" data-anim>Tombol ★ Populer menaruh produk di slider "Produk Populer" yang bergerak pelan di atas katalog (${adminProducts.filter(p => p.popular).length} produk saat ini).</p>
    ${adminProducts.map(p => {
      const left = (p.links || []).length;
      return `
      <div class="row glass manage" data-anim>
        <div class="mi">
          <span class="mthumb">${thumb(p)}</span>
          <div><b>${esc(p.name)}</b><div class="muted small">${esc(p.cat)} · ${p.type === 'panel' ? 'Panel Pterodactyl' : (p.type === 'account' ? 'Akun premium' : 'File / aplikasi')}</div></div>
        </div>
        <div class="mctl">
          <label class="photo-btn">${ic('image')} Foto<input type="file" accept="image/*" data-photo="${esc(p.id)}"></label>
          ${p.type === 'panel' ? '' : `<input type="number" min="0" value="${Number(p.price)}" data-price="${esc(p.id)}" aria-label="Harga ${esc(p.name)}">`}
        <select data-type="${esc(p.id)}" aria-label="Jenis ${esc(p.name)}" title="Jenis produk">
          <option value="file" ${p.type === 'file' ? 'selected' : ''}>File / aplikasi</option>
          <option value="account" ${p.type === 'account' ? 'selected' : ''}>Akun premium</option>
          <option value="panel" ${p.type === 'panel' ? 'selected' : ''}>Panel Pterodactyl</option>
        </select>
          <select data-billing="${esc(p.id)}" aria-label="Sistem harga ${esc(p.name)}" title="Sekali bayar atau bulanan">
            <option value="once" ${p.billing !== 'monthly' ? 'selected' : ''}>Sekali bayar</option>
            <option value="monthly" ${p.billing === 'monthly' ? 'selected' : ''}>Bulanan</option>
          </select>
          <select data-cat="${esc(p.id)}" aria-label="Kategori ${esc(p.name)}">${catOptions(p.cat)}</select>
          <button class="badge-btn ${p.popular ? 'pop-on' : 'pop-off'}" data-act="popular" data-p="${esc(p.id)}" title="Tampilkan di slider Produk Populer">${p.popular ? '★ Populer' : '☆ Populer'}</button>
          <input class="stock-input" type="text" value="${esc(stockInputValue(p))}" data-stock="${esc(p.id)}" placeholder="10 / unlimited" title="Angka stok atau ketik unlimited" aria-label="Stok ${esc(p.name)}">
          <button class="icon-btn danger" data-act="del" data-p="${esc(p.id)}" title="Hapus produk">${ic('trash')}</button>
        </div>
        ${p.type === 'panel' ? panelForm(p) : ''}
        ${p.type === 'file' ? `
        <form class="inline linkform" data-link="${esc(p.id)}" style="width:100%">
          <div class="linkinfo">${left ? `Link tersisa: <b>${left}</b>. Setiap pembelian mengambil satu link, lalu link itu dihapus dari daftar.` : 'Link habis. Pembelian berikutnya menunggu pengiriman manual dari admin.'}</div>
          <textarea name="links" rows="3" placeholder="Satu link per baris, diawali https://">${esc((p.links || []).join('\n'))}</textarea>
          <div class="row-in"><button class="btn small" type="submit">Simpan link</button></div>
        </form>` : ''}
      </div>`;
    }).join('')}

    <h3 class="sub" data-anim>Tambah Produk Baru</h3>
    <form id="addForm" class="glass addform form" data-anim style="margin-top:8px">
      <div class="grid2">
        <label class="field">Foto produk (dari galeri)
          <span class="preview" id="imgPreview">Ketuk untuk pilih foto
            <input type="file" accept="image/*" id="imgInput" style="display:none">
          </span>
        </label>
        <div style="display:flex;flex-direction:column;gap:12px">
          <label class="field">Nama produk<input name="name" required></label>
          <label class="field">Kategori<select name="cat" required>${catOptions('')}</select></label>
        </div>
        <label class="field">Harga (Rp)<input name="price" type="number" min="0" placeholder="Panel: diatur per paket RAM"></label>
        <label class="field">Sistem harga<select name="billing">
          <option value="once">Sekali bayar</option>
          <option value="monthly">Bulanan (/bulan)</option>
        </select></label>
        <label class="field">Jenis produk<select name="type">
          <option value="file">File / aplikasi (link otomatis)</option>
          <option value="account">Akun premium (admin kirim manual)</option>
          <option value="panel">Panel Pterodactyl (pilih RAM 1–10 GB & Unlimited)</option>
        </select></label>
        <label class="field">Daftar link (untuk file/aplikasi, satu per baris)<textarea name="links" rows="3" placeholder="https://link-1.com"></textarea></label>
        <label class="field">Produk populer<select name="popular"><option value="0">Tidak</option><option value="1">Ya, tampil di slider</option></select></label>
        <label class="field">Stok (angka atau unlimited)<input name="stock" type="text" value="10" placeholder="10 atau unlimited" required></label>
        <label class="field">Ikon cadangan (jika tanpa foto)<select name="icon">
          ${['bot','code','gem','film','palette','wallet','phone','shield','server','headphones','package'].map(k => `<option value="${k}">${k}</option>`).join('')}
        </select></label>
      </div>
      <label class="field">Deskripsi<textarea name="desc" rows="2"></textarea></label>
      <button class="btn full" type="submit">${ic('plus')} Tambah Produk</button>
    </form>`;
}

/* ============ ACTIONS ============ */
async function afterLogin(){
  const next = pending;
  pending = null;
  await refresh();
  toast(`Selamat datang, ${S.me.name}`);
  if(next) go(next.r, next.p); else go('home');
}

async function handleAuth(fd){
  try{
    const path = authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
    const data = await api(path, {method:'POST', body: fd});
    setToken(data.token);
    authErr = '';
    await afterLogin();
  }catch(e){
    authErr = e.message;
    render();
  }
}

async function logout(){
  try{ await api('/api/auth/logout', {method:'POST'}); }catch(e){}
  setToken(null);
  S.me = null; S.transactions = []; S.topups = [];
  pendingTopup = null;
  toast('Berhasil keluar');
  go('home');
}

async function buy(id, ram){
  try{
    const r = await api('/api/purchase', {method:'POST', body:{productId:id, ram: ram || null}});
    await refresh();
    if(r.transaction.deliveryLink){
      toast('Pembelian sukses, produk sudah dikirim');
    } else {
      toast('Pesanan dibuat, admin akan mengirim akun');
    }
    go('riwayat');
  }catch(e){
    toast(e.message);
    if(e.message.includes('Saldo')) go('topup');
  }
}

function startTopup(amount){
  pendingTopup = { amount, method: null };
  render();
  scrollTop();
}
/* Langkah 2 → 3: buat tagihan top up di server (nominal unik), lalu tampilkan instruksi */
async function createTopupFor(method){
  if(!pendingTopup) return;
  try{
    const r = await api('/api/topup', {method:'POST', body:{amount: pendingTopup.amount, method}});
    pendingTopup = { ...r, method };
    await refresh();
    render();
  }catch(e){
    toast(e.message);
  }
}
/* Cek status top up tanpa mengirim ulang apa pun */
async function checkTopup(){
  if(!pendingTopup) return;
  await refresh();
  const t = S.topups.find(x => x.externalId === pendingTopup.externalId);
  if(t && t.status === 'success'){
    pendingTopup = null;
    toast('Top up berhasil, saldo sudah masuk');
    return render();
  }
  if(t && t.status === 'failed'){
    pendingTopup = null;
    toast('Top up ditolak. Hubungi admin jika ada kendala.');
    return render();
  }
  toast('Belum terdeteksi. Pastikan nominal sama persis, lalu coba lagi beberapa saat.');
  render();
}
async function copyText(text){
  try{
    if(navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
    else {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove();
    }
    toast('Nomor disalin');
  }catch(e){ toast('Gagal menyalin nomor'); }
}

function openGooglePicker(){
  if(window.google?.accounts?.id) return google.accounts.id.prompt();
  toast('Login Google belum aktif. Isi GOOGLE_CLIENT_ID di .env');
}

function initGoogle(){
  const id = S.config.googleClientId;
  if(!id) return;
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client';
  s.async = true;
  s.onload = () => {
    google.accounts.id.initialize({
      client_id: id,
      callback: async resp => {
        try{
          const data = await api('/api/auth/google', {method:'POST', body:{credential: resp.credential}});
          setToken(data.token);
          await afterLogin();
        }catch(e){ toast(e.message); }
      }
    });
  };
  document.head.appendChild(s);
}

/* ============ EVENTS ============ */
document.addEventListener('click', async e => {
  const actEl = e.target.closest('[data-act]');
  if(actEl){
    const a = actEl.dataset.act, id = actEl.dataset.p;
    try{
      if(a === 'pick-panel') return go('detail', actEl.dataset.p);
      if(a === 'buy') return buy(id, actEl.dataset.ram);
      if(a === 'pick-ram'){ ramPick[actEl.dataset.p] = actEl.dataset.ram; return render(); }
      if(a === 'google') return openGooglePicker();
      if(a === 'logout') return logout();
      if(a === 'cat'){ category = actEl.dataset.c; return render(); }
      if(a === 'authmode'){ authMode = actEl.dataset.m; authErr = ''; return render(); }
      if(a === 'preset'){ const i = $('#topupAmt'); if(i) i.value = actEl.dataset.v; return; }
      if(a === 'check-topup') return checkTopup();
      if(a === 'cancel-qris'){ pendingTopup = null; return render(); }
      if(a === 'back-method'){ if(pendingTopup) pendingTopup.method = null; return render(); }
      if(a === 'pick-method') return createTopupFor(actEl.dataset.m);
      if(a === 'copy-number') return copyText(actEl.dataset.n || '');
      if(a === 'approve-topup'){
        await api('/api/admin/topups/' + encodeURIComponent(actEl.dataset.id) + '/approve', {method:'POST'});
        toast('Top up disetujui, saldo user ditambahkan');
        return reload();
      }
      if(a === 'reject-topup'){
        await api('/api/admin/topups/' + encodeURIComponent(actEl.dataset.id) + '/reject', {method:'POST'});
        toast('Top up ditolak');
        return reload();
      }
      if(a === 'theme'){
        localStorage.setItem('dams_theme', theme() === 'dark' ? 'light' : 'dark');
        motionPop($('#themeBtn'));
        return render();
      }
      if(a === 'popular'){
        const p = adminProducts.find(x => x.id === id);
        await api('/api/admin/products/' + id, {method:'PATCH', body:{popular: !p.popular}});
        toast(p.popular ? `${p.name} dihapus dari populer` : `${p.name} masuk produk populer`);
        return reload();
      }
      if(a === 'catdel'){
        await api('/api/admin/categories/' + encodeURIComponent(actEl.dataset.c), {method:'DELETE'});
        toast('Kategori dihapus');
        await reload(); return;
      }
      if(a === 'avatar-del'){
        await api('/api/me/avatar', {method:'PATCH', body:{img: null}});
        await refresh();
        toast('Foto profil dihapus');
        return render();
      }
      if(a === 'del'){
        await api('/api/admin/products/' + id, {method:'DELETE'});
        toast('Produk dihapus');
        return reload();
      }
    }catch(err){ toast(err.message); }
    return;
  }
  const goEl = e.target.closest('[data-go]');
  if(goEl) go(goEl.dataset.go, goEl.dataset.p ?? null);
});

document.addEventListener('change', async e => {
  const t = e.target;
  try{
    if(t.id === 'imgInput'){
      readImage(t.files[0], dataUrl => {
        window.__pendingImg = dataUrl;
        $('#imgPreview').innerHTML = `<img src="${dataUrl}" alt="Pratinjau">`;
      });
      return;
    }
    if(t.hasAttribute('data-avatar')){
      readImage(t.files[0], async dataUrl => {
        try{
          await api('/api/me/avatar', {method:'PATCH', body:{img: dataUrl}});
          await refresh();
          toast('Foto profil diperbarui');
          render();
        }catch(err){ toast(err.message); }
      }, 192);
      return;
    }
    if(t.hasAttribute('data-cat')){
      await api('/api/admin/products/' + t.dataset.cat, {method:'PATCH', body:{cat: t.value}});
      toast('Kategori produk diperbarui');
      await reload(); return;
    }
    if(t.hasAttribute('data-type')){
      const type = ['file','account','panel'].includes(t.value) ? t.value : 'file';
      await api('/api/admin/products/' + t.dataset.type, {method:'PATCH', body:{type}});
      toast('Jenis produk diubah: ' + t.options[t.selectedIndex].text);
      return reload();
    }
    if(t.hasAttribute('data-billing')){
      const billing = t.value === 'monthly' ? 'monthly' : 'once';
      await api('/api/admin/products/' + t.dataset.billing, {method:'PATCH', body:{billing}});
      toast(billing === 'monthly' ? 'Harga diset bulanan' : 'Harga diset sekali bayar');
      await reload(); return;
    }
    if(t.dataset.photo){
      readImage(t.files[0], async dataUrl => {
        await api('/api/admin/products/' + t.dataset.photo, {method:'PATCH', body:{img: dataUrl}});
        toast('Foto produk diperbarui');
        reload();
      });
      return;
    }
    if(t.dataset.price){
      const v = Math.max(0, parseInt(t.value, 10) || 0);
      await api('/api/admin/products/' + t.dataset.price, {method:'PATCH', body:{price: v}});
      t.value = v;
      toast('Harga diperbarui');
      await refresh();
      adminProducts = (await api('/api/admin/products')).products;
    }
    if(t.dataset.stock){
      const raw = String(t.value || '').trim().toLowerCase();
      let stock;
      if(raw === 'unlimited' || raw === 'tanpa batas' || raw === '∞' || raw === 'inf') stock = 'unlimited';
      else {
        const n = parseInt(raw, 10);
        if(isNaN(n) || n < 0){ toast('Stok harus angka ≥ 0 atau "unlimited"'); t.value = stockInputValue(adminProducts.find(x => x.id === t.dataset.stock) || {}); return; }
        stock = n;
      }
      await api('/api/admin/products/' + t.dataset.stock, {method:'PATCH', body:{stock}});
      t.value = stock === 'unlimited' ? 'unlimited' : String(stock);
      toast(`Stok diperbarui: ${stock === 'unlimited' ? 'Tanpa Batas' : stock}`);
      await reload();
    }
  }catch(err){ toast(err.message); }
});

document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  const fd = Object.fromEntries(new FormData(f));
  try{
    if(f.id === 'authForm') return handleAuth(fd);
    if(f.id === 'topupForm'){
      const amount = parseInt(fd.amount, 10);
      return startTopup(amount);
    }
    if(f.id === 'profileForm'){
      if(fd.newPassword && fd.newPassword !== fd.confirmPassword){ toast('Konfirmasi password tidak sama'); return; }
      const body = {name: fd.name, username: fd.username};
      if(!f.elements.email.readOnly) body.email = fd.email;
      if(fd.newPassword){ body.newPassword = fd.newPassword; body.currentPassword = fd.currentPassword || ''; }
      await api('/api/me/profile', {method:'PATCH', body});
      await refresh();
      toast('Profil berhasil diperbarui');
      return render();
    }
    if(f.id === 'catForm'){
      await api('/api/admin/categories', {method:'POST', body:{name: fd.name}});
      toast('Kategori ditambahkan');
      await reload(); return;
    }
    if(f.id === 'addForm'){
      const raw = String(fd.stock || '').trim().toLowerCase();
      let stock;
      if(raw === 'unlimited' || raw === 'tanpa batas' || raw === '∞' || raw === 'inf') stock = 'unlimited';
      else {
        const n = parseInt(raw, 10);
        if(isNaN(n) || n < 0){ toast('Stok harus angka ≥ 0 atau "unlimited"'); return; }
        stock = n;
      }
      await api('/api/admin/products', {method:'POST', body:{
        name: fd.name, cat: fd.cat, price: fd.price || 0, stock,
        billing: fd.billing === 'monthly' ? 'monthly' : 'once',
        popular: fd.popular === '1',
        icon: fd.icon, type: fd.type, links: fd.links || '', desc: fd.desc || '',
        img: window.__pendingImg || null
      }});
      window.__pendingImg = null;
      toast('Produk ditambahkan');
      return reload();
    }
    if(f.classList.contains('panelform')){
      await api('/api/admin/products/' + f.dataset.panel, {method:'PATCH', body:{panelConfig:{
        base: Number(fd.base), step: Number(fd.step), unlimited: Number(fd.unlimited)
      }}});
      toast('Harga RAM disimpan');
      return reload();
    }
    if(f.classList.contains('linkform')){
      await api('/api/admin/products/' + f.dataset.link, {method:'PATCH', body:{links: fd.links || ''}});
      toast('Daftar link disimpan');
      return reload();
    }
    if(f.classList.contains('deliver')){
      await api('/api/admin/transactions/' + f.dataset.trx + '/deliver', {method:'POST', body:fd});
      toast('Pesanan ditandai terkirim');
      return reload();
    }
  }catch(err){ toast(err.message); }
});

$('#search').addEventListener('input', e => {
  query = e.target.value;
  if(query.trim() && category !== 'Semua'){
    category = 'Semua';
    document.querySelectorAll('.chips .chip').forEach(b => b.classList.toggle('on', b.dataset.c === 'Semua'));
  }
  if(route === 'home' || route === 'produk'){
    const g = $('#grid');
    const pop = $('#pop');
    if(pop) pop.style.display = query.trim() ? 'none' : '';
    if(g) g.innerHTML = gridHTML();
    else go('produk', null, {silentScroll:true});
  } else if(query){
    route = 'produk';
    render();
    $('#search').focus();
  }
});

/* ============ INIT ============ */
(async function init(){
  initSmooth();
  const params = new URLSearchParams(location.search);
  try{ await refresh(); }catch(e){ toast('Gagal memuat data: ' + e.message); }
  try{ if(isAdmin()) await loadAdmin(); }catch(e){}
  if(params.get('topup')){
    toast('Pembayaran diterima. Saldo akan masuk setelah dikonfirmasi.');
    history.replaceState({}, '', '/');
    setTimeout(() => refresh().then(render), 3000);
  }
  initGoogle();
  runSplash();
  render();
})();
