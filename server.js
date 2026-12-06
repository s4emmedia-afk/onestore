// One Store — الخادم الرئيسي (Express + PostgreSQL + Discord/Google OAuth)
import express from 'express';
import pg from 'pg';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(ROOT, 'public');
const env = process.env;
const PORT = Number(env.PORT) || 3000;
const BASE_URL = (env.BASE_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');
const IS_HTTPS = BASE_URL.startsWith('https://');
const ADMIN_TOKEN = env.ADMIN_TOKEN || '';

// ---------- الكتالوج (نفس الملف الذي تعدله في public/data/catalog.json) ----------
const catalog = JSON.parse(fs.readFileSync(path.join(PUBLIC, 'data', 'catalog.json'), 'utf8'));
const ALL = [...catalog.PRODUCTS, ...catalog.BUNDLES];

// ---------- قاعدة البيانات ----------
if (!env.DATABASE_URL) {
  console.error('خطأ: متغير DATABASE_URL غير موجود. أضفه في إعدادات Render.');
  process.exit(1);
}
const useSsl = env.PGSSL ? env.PGSSL === 'true' : /\.render\.com/.test(env.DATABASE_URL);
const pool = new pg.Pool({
  connectionString: env.DATABASE_URL,
  ssl: useSsl ? { rejectUnauthorized: false } : false,
  max: 10
});
const db = (text, params) => pool.query(text, params);

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL DEFAULT 'عميل',
  email TEXT NOT NULL DEFAULT '',
  provider TEXT NOT NULL DEFAULT '',
  avatar TEXT NOT NULL DEFAULT '',
  balance INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE TABLE IF NOT EXISTS orders (
  serial TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  status TEXT NOT NULL,
  pay TEXT NOT NULL,
  method TEXT NOT NULL,
  items JSONB NOT NULL,
  sub INTEGER NOT NULL,
  disc INTEGER NOT NULL DEFAULT 0,
  code TEXT NOT NULL DEFAULT '',
  total INTEGER NOT NULL,
  receipt TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS topups (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  amount INTEGER NOT NULL,
  method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'review',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS txns (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  amount INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS seq (
  name TEXT PRIMARY KEY,
  value INTEGER NOT NULL
);
`;

// ---------- أدوات مساعدة ----------
const rand = (n = 32) => crypto.randomBytes(n).toString('hex');
const httpErr = (status, message) => Object.assign(new Error(message), { status });
const PAY_NAMES = { wallet: 'المحفظة', card: 'بطاقة', apple: 'Apple Pay', bank: 'تحويل بنكي' };

function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach((p) => {
    const i = p.indexOf('=');
    if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim());
  });
  return out;
}
function setCookie(res, name, value, maxAge) {
  const parts = [`${name}=${encodeURIComponent(value)}`, 'Path=/', 'HttpOnly', 'SameSite=Lax'];
  if (IS_HTTPS) parts.push('Secure');
  if (maxAge !== undefined) parts.push(`Max-Age=${maxAge}`);
  res.append('Set-Cookie', parts.join('; '));
}
function safeEqual(a, b) {
  const A = Buffer.from(String(a)), B = Buffer.from(String(b));
  return A.length === B.length && crypto.timingSafeEqual(A, B);
}
function fmtDate(d) {
  const x = new Date(d);
  return x.toLocaleDateString('en-GB', { timeZone: 'Asia/Riyadh' }) + ' · ' +
    x.toLocaleTimeString('en-GB', { timeZone: 'Asia/Riyadh', hour: '2-digit', minute: '2-digit' });
}
function fmtOrder(r) {
  return {
    serial: r.serial, date: fmtDate(r.created_at), user: { name: r.user_name || 'عميل' },
    status: r.status, pay: r.pay, items: r.items, sub: r.sub, disc: r.disc, code: r.code,
    total: r.total, at: new Date(r.created_at).getTime()
  };
}
function publicUser(u) {
  return { name: u.name || 'عميل', email: u.email || '', via: u.provider || '', avatar: u.avatar || '', balance: u.balance || 0 };
}

// تسعير السلة على الخادم دائماً (لا نثق بأي سعر يرسله المتصفح)
function priceCart(items, couponCode) {
  if (!Array.isArray(items) || !items.length) throw httpErr(400, 'السلة فارغة');
  let sub = 0;
  const lines = items.map((it) => {
    const p = ALL.find((x) => x.id === it.pid);
    if (!p) throw httpErr(400, 'منتج غير موجود');
    const plan = p.plans[Number(it.plan) || 0];
    if (!plan) throw httpErr(400, 'باقة غير صحيحة');
    const q = Math.min(20, Math.max(1, Math.floor(Number(it.q) || 1)));
    const gift = it.gift && it.gift.to
      ? { to: String(it.gift.to).slice(0, 64), via: it.gift.via === 'email' ? 'email' : 'discord', msg: String(it.gift.msg || '').slice(0, 200) }
      : null;
    sub += plan[1] * q;
    return { id: p.id, name: p.name, cat: p.cat, icon: p.icon, planName: plan[0], price: plan[1], q, gift, days: plan[3] };
  });
  const pct = catalog.COUPONS[couponCode] || 0;
  const disc = pct ? Math.round(sub * pct / 100) : 0;
  return { items: lines, sub, disc, code: pct ? couponCode : '', total: sub - disc };
}

// ---------- المصادقة ----------
async function currentUser(req) {
  const tok = parseCookies(req).os_session;
  if (!tok) return null;
  const r = await db(
    `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token = $1 AND s.expires_at > now()`, [tok]);
  return r.rows[0] || null;
}
const requireUser = (req, res, next) => {
  currentUser(req).then((u) => {
    if (!u) return res.status(401).json({ error: 'سجّل دخولك أولاً' });
    req.user = u; next();
  }).catch(next);
};
const requireAdmin = (req, res, next) => {
  if (!ADMIN_TOKEN || !safeEqual(req.get('x-admin-token') || '', ADMIN_TOKEN)) {
    return res.status(401).json({ error: 'غير مصرّح' });
  }
  next();
};
async function upsertUser(id, name, email, provider, avatar) {
  await db(
    `INSERT INTO users (id, name, email, provider, avatar) VALUES ($1,$2,$3,$4,$5)
     ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, email = EXCLUDED.email, avatar = EXCLUDED.avatar`,
    [id, name, email, provider, avatar]);
}
async function startSession(res, userId) {
  const token = rand(32);
  await db(`INSERT INTO sessions (token, user_id, expires_at) VALUES ($1, $2, now() + interval '30 days')`, [token, userId]);
  setCookie(res, 'os_session', token, 60 * 60 * 24 * 30);
}

// ---------- التطبيق ----------
const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));

app.get('/healthz', (req, res) => res.send('ok'));
app.get('/api/catalog', (req, res) => res.json(catalog));

app.get('/api/me', (req, res, next) => {
  currentUser(req).then((u) => res.json({ user: u ? publicUser(u) : null })).catch(next);
});
app.post('/auth/logout', (req, res, next) => {
  const tok = parseCookies(req).os_session;
  const done = tok ? db('DELETE FROM sessions WHERE token = $1', [tok]) : Promise.resolve();
  done.then(() => { setCookie(res, 'os_session', '', 0); res.json({ ok: true }); }).catch(next);
});

// Discord OAuth2 (Authorization Code)
app.get('/auth/discord', (req, res) => {
  if (!env.DISCORD_CLIENT_ID) return res.redirect('/?login=error');
  const state = rand(16);
  setCookie(res, 'os_state', state, 600);
  const p = new URLSearchParams({
    client_id: env.DISCORD_CLIENT_ID,
    redirect_uri: `${BASE_URL}/auth/discord/callback`,
    response_type: 'code', scope: 'identify email', state
  });
  res.redirect(`https://discord.com/oauth2/authorize?${p}`);
});
app.get('/auth/discord/callback', async (req, res) => {
  try {
    const { code, state } = req.query;
    if (!code || !state || state !== parseCookies(req).os_state) throw httpErr(400, 'state');
    const tr = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: env.DISCORD_CLIENT_ID, client_secret: env.DISCORD_CLIENT_SECRET,
        grant_type: 'authorization_code', code: String(code),
        redirect_uri: `${BASE_URL}/auth/discord/callback`
      })
    });
    if (!tr.ok) throw httpErr(502, 'discord token ' + tr.status);
    const tok = await tr.json();
    const ur = await fetch('https://discord.com/api/users/@me', { headers: { Authorization: `Bearer ${tok.access_token}` } });
    if (!ur.ok) throw httpErr(502, 'discord user');
    const u = await ur.json();
    const avatar = u.avatar ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png` : '';
    const id = `discord:${u.id}`;
    await upsertUser(id, u.global_name || u.username, u.email || '', 'ديسكورد', avatar);
    await startSession(res, id);
    setCookie(res, 'os_state', '', 0);
    res.redirect('/?login=ok');
  } catch (e) {
    console.error('discord login:', e.message);
    res.redirect('/?login=error');
  }
});

// Google OAuth2 (Authorization Code + OpenID)
app.get('/auth/google', (req, res) => {
  if (!env.GOOGLE_CLIENT_ID) return res.redirect('/?login=error');
  const state = rand(16);
  setCookie(res, 'os_state', state, 600);
  const p = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: `${BASE_URL}/auth/google/callback`,
    response_type: 'code', scope: 'openid email profile', state, prompt: 'select_account'
  });
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${p}`);
});
app.get('/auth/google/callback', async (req, res) => {
  try {
    const { code, state } = req.query;
    if (!code || !state || state !== parseCookies(req).os_state) throw httpErr(400, 'state');
    const tr = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: String(code), client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET,
        redirect_uri: `${BASE_URL}/auth/google/callback`, grant_type: 'authorization_code'
      })
    });
    if (!tr.ok) throw httpErr(502, 'google token ' + tr.status);
    const tok = await tr.json();
    const ur = await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: { Authorization: `Bearer ${tok.access_token}` } });
    if (!ur.ok) throw httpErr(502, 'google userinfo');
    const u = await ur.json();
    const id = `google:${u.sub}`;
    await upsertUser(id, u.name || (u.email || 'Google').split('@')[0], u.email || '', 'Google', u.picture || '');
    await startSession(res, id);
    setCookie(res, 'os_state', '', 0);
    res.redirect('/?login=ok');
  } catch (e) {
    console.error('google login:', e.message);
    res.redirect('/?login=error');
  }
});

// المحفظة
app.get('/api/wallet', requireUser, (req, res, next) => {
  db('SELECT title, amount, created_at FROM txns WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50', [req.user.id])
    .then((r) => res.json({ balance: req.user.balance, txns: r.rows }))
    .catch(next);
});
app.post('/api/topups', requireUser, (req, res, next) => {
  const amount = Math.round(Number(req.body?.amount));
  const method = ['card', 'bank'].includes(req.body?.method) ? req.body.method : 'card';
  if (!(amount >= 10 && amount <= 5000)) return res.status(400).json({ error: 'المبلغ بين 10 و 5000 ريال' });
  db('INSERT INTO topups (user_id, amount, method) VALUES ($1,$2,$3)', [req.user.id, amount, method])
    .then(() => res.json({ ok: true }))
    .catch(next);
});

// الطلبات والفواتير
app.get('/api/orders', requireUser, (req, res, next) => {
  db(`SELECT o.*, u.name AS user_name FROM orders o JOIN users u ON u.id = o.user_id
      WHERE o.user_id = $1 ORDER BY o.created_at DESC LIMIT 200`, [req.user.id])
    .then((r) => res.json(r.rows.map(fmtOrder)))
    .catch(next);
});
app.get('/api/orders/:serial', requireUser, (req, res, next) => {
  db(`SELECT o.*, u.name AS user_name FROM orders o JOIN users u ON u.id = o.user_id
      WHERE o.serial = $1 AND o.user_id = $2`, [req.params.serial, req.user.id])
    .then((r) => (r.rowCount ? res.json(fmtOrder(r.rows[0])) : res.status(404).json({ error: 'غير موجود' })))
    .catch(next);
});
app.post('/api/orders', requireUser, async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { items, coupon = '', method = 'card', receipt = '' } = req.body || {};
    if (!PAY_NAMES[method]) throw httpErr(400, 'طريقة دفع غير صحيحة');
    if (method === 'bank' && !receipt) throw httpErr(400, 'ارفع إيصال التحويل أولاً');
    const priced = priceCart(items, String(coupon).toUpperCase());
    const status = method === 'wallet' ? 'paid' : 'review';

    await client.query('BEGIN');
    if (method === 'wallet') {
      const b = await client.query('SELECT balance FROM users WHERE id = $1 FOR UPDATE', [req.user.id]);
      if ((b.rows[0].balance || 0) < priced.total) throw httpErr(400, 'الرصيد غير كافٍ');
      await client.query('UPDATE users SET balance = balance - $1 WHERE id = $2', [priced.total, req.user.id]);
      await client.query('INSERT INTO txns (user_id, title, amount) VALUES ($1,$2,$3)', [req.user.id, 'شراء طلب', -priced.total]);
    }
    const s = await client.query(
      `INSERT INTO seq (name, value) VALUES ('order', 1001)
       ON CONFLICT (name) DO UPDATE SET value = seq.value + 1 RETURNING value`);
    const serial = `OS-${new Date().getFullYear().toString().slice(2)}-${String(s.rows[0].value).padStart(5, '0')}`;
    await client.query(
      `INSERT INTO orders (serial, user_id, status, pay, method, items, sub, disc, code, total, receipt)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [serial, req.user.id, status, PAY_NAMES[method], method, JSON.stringify(priced.items),
       priced.sub, priced.disc, priced.code, priced.total, String(receipt).slice(0, 200)]);
    await client.query('COMMIT');

    const r = await db(`SELECT o.*, u.name AS user_name FROM orders o JOIN users u ON u.id = o.user_id WHERE o.serial = $1`, [serial]);
    const bal = await db('SELECT balance FROM users WHERE id = $1', [req.user.id]);
    res.json({ order: fmtOrder(r.rows[0]), balance: bal.rows[0].balance });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    next(e);
  } finally {
    client.release();
  }
});

// ---------- لوحة الإدارة (بالتوكن فقط) ----------
app.get('/api/admin/orders', requireAdmin, (req, res, next) => {
  db(`SELECT o.*, u.name AS user_name FROM orders o JOIN users u ON u.id = o.user_id
      WHERE o.status = 'review' ORDER BY o.created_at`)
    .then((r) => res.json(r.rows.map(fmtOrder)))
    .catch(next);
});
app.post('/api/admin/orders/:serial/accept', requireAdmin, (req, res, next) => {
  db(`UPDATE orders SET status = 'paid' WHERE serial = $1 AND status = 'review' RETURNING serial`, [req.params.serial])
    .then((r) => (r.rowCount ? res.json({ ok: true }) : res.status(404).json({ error: 'غير موجود أو مقبول سابقاً' })))
    .catch(next);
});
app.get('/api/admin/topups', requireAdmin, (req, res, next) => {
  db(`SELECT t.*, u.name AS user_name FROM topups t JOIN users u ON u.id = t.user_id WHERE t.status = 'review' ORDER BY t.created_at`)
    .then((r) => res.json(r.rows))
    .catch(next);
});
app.post('/api/admin/topups/:id/accept', requireAdmin, async (req, res, next) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const t = await client.query(`UPDATE topups SET status = 'accepted' WHERE id = $1 AND status = 'review' RETURNING user_id, amount`, [req.params.id]);
    if (!t.rowCount) throw httpErr(404, 'غير موجود أو مقبول سابقاً');
    const { user_id, amount } = t.rows[0];
    await client.query('UPDATE users SET balance = balance + $1 WHERE id = $2', [amount, user_id]);
    await client.query('INSERT INTO txns (user_id, title, amount) VALUES ($1,$2,$3)', [user_id, 'شحن المحفظة', amount]);
    await client.query('COMMIT');
    res.json({ ok: true });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    next(e);
  } finally {
    client.release();
  }
});

// الملفات الثابتة (الواجهة)
app.use(express.static(PUBLIC, { index: 'index.html' }));

// معالج الأخطاء
app.use((err, req, res, next) => {
  if (!err.status) console.error(err);
  res.status(err.status || 500).json({ error: err.status ? err.message : 'خطأ في الخادم، حاول مرة أخرى' });
});

// ---------- التشغيل ----------
async function start() {
  await pool.query(SCHEMA);
  await pool.query(`INSERT INTO seq (name, value) VALUES ('order', 1001) ON CONFLICT (name) DO NOTHING`);
  app.listen(PORT, '0.0.0.0', () => console.log(`One Store يعمل على المنفذ ${PORT} — ${BASE_URL}`));
}
start().catch((e) => {
  console.error('فشل تشغيل الخادم:', e.message);
  process.exit(1);
});
