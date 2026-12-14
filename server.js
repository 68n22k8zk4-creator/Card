// Хроники Пепла — сервер: аккаунты (ник + пароль), сохранения, экономика
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const S = require('./public/shared.js');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || (fs.existsSync('/data') ? '/data' : path.join(__dirname, 'data'));
const DB_FILE = path.join(DATA_DIR, 'db.json');
fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync('/data') && !process.env.DATA_DIR) console.warn('[!] Нет тома /data — сохранения пропадут при новом деплое. Добавь Volume в Railway с путём /data.');

/* ---------- хранилище: один JSON-файл, атомарная запись ---------- */
let db = { users: {}, tokens: {} };
try { db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) {}
for (const u of Object.values(db.users)) S.migrateSave(u.save); // старые карты -> новый набор
let saveTimer = null;
function flush() {
  saveTimer = null;
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, DB_FILE);
}
const persist = () => { if (!saveTimer) saveTimer = setTimeout(flush, 300); };
process.on('SIGTERM', () => { if (saveTimer) { clearTimeout(saveTimer); flush(); } process.exit(0); });

/* ---------- пароли и токены ---------- */
const hashPass = (pass, salt) => crypto.scryptSync(pass, salt, 64).toString('hex');
const newToken = () => crypto.randomBytes(32).toString('hex');
const NICK_RE = /^[A-Za-zА-Яа-яЁё0-9_\- ]{3,16}$/;

/* ---------- простая защита от перебора ---------- */
const hits = new Map();
function limited(key, max, windowMs) {
  const now = Date.now(), h = (hits.get(key) || []).filter(t => now - t < windowMs);
  h.push(now); hits.set(key, h); return h.length > max;
}

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '50kb' }));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));

const publicUser = u => ({ nick: u.nick, save: u.save });
function auth(req, res, next) {
  const t = (req.get('authorization') || '').replace(/^Bearer /, '');
  const key = db.tokens[t];
  if (!key || !db.users[key]) return res.status(401).json({ err: 'Нужно войти заново' });
  req.user = db.users[key]; req.token = t; S.ensureProg(req.user.save); next();
}

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.post('/api/register', (req, res) => {
  if (limited('reg:' + req.ip, 5, 3600e3)) return res.status(429).json({ err: 'Слишком много регистраций, попробуй позже' });
  const nick = String(req.body.nick || '').trim(), pass = String(req.body.pass || '');
  if (!NICK_RE.test(nick)) return res.status(400).json({ err: 'Ник: 3–16 символов, буквы, цифры, _ и -' });
  if (pass.length < 6 || pass.length > 64) return res.status(400).json({ err: 'Пароль: от 6 до 64 символов' });
  const key = nick.toLowerCase();
  if (db.users[key]) return res.status(409).json({ err: 'Такой ник уже занят' });
  const salt = crypto.randomBytes(16).toString('hex');
  db.users[key] = { nick, salt, hash: hashPass(pass, salt), created: Date.now(), save: S.freshSave() };
  const token = newToken(); db.tokens[token] = key; persist();
  res.json({ token, ...publicUser(db.users[key]) });
});

app.post('/api/login', (req, res) => {
  const nick = String(req.body.nick || '').trim(), pass = String(req.body.pass || '');
  const key = nick.toLowerCase();
  if (limited('login:' + req.ip, 20, 600e3) || limited('login:' + key, 10, 600e3)) return res.status(429).json({ err: 'Слишком много попыток, подожди 10 минут' });
  const u = db.users[key];
  if (!u) return res.status(401).json({ err: 'Неверный ник или пароль' });
  const h = hashPass(pass, u.salt);
  if (!crypto.timingSafeEqual(Buffer.from(h, 'hex'), Buffer.from(u.hash, 'hex'))) return res.status(401).json({ err: 'Неверный ник или пароль' });
  const token = newToken(); db.tokens[token] = key; persist();
  res.json({ token, ...publicUser(u) });
});

app.post('/api/logout', auth, (req, res) => { delete db.tokens[req.token]; persist(); res.json({ ok: true }); });
app.get('/api/me', auth, (req, res) => res.json(publicUser(req.user)));

/* ---------- действия с прогрессом: считает только сервер ---------- */
const ALLOWED = ['daily', 'openCase', 'merge', 'setDeck', 'autoDeck', 'setHero', 'setArmor', 'selPreset', 'editPreset', 'claimQuest', 'claimAch', 'claimAchAll'];
app.post('/api/act/:name', auth, (req, res) => {
  const name = req.params.name;
  if (!ALLOWED.includes(name)) return res.status(404).json({ err: 'Нет такого действия' });
  if (limited('act:' + req.user.nick, 120, 60e3)) return res.status(429).json({ err: 'Слишком часто' });
  const r = S.ACTIONS[name](req.user.save, req.body || {});
  if (r.err) return res.status(400).json(r);
  persist(); res.json({ ...r, save: req.user.save });
});

/* ---------- бой с ботом: награда только за настоящий бой ---------- */
const MIN_BATTLE_MS = +(process.env.MIN_BATTLE_MS || 40e3), MAX_WINS_PER_DAY = 40;
const battles = new Map(); // ник -> { bid, t }
app.post('/api/battle/start', auth, (req, res) => {
  if (!S.deckValidOf(req.user.save)) return res.status(400).json({ err: 'Колода не собрана' });
  const bid = newToken().slice(0, 16);
  battles.set(req.user.nick, { bid, t: Date.now() });
  res.json({ bid });
});
app.post('/api/battle/end', auth, (req, res) => {
  const b = battles.get(req.user.nick), result = req.body.result;
  if (!b || b.bid !== req.body.bid) return res.status(400).json({ err: 'Бой не найден' });
  battles.delete(req.user.nick);
  if (Date.now() - b.t < MIN_BATTLE_MS) return res.status(400).json({ err: 'Бой слишком короткий — награда не выдана' });
  const day = new Date().toISOString().slice(0, 10), u = req.user;
  if (u.winDay !== day) { u.winDay = day; u.winCount = 0; }
  if (result === 'win' && ++u.winCount > MAX_WINS_PER_DAY) return res.status(429).json({ err: 'Лимит побед на сегодня' });
  const r = S.ACTIONS.reward(u.save, { result, st: req.body.st, rules: req.body.rules });
  if (r.err) return res.status(400).json(r);
  persist(); res.json({ ...r, save: u.save });
});

app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
const server = app.listen(PORT, () => console.log('Хроники Пепла: порт ' + PORT + ', данные: ' + DATA_DIR));

/* ---------- онлайн-бой с другом: комнаты по коду ---------- */
// Создатель комнаты считает бой у себя, сервер пересылает ходы и выдаёт награды.
const MIN_PVP_MS = +(process.env.MIN_PVP_MS || 60e3), MAX_PVP_REWARDS = 20;
const PVP_REWARD = { win: [100, 2], lose: [40, 0], draw: [60, 0] };
const rooms = new Map(); // код -> комната
const CODE_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => { let c; do { c = Array.from({ length: 5 }, () => CODE_ABC[crypto.randomInt(CODE_ABC.length)]).join(''); } while (rooms.has(c)); return c; };
function cleanRules(r) {
  r = r && typeof r === 'object' ? r : {};
  const pick = (v, a, d) => (a.includes(+v) ? +v : d);
  return { deck: pick(r.deck, [16, 36, 52], 16), time: pick(r.time, [5, 10, 15, 30], 10), bonus: r.bonus === undefined || r.bonus ? 1 : 0,
    hp: pick(r.hp, [1, 1.5, 2], 1), turn: pick(r.turn, [30, 60, 90], 60), life: r.life ? 1 : 0 };
}
function loadout(u, rules) {
  const s = u.save, h = S.findIt(s, s.hero), T = S.heroTotalOf(s);
  S.ensureProg(s);
  // пресет под размер колоды из правил комнаты, иначе активный
  const P = rules && s.presets.find(p => p.size === rules.deck && S.poolValid(s, p.d));
  const ids = P ? P.d : s.deck;
  return { nick: u.nick, hero: { id: h.id, star: h.star }, hp: T.hp, def: T.def,
    deck: ids.map(i => S.findIt(s, i)).filter(Boolean).map(x => ({ type: x.type, id: x.id, star: x.star })) };
}
function pvpReward(u, result, st, rules) {
  const day = new Date().toISOString().slice(0, 10);
  if (u.pvpDay !== day) { u.pvpDay = day; u.pvpCount = 0; }
  if (++u.pvpCount > MAX_PVP_REWARDS) return { gold: 0, gems: 0, err: 'Лимит наград за бои с друзьями на сегодня' };
  const [g, m] = PVP_REWARD[result]; u.save.gold += g; u.save.gems += m;
  if (result === 'win') u.save.w++; if (result === 'lose') u.save.l++;
  S.recordBattle(u.save, result, st, { pvp: 1, rules, gold: g, gems: m });
  return { gold: g, gems: m };
}
const send = (ws, o) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
function finishRoom(room, hostResult, why, st) {
  st = Array.isArray(st) ? st : [];
  if (room.done) return; room.done = true; rooms.delete(room.code);
  const short = Date.now() - room.started < MIN_PVP_MS;
  const map = { 1: 'win', '-1': 'lose', 0: 'draw' };
  for (const [ws, u, r, sti] of [[room.host, room.hostUser, hostResult, st[0]], [room.guest, room.guestUser, -hostResult, st[1]]]) {
    if (!u || (why === 'left' && r < 0)) continue; // вышедший ничего не получает
    const rew = short ? { gold: 0, gems: 0, err: 'Бой слишком короткий — награда не выдана' } : pvpReward(u, map[r], sti, room.rules);
    send(ws, why === 'left' ? { t: 'left', reward: { t: 'reward', ...rew, save: u.save } } : { t: 'reward', ...rew, save: u.save });
  }
  persist();
}
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 512 * 1024 });
wss.on('connection', ws => {
  ws.alive = true; ws.on('pong', () => { ws.alive = true; });
  ws.on('message', raw => {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (m.t === 'auth') {
      const key = db.tokens[m.token]; if (!key || !db.users[key]) return send(ws, { t: 'err', msg: 'Нужно войти заново' });
      ws.user = db.users[key]; return send(ws, { t: 'authed' });
    }
    if (!ws.user) return;
    const room = ws.room;
    switch (m.t) {
      case 'create': {
        if (room) leaveRoom(ws);
        if (!S.deckValidOf(ws.user.save)) return send(ws, { t: 'err', msg: 'Колода не собрана' });
        const rules = cleanRules(m.rules);
        const r = { code: newCode(), host: ws, hostUser: ws.user, guest: null, guestUser: null, started: 0, done: false, rules };
        rooms.set(r.code, r); ws.room = r; return send(ws, { t: 'created', code: r.code, rules });
      }
      case 'join': {
        const r = rooms.get(String(m.code || '').toUpperCase());
        if (!r || r.guest) return send(ws, { t: 'err', msg: 'Комната не найдена или уже занята' });
        if (r.hostUser === ws.user) return send(ws, { t: 'err', msg: 'Это твоя же комната — дай код другу' });
        if (!S.deckValidOf(ws.user.save)) return send(ws, { t: 'err', msg: 'Колода не собрана' });
        if (room) leaveRoom(ws);
        r.guest = ws; r.guestUser = ws.user; r.started = Date.now(); ws.room = r;
        const a = loadout(r.hostUser, r.rules), b = loadout(ws.user, r.rules);
        send(r.host, { t: 'start', role: 'host', me: a, foe: b, rules: r.rules });
        send(ws, { t: 'start', role: 'guest', me: b, foe: a, rules: r.rules });
        return;
      }
      case 'sync': if (room && ws === room.host && !room.done) send(room.guest, m); return;
      case 'act': if (room && ws === room.guest && !room.done) send(room.host, { t: 'act', a: m.a }); return;
      case 'end': if (room && ws === room.host && room.guest) finishRoom(room, Math.sign(+m.r || 0), 'end', m.st); return;
      case 'leave': leaveRoom(ws); return;
    }
  });
  ws.on('close', () => leaveRoom(ws));
});
function leaveRoom(ws) {
  const r = ws.room; if (!r) return; ws.room = null;
  if (!r.guest) { rooms.delete(r.code); return; }
  if (!r.done) finishRoom(r, ws === r.host ? -1 : 1, 'left');
}
setInterval(() => wss.clients.forEach(ws => { if (!ws.alive) return ws.terminate(); ws.alive = false; ws.ping(); }), 25e3);
