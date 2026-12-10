require('dotenv').config();
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');

const env = process.env;
const PORT = process.env.PORT || 3000;
const STORE_NAME = env.STORE_NAME || 'DAMSSTORE';
const DB_FILE = path.join(__dirname, 'data', 'db.json');
const AVATAR_MAX_CHARS = 400000; /* ±300 KB setelah base64 */
const NOTIF_SECRET = env.NOTIF_SECRET || ''; /* rahasia endpoint notifikasi uang masuk dari HP owner */
const TOPUP_WINDOW_MS = 60 * 60 * 1000;       /* top up manual berlaku 60 menit */
const TOPUP_METHOD_LABEL = { qris: 'QRIS', dana: 'DANA', gopay: 'GoPay', ovo: 'OVO', shopeepay: 'ShopeePay', linkaja: 'LinkAja' };

/* ================= DATABASE (file JSON sederhana) ================= */
function seedProducts() {
  return [
    { id: 'p1', name: 'Panel Bot WhatsApp', cat: 'Bot WA', price: 45000, stock: 10, inStock: true, icon: 'bot', img: null, type: 'file', links: [], desc: 'Panel bot WhatsApp siap pakai, instan dan otomatis.', popular: true },
    { id: 'p2', name: 'Script Premium Web', cat: 'Script', price: 120000, stock: 10, inStock: true, icon: 'code', img: null, type: 'file', links: [], desc: 'Script website premium lengkap dengan dokumentasi.', popular: true },
    { id: 'p3', name: 'Top Up Diamond 100', cat: 'Top Up Game', price: 20000, stock: 10, inStock: true, icon: 'gem', img: null, type: 'account', links: [], desc: 'Top up diamond game favoritmu, proses cepat.' },
    { id: 'p4', name: 'Akun Netflix Premium', cat: 'Akun Premium', price: 35000, stock: 0, inStock: false, icon: 'film', img: null, type: 'account', links: [], desc: 'Akun Netflix Premium 1 bulan dengan garansi aktif.' },
    { id: 'p5', name: 'Canva Pro 1 Bulan', cat: 'Akun Premium', price: 15000, stock: 10, inStock: true, icon: 'palette', img: null, type: 'account', links: [], desc: 'Akses penuh fitur Canva Pro selama 30 hari.', popular: true }
  ];
}

/* ================= PANEL PTERODACTYL (harga 1 GB + tambahan per GB) ================= */
/* Harga RAM n GB = base + step × (n − 1). Unlimited punya harga sendiri. RAM 1–10 GB. */
const PANEL_MAX_GB = 10;
const DEFAULT_PANEL_CONFIG = { base: 3000, step: 1000, unlimited: 25000 };

function normalizePanelConfig(input) {
  const src = input || {};
  const labels = { base: 'harga 1 GB', step: 'tambahan per GB', unlimited: 'harga Unlimited' };
  const out = {};
  for (const k of Object.keys(labels)) {
    const v = parseInt(src[k], 10);
    if (isNaN(v) || v < 0) throw new Error(`Nilai ${labels[k]} tidak valid`);
    out[k] = v;
  }
  return out;
}

function panelConfigFromLegacy(plans) {
  if (!Array.isArray(plans)) return { ...DEFAULT_PANEL_CONFIG };
  const price = ram => {
    const hit = plans.find(pl => String(pl.ram) === String(ram));
    return hit && !isNaN(Number(hit.price)) ? Math.max(0, Number(hit.price)) : null;
  };
  const base = price(1) ?? DEFAULT_PANEL_CONFIG.base;
  const second = price(2);
  const step = second !== null ? Math.max(0, second - base) : DEFAULT_PANEL_CONFIG.step;
  const unlimited = price('unlimited') ?? DEFAULT_PANEL_CONFIG.unlimited;
  return { base, step, unlimited };
}

/* ram: angka 1–10 atau "unlimited". Mengembalikan null kalau tidak valid. */
function parsePanelRam(v) {
  const s = String(v ?? '').trim().toLowerCase();
  if (s === 'unlimited') return 'unlimited';
  const n = Number(s);
  if (Number.isInteger(n) && n >= 1 && n <= PANEL_MAX_GB) return n;
  return null;
}

function panelPriceFor(cfg, ram) {
  if (ram === 'unlimited') return cfg.unlimited;
  return cfg.base + cfg.step * (ram - 1);
}

function panelLabel(ram) {
  return ram === 'unlimited' ? 'Unlimited' : `${ram} GB`;
}

/* Harga termurah produk (ditampilkan sebagai "mulai") */
function panelMinPrice(cfg) {
  return Math.min(cfg.base, cfg.unlimited);
}

function loadDb() {
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) { return null; }
}
const db = loadDb() || { users: {}, sessions: {}, products: seedProducts(), categories: [], topups: [], transactions: [] };

/* Migrasi data lama: customLink (satu link) menjadi links (daftar link), kategori, dan stok numerik */
function migrateDb() {
  if (!Array.isArray(db.categories)) db.categories = [];
  for (const p of db.products) {
    if (!Array.isArray(p.links)) p.links = p.customLink ? [String(p.customLink)] : [];
    delete p.customLink;
    if (p.cat && !db.categories.includes(p.cat)) db.categories.push(p.cat);
    p.popular = !!p.popular;
    if (p.billing !== 'monthly') p.billing = 'once';
    /* Migrasi stok lama → field stock */
    if (p.stock === undefined) {
      if (p.unlimited === true) { p.stock = 'unlimited'; p.inStock = true; }
      else if (p.inStock === false) { p.stock = 0; }
      else { p.stock = 10; p.inStock = true; }
    } else if (p.stock === 'unlimited') {
      p.unlimited = true; p.inStock = true;
    } else {
      p.stock = Math.max(0, parseInt(p.stock, 10) || 0);
      p.unlimited = false;
      p.inStock = p.stock > 0;
    }
  }
  for (const p of db.products) {
    if (p.type === 'panel') {
      if (!p.panelConfig) p.panelConfig = panelConfigFromLegacy(p.panelPlans);
      delete p.panelPlans;
      p.price = panelMinPrice(p.panelConfig);
    }
  }
  for (const u of Object.values(db.users)) {
    if (u.provider === 'google' && !u.googleEmail) u.googleEmail = u.email;
  }
}
migrateDb();

function saveDb() {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_FILE);
}

/* ================= PASSWORD ================= */
function hashPw(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  return salt + ':' + crypto.scryptSync(pw, salt, 64).toString('hex');
}
function checkPw(pw, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, h] = stored.split(':');
  const t = crypto.scryptSync(String(pw), salt, 64);
  const b = Buffer.from(h, 'hex');
  return b.length === t.length && crypto.timingSafeEqual(b, t);
}

/* Akun admin dibuat dari .env. Jika password di .env berubah (dan admin belum mengganti password
   lewat Edit Profil), hash di database ikut disamakan supaya login admin selalu sesuai .env. */
(function seedAdmin() {
  const username = (env.ADMIN_USERNAME || 'admin').toLowerCase();
  const pw = env.ADMIN_PASSWORD || 'ganti-password-ini';
  let admin = Object.values(db.users).find(u => u.seedAdmin) || db.users[username];
  /* ADMIN_USERNAME di .env berubah: pindahkan akun admin awal ke username baru (sesi & riwayat ikut pindah) */
  if (admin && admin.username !== username && !db.users[username]) renameUser(admin.username, username);
  admin = db.users[username] || admin;
  if (!admin) {
    admin = db.users[username] = { username, name: 'Admin ' + STORE_NAME, role: 'admin', provider: 'local', balance: 0 };
  }
  admin.seedAdmin = true;
  admin.role = 'admin';
  if (!admin.pwChanged && !checkPw(pw, admin.passwordHash)) admin.passwordHash = hashPw(pw);
  saveDb();
  console.log(`[admin] login: username "${username}", password ${admin.pwChanged ? 'diganti lewat Edit Profil (ADMIN_PASSWORD di .env tidak dipakai)' : 'disinkron dari ADMIN_PASSWORD di .env'}`);
})();

/* ================= TELEGRAM ================= */
const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

async function tgSend(chatId, text) {
  const token = env.TELEGRAM_BOT_TOKEN;
  if (!token || !chatId) return false;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true })
    });
    return r.ok;
  } catch (e) {
    console.error('[telegram]', e.message);
    return false;
  }
}
const notifyOwner = text => tgSend(env.TELEGRAM_OWNER_ID, text);
const notifyChannel = text => tgSend(env.TELEGRAM_CHANNEL_ID, text);

/* ================= MELDAPAY ================= */
/* Endpoint, nama field, dan header bisa disesuaikan lewat .env sesuai dokumentasi Meldapay. */
async function meldaCreatePayment({ amount, externalId, description }) {
  const key = env.MELDAPAY_API_KEY;
  if (!key) throw new Error('MELDAPAY_API_KEY belum diisi di .env');
  const base = (env.MELDAPAY_BASE_URL || 'https://meldapay.com/api').replace(/\/$/, '');
  const route = env.MELDAPAY_CREATE_PATH || '/payments';
  const r = await fetch(base + route, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`
    },
    body: JSON.stringify({
      amount,
      external_id: externalId,
      description,
      callback_url: `${env.PUBLIC_URL}/api/webhook/meldapay`,
      return_url: `${env.PUBLIC_URL}/?topup=${externalId}`
    })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.message || data.error || `Meldapay error ${r.status}`);
  const d = data.data || data;
  return {
    paymentUrl: d.payment_url || d.checkout_url || d.url,
    providerId: d.id || d.payment_id || null
  };
}

function verifyWebhookSignature(req) {
  const secret = env.MELDAPAY_WEBHOOK_SECRET;
  if (!secret || !req.rawBody) return false;
  const header = (env.MELDAPAY_SIGNATURE_HEADER || 'x-meldapay-signature').toLowerCase();
  const sig = String(req.headers[header] || '').replace(/^sha256=/, '');
  const expected = crypto.createHmac('sha256', secret).update(req.rawBody).digest('hex');
  if (sig.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

/* ================= PRODUK, KATEGORI, LINK ================= */
const LINK_RE = /^https?:\/\/\S+$/i;

/* Terima daftar link dari array atau teks (satu link per baris). Hanya http/https yang diterima. */
function parseLinks(v) {
  const list = Array.isArray(v) ? v : String(v || '').split(/\r?\n/);
  const out = [];
  for (const raw of list) {
    const l = String(raw).trim();
    if (!l) continue;
    if (!LINK_RE.test(l)) throw new Error(`Link tidak valid: ${l.slice(0, 80)}`);
    if (!out.includes(l)) out.push(l);
  }
  return out;
}

/* Link yang sudah pernah dikirim ke pembeli tidak boleh masuk lagi ke daftar */
function soldLinks(productId) {
  return new Set(db.transactions.filter(t => t.productId === productId && t.deliveryLink).map(t => t.deliveryLink));
}

/* Nama kategori yang sudah ada dipakai ulang (tidak membedakan huruf besar/kecil) */
function canonicalCat(name) {
  const hit = db.categories.find(c => c.toLowerCase() === name.toLowerCase());
  if (hit) return hit;
  db.categories.push(name);
  return name;
}

/* Link produk tidak pernah dikirim ke publik, hanya diberikan setelah transaksi */
function publicProduct(p) {
  const { links, ...rest } = p;
  return rest;
}

function handle(v) { return String(v || '').replace(/^@/, '').trim(); }

function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  const username = token && db.sessions[token];
  const user = username && db.users[username];
  if (!user) return res.status(401).json({ error: 'Silakan masuk terlebih dahulu' });
  req.user = user;
  req.token = token;
  next();
}
function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Khusus admin' });
  next();
}
function newSession(username) {
  const token = crypto.randomBytes(32).toString('hex');
  db.sessions[token] = username;
  saveDb();
  return token;
}
function publicUser(u) {
  return { username: u.username, name: u.name, email: u.email || null, role: u.role, provider: u.provider, balance: u.balance || 0, avatar: u.avatar || null, hasPassword: !!u.passwordHash };
}

/* ================= APP ================= */
const app = express();
app.set('trust proxy', 1);
app.use(express.json({
  limit: '4mb',
  verify: (req, res, buf) => { req.rawBody = buf; }
}));
app.use(express.static(path.join(__dirname, 'public'), { setHeaders: res => res.setHeader('Cache-Control', 'no-cache') }));

/* ---------- Konfigurasi & state publik ---------- */
app.get('/api/state', (req, res) => {
  let user = null;
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (token && db.sessions[token] && db.users[db.sessions[token]]) user = db.users[db.sessions[token]];

  const payments = {
    qrisImage: env.QRIS_IMAGE_URL || '/qris.jpg',
    wallets: [
      { id: 'dana', name: 'DANA', number: (env.DANA_NUMBER || '').trim() },
      { id: 'gopay', name: 'GoPay', number: (env.GOPAY_NUMBER || '').trim() },
      { id: 'ovo', name: 'OVO', number: (env.OVO_NUMBER || '').trim() },
      { id: 'shopeepay', name: 'ShopeePay', number: (env.SHOPEEPAY_NUMBER || '').trim() },
      { id: 'linkaja', name: 'LinkAja', number: (env.LINKAJA_NUMBER || '').trim() }
    ].filter(w => w.number)
  };

  res.json({
    config: {
      storeName: STORE_NAME,
      googleClientId: env.GOOGLE_CLIENT_ID || '',
      socials: {
        whatsapp: env.OWNER_WHATSAPP ? `https://wa.me/${env.OWNER_WHATSAPP.replace(/\D/g, '')}` : '',
        instagram: env.OWNER_INSTAGRAM ? `https://instagram.com/${handle(env.OWNER_INSTAGRAM)}` : '',
        telegram: env.OWNER_TELEGRAM ? `https://t.me/${handle(env.OWNER_TELEGRAM)}` : '',
        tiktok: env.OWNER_TIKTOK ? `https://www.tiktok.com/@${handle(env.OWNER_TIKTOK)}` : ''
      },
      payments
    },
    me: user ? publicUser(user) : null,
    categories: db.categories,
    products: db.products.map(publicProduct),
    transactions: user ? db.transactions.filter(t => t.username === user.username).slice().reverse() : [],
    topups: user ? db.topups.filter(t => t.username === user.username).slice().reverse() : []
  });
});

/* ---------- Auth ---------- */
app.post('/api/auth/register', (req, res) => {
  const name = String(req.body.name || '').trim();
  const username = String(req.body.username || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!name || !username || password.length < 6) return res.status(400).json({ error: 'Nama, username, dan password (min. 6 karakter) wajib diisi' });
  if (!/^[a-z0-9_.]{3,20}$/.test(username)) return res.status(400).json({ error: 'Username hanya huruf, angka, titik, atau underscore' });
  if (db.users[username]) return res.status(409).json({ error: 'Username sudah dipakai' });
  db.users[username] = { username, name, role: 'user', provider: 'local', passwordHash: hashPw(password), balance: 0 };
  const token = newSession(username);
  res.json({ token, me: publicUser(db.users[username]) });
});

app.post('/api/auth/login', (req, res) => {
  const username = String(req.body.username || '').trim().toLowerCase();
  const user = db.users[username];
  if (!user || !checkPw(req.body.password, user.passwordHash)) return res.status(401).json({ error: 'Username atau password salah' });
  res.json({ token: newSession(username), me: publicUser(user) });
});

/* Login Google: credential (ID token) dicek ke server Google, lalu dibuat sesi */
app.post('/api/auth/google', async (req, res) => {
  const credential = String(req.body.credential || '');
  if (!credential) return res.status(400).json({ error: 'Credential Google kosong' });
  try {
    const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(credential));
    const info = await r.json();
    if (!r.ok || info.aud !== env.GOOGLE_CLIENT_ID || !info.email || info.email_verified !== 'true') {
      return res.status(401).json({ error: 'Verifikasi Google gagal' });
    }
    const email = info.email.toLowerCase();
    const adminEmails = (env.ADMIN_EMAILS || '').split(',').map(s => s.trim().toLowerCase());
    let user = Object.values(db.users).find(u => u.provider === 'google' && u.googleEmail === email);
    if (!user) {
      const key = 'g_' + email;
      user = db.users[key] = { username: key, email, googleEmail: email, name: info.name || email, role: 'user', provider: 'google', balance: 0 };
    }
    user.role = adminEmails.includes(email) ? 'admin' : 'user';
    saveDb();
    res.json({ token: newSession(user.username), me: publicUser(user) });
  } catch (e) {
    res.status(502).json({ error: 'Gagal menghubungi Google' });
  }
});

app.post('/api/auth/logout', auth, (req, res) => {
  delete db.sessions[req.token];
  saveDb();
  res.json({ ok: true });
});

/* ---------- Foto profil (user dan admin) ---------- */
app.patch('/api/me/avatar', auth, (req, res) => {
  const img = req.body.img;
  if (img === null || img === '') {
    delete req.user.avatar;
  } else {
    if (typeof img !== 'string' || !/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(img)) {
      return res.status(400).json({ error: 'File harus berupa gambar (PNG, JPG, WEBP, atau GIF)' });
    }
    if (img.length > AVATAR_MAX_CHARS) return res.status(400).json({ error: 'Ukuran foto terlalu besar' });
    req.user.avatar = img;
  }
  saveDb();
  res.json({ me: publicUser(req.user) });
});

/* ---------- Edit profil: nama, username, email, password ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function renameUser(oldName, newName) {
  const u = db.users[oldName];
  delete db.users[oldName];
  u.username = newName;
  db.users[newName] = u;
  for (const t in db.sessions) if (db.sessions[t] === oldName) db.sessions[t] = newName;
  for (const t of db.transactions) if (t.username === oldName) t.username = newName;
  for (const t of db.topups) if (t.username === oldName) t.username = newName;
}

app.patch('/api/me/profile', auth, (req, res) => {
  const u = req.user;
  const b = req.body || {};
  const fail = (code, msg) => res.status(code).json({ error: msg });

  /* Validasi semua dulu, baru ubah data, supaya tidak ada perubahan setengah jalan */
  let name = u.name, email = u.email || null, newUsername = u.username;

  if ('name' in b) {
    name = String(b.name || '').trim().replace(/\s+/g, ' ');
    if (!name || name.length > 40) return fail(400, 'Nama wajib diisi (maksimal 40 karakter)');
  }
  if ('username' in b) {
    newUsername = String(b.username || '').trim().toLowerCase();
    if (!/^[a-z0-9_.]{3,20}$/.test(newUsername)) return fail(400, 'Username 3-20 karakter: huruf, angka, titik, atau underscore');
    if (newUsername !== u.username && db.users[newUsername]) return fail(409, 'Username sudah dipakai');
  }
  if ('email' in b && u.provider !== 'google') {
    email = String(b.email || '').trim().toLowerCase() || null;
    if (email && !EMAIL_RE.test(email)) return fail(400, 'Format email tidak valid');
    if (email && Object.values(db.users).some(x => x !== u && (x.email || '').toLowerCase() === email)) return fail(409, 'Email sudah dipakai akun lain');
  }
  const newPw = b.newPassword ? String(b.newPassword) : '';
  if (newPw) {
    if (newPw.length < 6) return fail(400, 'Password baru minimal 6 karakter');
    if (u.passwordHash && !checkPw(b.currentPassword || '', u.passwordHash)) return fail(401, 'Password saat ini salah');
  }

  u.name = name;
  if (u.provider !== 'google') { if (email) u.email = email; else delete u.email; }
  if (newPw) { u.passwordHash = hashPw(newPw); u.pwChanged = true; }
  if (newUsername !== u.username) renameUser(u.username, newUsername);
  saveDb();
  res.json({ me: publicUser(db.users[newUsername]) });
});

/* ---------- Topup saldo (otomatis + manual) ---------- */
/* Nominal transfer untuk DANA/e-wallet/QRIS statis dibuat unik (ditambah kode Rp1–Rp999),
   supaya notifikasi uang masuk bisa dicocokkan secara otomatis. */
function pendingPayAmounts() {
  const since = Date.now() - TOPUP_WINDOW_MS;
  return new Set(
    db.topups
      .filter(t => t.status === 'pending' && t.payAmount && Date.parse(t.createdAt) > since)
      .map(t => t.payAmount)
  );
}
function uniquePayAmount(amount) {
  const taken = pendingPayAmounts();
  for (let i = 0; i < 300; i++) {
    const candidate = amount + 1 + Math.floor(Math.random() * 999);
    if (!taken.has(candidate)) return candidate;
  }
  throw new Error('Antrian top up sedang penuh, coba lagi beberapa menit lagi');
}

app.post('/api/topup', auth, async (req, res) => {
  const amount = Math.floor(Number(req.body.amount));
  if (!(amount >= 10000 && amount <= 5000000)) return res.status(400).json({ error: 'Nominal topup antara Rp10.000 dan Rp5.000.000' });

  const method = Object.keys(TOPUP_METHOD_LABEL).includes(String(req.body.method || '').toLowerCase())
    ? String(req.body.method).toLowerCase()
    : 'qris';
  const methodLabel = TOPUP_METHOD_LABEL[method];
  const externalId = 'TOP' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(2).toString('hex').toUpperCase();

  /* QRIS dengan gateway Meldapay: dibuat tagihan otomatis, nominal pas, konfirmasi lewat webhook */
  let paymentUrl = null, providerId = null;
  if (method === 'qris' && env.MELDAPAY_API_KEY) {
    try {
      const created = await meldaCreatePayment({
        amount,
        externalId,
        description: `Topup ${STORE_NAME} @${req.user.username}`
      });
      paymentUrl = created.paymentUrl || null;
      providerId = created.providerId;
    } catch (e) {
      console.error('[meldapay] gagal membuat tagihan, pakai QRIS statis:', e.message);
    }
  }

  let payAmount;
  try {
    payAmount = paymentUrl ? amount : uniquePayAmount(amount);
  } catch (e) {
    return res.status(429).json({ error: e.message });
  }

  const topup = {
    externalId, username: req.user.username, amount, payAmount,
    status: 'pending', method, paymentUrl, providerId,
    createdAt: new Date().toISOString()
  };
  db.topups.push(topup);
  saveDb();

  notifyChannel(
    `<b>TOPUP PENDING (${methodLabel})</b>\n` +
    `Store: ${esc(STORE_NAME)}\n` +
    `User: ${esc(req.user.name)} (@${esc(req.user.username)})\n` +
    `Saldo masuk: ${rp(amount)}\n` +
    `Transfer: ${rp(payAmount)}\n` +
    `Ref: ${esc(externalId)}\n` +
    `Status: ${paymentUrl ? 'Menunggu pembayaran gateway' : (NOTIF_SECRET ? 'Menunggu notifikasi uang masuk' : 'Menunggu konfirmasi admin')}`
  );
  res.json({
    externalId, amount, payAmount, status: 'pending', method, paymentUrl,
    autoVerify: !!paymentUrl || !!NOTIF_SECRET
  });
});

/* Admin: daftar topup */
app.get('/api/admin/topups', auth, adminOnly, (req, res) => {
  res.json({ topups: db.topups.slice().reverse() });
});

/* Admin: setujui topup manual → saldo bertambah */
app.post('/api/admin/topups/:id/approve', auth, adminOnly, (req, res) => {
  const topup = db.topups.find(t => t.externalId === req.params.id);
  if (!topup) return res.status(404).json({ error: 'Topup tidak ditemukan' });
  if (topup.status === 'success') return res.json({ ok: true, duplicate: true });

  topup.status = 'success';
  topup.paidAt = new Date().toISOString();
  topup.approvedBy = req.user.username;
  const user = db.users[topup.username];
  if (user) user.balance = (user.balance || 0) + topup.amount;
  saveDb();
  notifyChannel(
    `<b>TOPUP DISETUJUI</b>\n` +
    `Store: ${esc(STORE_NAME)}\n` +
    `User: ${esc(user ? user.name : topup.username)} (@${esc(topup.username)})\n` +
    `Nominal: ${rp(topup.amount)}\n` +
    `Ref: ${esc(topup.externalId)}\n` +
    `Oleh: @${esc(req.user.username)}\n` +
    `Waktu: ${new Date(topup.paidAt).toLocaleString('id-ID')}`
  );
  res.json({ ok: true, topup });
});

/* Admin: tolak topup manual */
app.post('/api/admin/topups/:id/reject', auth, adminOnly, (req, res) => {
  const topup = db.topups.find(t => t.externalId === req.params.id);
  if (!topup) return res.status(404).json({ error: 'Topup tidak ditemukan' });
  if (topup.status === 'success') return res.status(400).json({ error: 'Topup sudah disetujui' });
  topup.status = 'failed';
  topup.rejectedAt = new Date().toISOString();
  saveDb();
  res.json({ ok: true, topup });
});

/* Webhook Meldapay (opsional, tetap didukung jika dipakai) */
app.post('/api/webhook/meldapay', async (req, res) => {
  if (!verifyWebhookSignature(req)) return res.status(401).json({ error: 'Signature tidak valid' });

  const body = req.body || {};
  const data = body.data || body;
  const externalId = data.external_id || data.reference || body.external_id;
  const status = String(data.status || body.status || body.event || '').toLowerCase();

  const topup = db.topups.find(t => t.externalId === externalId);
  if (!topup) return res.status(404).json({ error: 'Topup tidak ditemukan' });
  if (topup.status === 'success') return res.json({ ok: true, duplicate: true });

  const paid = ['paid', 'success', 'succeeded', 'settlement', 'completed', 'payment.success'].includes(status);
  const failed = ['failed', 'expired', 'cancelled', 'canceled', 'payment.failed'].includes(status);

  if (paid) {
    topup.status = 'success';
    topup.paidAt = new Date().toISOString();
    const user = db.users[topup.username];
    if (user) user.balance = (user.balance || 0) + topup.amount;
    saveDb();
    notifyChannel(
      `<b>TOPUP SUKSES</b>\n` +
      `Store: ${esc(STORE_NAME)}\n` +
      `User: ${esc(user ? user.name : topup.username)} (@${esc(topup.username)})\n` +
      `Nominal: ${rp(topup.amount)}\n` +
      `Ref: ${esc(externalId)}\n` +
      `Waktu: ${new Date(topup.paidAt).toLocaleString('id-ID')}`
    );
  } else if (failed) {
    topup.status = 'failed';
    saveDb();
  }
  res.json({ ok: true });
});

/* ---------- Auto-konfirmasi: notifikasi uang masuk dari HP owner ---------- */
/* Aplikasi otomatisasi di HP owner (mis. MacroDroid) mengirim teks notifikasi
   DANA / m-banking ke endpoint ini. Hanya dicocokkan jika ada top up pending
   dengan nominal transfer yang sama persis dalam 60 menit terakhir. */
function parseIdr(text) {
  return Number(String(text).replace(/,\d{1,2}$/, '').replace(/[.,]/g, '')) || 0;
}
function creditTopup(topup, source) {
  if (topup.status === 'success') return false;
  topup.status = 'success';
  topup.paidAt = new Date().toISOString();
  topup.confirmedBy = source;
  const user = db.users[topup.username];
  if (user) user.balance = (user.balance || 0) + topup.amount;
  saveDb();
  notifyChannel(
    `<b>TOPUP SUKSES</b>\n` +
    `Store: ${esc(STORE_NAME)}\n` +
    `User: ${esc(user ? user.name : topup.username)} (@${esc(topup.username)})\n` +
    `Saldo masuk: ${rp(topup.amount)}\n` +
    `Metode: ${esc(TOPUP_METHOD_LABEL[topup.method] || topup.method)}\n` +
    `Ref: ${esc(topup.externalId)}\n` +
    `Konfirmasi: ${source === 'notif' ? 'Otomatis (notifikasi)' : esc(source)}\n` +
    `Waktu: ${new Date(topup.paidAt).toLocaleString('id-ID')}`
  );
  return true;
}

app.post('/api/webhook/notif', (req, res) => {
  if (!NOTIF_SECRET || req.headers['x-notif-secret'] !== NOTIF_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const text = String(req.body?.text || req.body?.message || req.body?.title || '');

  /* Hanya notifikasi uang MASUK yang diproses, supaya transfer keluar tidak ikut tercocokkan */
  if (!/(masuk|diterima|menerima|received|kredit)/i.test(text)) {
    return res.json({ ok: true, matched: false, reason: 'bukan notifikasi uang masuk' });
  }

  const amounts = [...text.matchAll(/Rp\s?([\d.,]+)/gi)].map(m => parseIdr(m[1])).filter(n => n > 0);
  const since = Date.now() - TOPUP_WINDOW_MS;
  const hit = db.topups.find(t =>
    t.status === 'pending' && !t.paymentUrl && t.payAmount &&
    amounts.includes(t.payAmount) && Date.parse(t.createdAt) > since
  );
  if (!hit) return res.json({ ok: true, matched: false, reason: 'tidak ada top up yang cocok' });

  creditTopup(hit, 'notif');
  res.json({ ok: true, matched: true, externalId: hit.externalId });
});

/* ---------- Pembelian dengan saldo + pengiriman otomatis ---------- */
function productStock(p) {
  if (p.stock === 'unlimited' || p.unlimited === true) return 'unlimited';
  if (typeof p.stock === 'number' && !isNaN(p.stock)) return Math.max(0, p.stock);
  if (p.inStock === false) return 0;
  if (p.inStock === true) return 1;
  return 0;
}
function productAvailable(p) {
  const s = productStock(p);
  return s === 'unlimited' || s > 0;
}
function setProductStock(p, stock) {
  if (stock === 'unlimited') {
    p.stock = 'unlimited';
    p.unlimited = true;
    p.inStock = true;
  } else {
    const n = Math.max(0, parseInt(stock, 10) || 0);
    p.stock = n;
    p.unlimited = false;
    p.inStock = n > 0;
  }
}

app.post('/api/purchase', auth, async (req, res) => {
  const product = db.products.find(p => p.id === req.body.productId);
  if (!product) return res.status(404).json({ error: 'Produk tidak ditemukan' });
  if (!productAvailable(product)) return res.status(400).json({ error: 'Stok habis' });

  /* Panel: RAM dan harga dihitung di server dari pengaturan admin, bukan dari browser */
  let price = product.price;
  let ram = null;
  if (product.type === 'panel') {
    ram = parsePanelRam(req.body.ram);
    if (ram === null) return res.status(400).json({ error: 'Pilih RAM 1–10 GB atau Unlimited' });
    price = panelPriceFor(product.panelConfig || DEFAULT_PANEL_CONFIG, ram);
  }

  const user = req.user;
  if ((user.balance || 0) < price) return res.status(402).json({ error: 'Saldo tidak cukup, silakan top up terlebih dahulu' });

  user.balance -= price;
  /* Kurangi stok jika bukan unlimited */
  const cur = productStock(product);
  if (cur !== 'unlimited') setProductStock(product, cur - 1);

  const isFile = product.type === 'file';
  /* Setiap pembelian mengambil satu link dari daftar, jadi tiap pembeli mendapat link yang berbeda */
  const link = isFile ? (product.links.shift() || null) : null;
  const delivered = !!link;
  const itemName = ram !== null ? `${product.name} (${panelLabel(ram)})` : product.name;

  const trx = {
    id: 'TRX' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(2).toString('hex').toUpperCase(),
    username: user.username,
    productId: product.id,
    name: itemName,
    price,
    ram,
    type: product.type,
    status: delivered ? 'Berhasil' : 'Menunggu admin',
    deliveryLink: link,
    deliveryText: null,
    createdAt: new Date().toISOString()
  };
  db.transactions.push(trx);
  saveDb();

  if (!delivered) {
    const title = product.type === 'panel'
      ? 'PESANAN PANEL BARU'
      : (isFile ? 'PESANAN MENUNGGU LINK' : 'PESANAN AKUN PREMIUM BARU');
    const hint = product.type === 'panel'
      ? `Buat server panel sesuai RAM, lalu kirim data login lewat menu Pesanan Menunggu Pengiriman di Dashboard.`
      : (isFile
        ? `Link untuk produk ini sudah habis. Tambahkan link di menu Kelola, lalu kirim manual lewat menu Pesanan Menunggu Pengiriman di Dashboard.`
        : `Kirim akun ke pembeli lewat menu Pesanan Menunggu Pengiriman di Dashboard.`);
    notifyOwner(
      `<b>${title}</b>\n` +
      `Produk: ${esc(itemName)}\n` +
      `Pembeli: ${esc(user.name)} (@${esc(user.username)})\n` +
      `Harga: ${rp(price)}\n` +
      `ID Transaksi: ${esc(trx.id)}\n` +
      hint
    );
  }
  notifyChannel(
    `<b>TRANSAKSI SUKSES</b>\n` +
    `Store: ${esc(STORE_NAME)}\n` +
    `Produk: ${esc(itemName)}\n` +
    `Harga: ${rp(price)}\n` +
    `Status: ${delivered ? 'Terkirim otomatis' : 'Menunggu pengiriman admin'}\n` +
    `ID: ${esc(trx.id)}`
  );

  res.json({ transaction: trx, balance: user.balance });
});

/* ---------- Admin: kategori ---------- */
app.post('/api/admin/categories', auth, adminOnly, (req, res) => {
  const name = String(req.body.name || '').trim().replace(/\s+/g, ' ');
  if (!name) return res.status(400).json({ error: 'Nama kategori wajib diisi' });
  if (name.length > 30) return res.status(400).json({ error: 'Nama kategori maksimal 30 karakter' });
  if (name.toLowerCase() === 'semua') return res.status(400).json({ error: '"Semua" dipakai untuk menampilkan semua produk, pilih nama lain' });
  if (db.categories.some(c => c.toLowerCase() === name.toLowerCase())) return res.status(409).json({ error: 'Kategori sudah ada' });
  db.categories.push(name);
  saveDb();
  res.json({ categories: db.categories });
});

app.delete('/api/admin/categories/:name', auth, adminOnly, (req, res) => {
  const name = req.params.name;
  if (!db.categories.includes(name)) return res.status(404).json({ error: 'Kategori tidak ditemukan' });
  const used = db.products.filter(p => p.cat === name).length;
  if (used) return res.status(409).json({ error: `Kategori masih dipakai ${used} produk. Pindahkan produknya ke kategori lain dulu.` });
  db.categories = db.categories.filter(c => c !== name);
  saveDb();
  res.json({ categories: db.categories });
});

/* ---------- Admin: produk ---------- */
app.get('/api/admin/products', auth, adminOnly, (req, res) => res.json({ products: db.products }));

app.post('/api/admin/products', auth, adminOnly, (req, res) => {
  const b = req.body;
  const type = b.type === 'account' ? 'account' : (b.type === 'panel' ? 'panel' : 'file');
  const isPanel = type === 'panel';
  const priceInput = parseInt(b.price, 10);
  const name = String(b.name || '').trim();
  const cat = String(b.cat || '').trim();
  if (!name || !cat || (!isPanel && isNaN(priceInput))) return res.status(400).json({ error: 'Nama, kategori, dan harga wajib diisi' });
  if (cat.toLowerCase() === 'semua') return res.status(400).json({ error: 'Kategori "Semua" tidak bisa dipakai untuk produk' });

  let links = [], panelConfig = null;
  try {
    if (isPanel) panelConfig = normalizePanelConfig(b.panelConfig || DEFAULT_PANEL_CONFIG);
    else links = parseLinks(b.links ?? b.customLink);
  } catch (e) { return res.status(400).json({ error: e.message }); }

  const p = {
    id: 'p' + Date.now().toString(36),
    name, cat: canonicalCat(cat),
    price: isPanel ? panelMinPrice(panelConfig) : Math.max(0, priceInput),
    billing: b.billing === 'monthly' ? 'monthly' : 'once',
    popular: b.popular === true, icon: b.icon || 'package', img: b.img || null,
    type,
    links,
    desc: String(b.desc || '').trim() || '-'
  };
  if (isPanel) p.panelConfig = panelConfig;
  /* stock: angka atau "unlimited" */
  if ('stock' in b) setProductStock(p, b.stock);
  else if (b.unlimited === true || b.stock === 'unlimited') setProductStock(p, 'unlimited');
  else if (b.inStock === false) setProductStock(p, 0);
  else setProductStock(p, typeof b.stock === 'number' ? b.stock : 10);
  db.products.push(p);
  saveDb();
  res.json({ product: p });
});

app.patch('/api/admin/products/:id', auth, adminOnly, (req, res) => {
  const p = db.products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Produk tidak ditemukan' });

  /* Validasi dulu supaya tidak ada perubahan setengah jalan */
  let cat = null, links = null;
  if ('cat' in req.body) {
    cat = String(req.body.cat || '').trim();
    if (!cat || cat.toLowerCase() === 'semua') return res.status(400).json({ error: 'Kategori tidak valid' });
  }
  if ('links' in req.body) {
    try { links = parseLinks(req.body.links); } catch (e) { return res.status(400).json({ error: e.message }); }
  }

  let panelConfig = null;
  if ('panelConfig' in req.body) {
    try { panelConfig = normalizePanelConfig(req.body.panelConfig); } catch (e) { return res.status(400).json({ error: e.message }); }
  }

  const allowed = ['name', 'price', 'popular', 'icon', 'img', 'type', 'desc', 'billing'];
  for (const k of allowed) if (k in req.body) p[k] = req.body[k];
  if (cat !== null) p.cat = canonicalCat(cat);
  if (links !== null) {
    const sold = soldLinks(p.id);
    p.links = links.filter(l => !sold.has(l));
  }
  if ('stock' in req.body) setProductStock(p, req.body.stock);
  else if ('unlimited' in req.body || 'inStock' in req.body) {
    if (req.body.unlimited === true) setProductStock(p, 'unlimited');
    else if (req.body.inStock === false) setProductStock(p, 0);
    else if (req.body.inStock === true && productStock(p) === 0) setProductStock(p, 1);
  }
  p.price = Math.max(0, parseInt(p.price, 10) || 0);
  p.popular = !!p.popular;
  p.billing = p.billing === 'monthly' ? 'monthly' : 'once';
  if (panelConfig) p.panelConfig = panelConfig;
  if (p.type === 'panel') {
    if (!p.panelConfig) p.panelConfig = { ...DEFAULT_PANEL_CONFIG };
    p.price = panelMinPrice(p.panelConfig);
  }
  saveDb();
  res.json({ product: p });
});

app.delete('/api/admin/products/:id', auth, adminOnly, (req, res) => {
  db.products = db.products.filter(p => p.id !== req.params.id);
  saveDb();
  res.json({ ok: true });
});

/* ---------- Admin: pesanan & pengiriman manual (akun premium) ---------- */
app.get('/api/admin/transactions', auth, adminOnly, (req, res) => {
  res.json({ transactions: db.transactions.slice().reverse() });
});

app.post('/api/admin/transactions/:id/deliver', auth, adminOnly, (req, res) => {
  const trx = db.transactions.find(t => t.id === req.params.id);
  if (!trx) return res.status(404).json({ error: 'Transaksi tidak ditemukan' });
  trx.deliveryText = String(req.body.deliveryText || '').trim() || null;
  const link = String(req.body.deliveryLink || '').trim();
  if (link && !LINK_RE.test(link)) return res.status(400).json({ error: 'Link harus diawali http:// atau https://' });
  trx.deliveryLink = link || trx.deliveryLink;
  trx.status = 'Berhasil';
  saveDb();
  res.json({ transaction: trx });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Endpoint tidak ditemukan' }));

/* Alamat LAN supaya server bisa dibuka dari HP di Wi-Fi yang sama */
function lanAddresses() {
  return Object.values(os.networkInterfaces()).flat()
    .filter(i => i && !i.internal && (i.family === 'IPv4' || i.family === 4))
    .map(i => i.address);
}

app.listen(PORT, () => {
  console.log(`${STORE_NAME} berjalan di http://localhost:${PORT}`);
  for (const ip of lanAddresses()) console.log(`Buka dari HP (Wi-Fi yang sama): http://${ip}:${PORT}`);
});
