/* SocialPost – phone app (installable web app on GitHub Pages).
   Same cloud as the computer: queue.json / shared.json / results.json in the private repo, photos in the public repo.
   The phone only changes its own posts; the computer's posts are shown as they are. */
'use strict';
const I = window.Imaging, S = window.Scheduler, TX = window.SPText, CM = window.CloudMerge;
const GEM = 'https://generativelanguage.googleapis.com/v1beta';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ================= words ================= */
const W = {
  el: {
    tabQueue: 'Ουρά', tabNew: 'Νέο', tabPosted: 'Ανέβηκαν', tabSettings: 'Ρυθμίσεις',
    cloudOn: 'Cloud ενεργό', cloudOff: 'Χωρίς σύνδεση', needSetup: 'Βάλε πρώτα τα στοιχεία σου στις Ρυθμίσεις (GitHub και Gemini).', goSettings: 'Ρυθμίσεις',
    upcoming: 'Επόμενες αναρτήσεις', lastPosted: 'Τελευταίο που ανέβηκε', emptySlot: 'κενή θέση', noQueue: 'Η ουρά είναι άδεια.',
    fromPc: 'από τον υπολογιστή', fromPhone: 'από το κινητό', newPost: 'Νέο post', continuePost: 'Συνέχισε το post',
    takePhoto: '📷 Βγάλε φωτογραφία', fromLibrary: '🖼 Από τις φωτογραφίες', pickHint: 'Διάλεξε τις φωτογραφίες μιας δουλειάς. Όλες μαζί γίνονται ένα post (carousel).',
    back: '‹ Ουρά', next: 'Επόμενο ›', photoN: (a, b) => `Φωτογραφία ${a} / ${b}`, done: 'Έτοιμο ✓', backPhotos: '‹ Φωτογραφίες', backShort: '‹ Πίσω',
    edit: '✏ Επεξεργασία', moveL: '◀', moveR: '▶', del: '🗑', tapEdit: 'πάτα για επεξεργασία', discard: 'Σβήσε αυτό το post', discardQ: 'Να σβηστεί το post που ετοιμάζεις;', yesDiscard: 'Ναι, σβήσ\' το', cancel: 'Άκυρο',
    colours: 'Χρώματα', crop: 'Κοπή', style: s => `✨ Στυλ «${s}»`, styleOff: '✨ Στυλ: κλειστό', autoOnly: '✨ Αυτόματα', reset: '↺ Επαναφορά',
    bright: 'Φωτεινότητα', contrast: 'Αντίθεση', warmth: 'Ζεστασιά', sat: 'Κορεσμός', sharp: 'Ευκρίνεια', straighten: 'Ίσιωμα', zoom: 'Zoom',
    sameColours: 'Ίδια χρώματα σε όλες', sameCrop: 'Ίδια κοπή σε όλες', centre: '⊕ Κέντρο', holdBefore: 'κράτα το δάχτυλο πάνω της = Πριν',
    cropTip: 'σύρε = μετακίνηση · τσίμπημα = zoom · δύο δάχτυλα = στροφή', loading: 'Φορτώνει', notOpened: n => `Η φωτογραφία ${n} δεν άνοιξε.`,
    dupWarn: (n, l, d) => `⧉ Η φωτογραφία ${n} μοιάζει με κάτι που ανέβηκε ή περιμένει ήδη${l ? ` (${l}${d ? ' · ' + d : ''})` : ''}.`,
    text: 'Κείμενο', note: 'Η σημείωσή σου', notePh: 'π.χ. gold foil stickers, cut out', gloss: 'Λεξικό:', write: '✦ Γράψε caption', writing: '✦ Γράφει…',
    caption: 'Caption', greek: 'Ελληνικά', tags: 'Hashtags', altTitle: n => `Alt text (κρυφή περιγραφή για SEO) · ${n}`, seeIt: '👁 Δες το',
    when: 'Πότε', nextSlot: 'Επόμενη κενή θέση', myTime: 'Δική μου ώρα', toQueue: '☁ Στην ουρά', noCaption: 'Γράψε πρώτα κείμενο (ή πάτα «Γράψε caption»).',
    noPlatform: 'Διάλεξε Instagram ή Facebook.', pastTime: 'Η ώρα αυτή έχει περάσει.', preparing: 'Ετοιμάζει φωτογραφίες', uploading: 'Ανεβαίνει στο cloud',
    upPhoto: (a, b) => `Φωτογραφία ${a} από ${b}`, upQueue: 'Ουρά και πρόγραμμα', queuedOk: w => `Μπήκε στην ουρά ✓ · ${w}`,
    wfErr: m => `Μπήκε στην ουρά, αλλά το πρόγραμμα δεν ενημερώθηκε (${m}). Δώσε στο token και «Workflows: Read and write».`,
    clientInPost: c => `Προσοχή: το όνομα του πελάτη (${c}) υπάρχει ακόμα στο κείμενο. Σβήσ' το πριν το βάλεις στην ουρά.`,
    titleEdit: 'Τίτλος (μόνο στην εφαρμογή)', clientPh: 'Πελάτης', titlePh: 'Τίτλος', ok: 'OK',
    aiLimit: 'Το δωρεάν όριο του Gemini για σήμερα τελείωσε. Δοκίμασε αργότερα ή γράψε το κείμενο μόνος σου.', aiErr: 'Το AI δεν απάντησε: ', noKey: 'Βάλε το κλειδί του Gemini στις Ρυθμίσεις.',
    searchPh: '🔍 Αναζήτηση (π.χ. JET24, stickers)', noPosted: 'Δεν έχει ανέβει τίποτα ακόμα.', noMatch: 'Δεν βρέθηκε τίποτα.', postsN: n => `${n} post${n === 1 ? '' : 's'}`,
    openIg: 'Άνοιξε στο Instagram ↗', openFb: 'Άνοιξε στο Facebook ↗', postedOn: d => `Ανέβηκε ${d}`, waitingFor: d => `Θα ανέβει ${d}`, failed: 'Δεν ανέβηκε',
    remove: 'Βγάλε από την ουρά', removed: 'Βγήκε από την ουρά.', undo: 'Αναίρεση', pcOnly: 'Αυτό το post άλλαζει μόνο από τον υπολογιστή.', close: 'Κλείσε',
    setTitle: 'Ρυθμίσεις', ghUser: 'Χρήστης GitHub', ghToken: 'GitHub token (για το κινητό)', ghTokenHint: 'Fine-grained token · repos socialpost-queue και socialpost-images · Contents και Workflows → Read and write',
    qRepo: 'Ιδιωτικό repo (ουρά)', iRepo: 'Δημόσιο repo (φωτογραφίες)', gemKey: 'Κλειδί Gemini', saved: 'αποθηκευμένο ✓', saveBtn: 'Αποθήκευση', check: 'Έλεγχος σύνδεσης',
    keysHere: 'Τα κλειδιά μένουν μόνο σε αυτό το κινητό. Μην τα στείλεις πουθενά.', forget: 'Σβήσε τα κλειδιά από το κινητό', lang: 'Γλώσσα',
    chkQueue: 'Ουρά (ιδιωτικό repo)', chkImages: 'Φωτογραφίες (δημόσιο repo)', chkShared: 'Ρυθμίσεις από τον υπολογιστή', chkGem: 'Gemini',
    noShared: 'λείπουν: άνοιξε την εφαρμογή του υπολογιστή και πάτα «Ανέβασε στο cloud» μία φορά', savedOk: 'Αποθηκεύτηκε.', refreshFail: 'Δεν φορτώθηκε το cloud: ',
    install: 'Για να μπει στην αρχική οθόνη: Safari → Κοινοποίηση → «Προσθήκη στην οθόνη Αφετηρίας».'
  },
  en: {
    tabQueue: 'Queue', tabNew: 'New', tabPosted: 'Posted', tabSettings: 'Settings',
    cloudOn: 'Cloud on', cloudOff: 'Not connected', needSetup: 'First put your details in Settings (GitHub and Gemini).', goSettings: 'Settings',
    upcoming: 'Next posts', lastPosted: 'Last posted', emptySlot: 'empty slot', noQueue: 'The queue is empty.',
    fromPc: 'from the computer', fromPhone: 'from the phone', newPost: 'New post', continuePost: 'Continue the post',
    takePhoto: '📷 Take a photo', fromLibrary: '🖼 From your photos', pickHint: 'Choose the photos of one job. Together they make one post (carousel).',
    back: '‹ Queue', next: 'Next ›', photoN: (a, b) => `Photo ${a} / ${b}`, done: 'Done ✓', backPhotos: '‹ Photos', backShort: '‹ Back',
    edit: '✏ Edit', moveL: '◀', moveR: '▶', del: '🗑', tapEdit: 'tap to edit', discard: 'Delete this post', discardQ: 'Delete the post you are making?', yesDiscard: 'Yes, delete it', cancel: 'Cancel',
    colours: 'Colours', crop: 'Crop', style: s => `✨ Style "${s}"`, styleOff: '✨ Style: off', autoOnly: '✨ Automatic', reset: '↺ Revert',
    bright: 'Brightness', contrast: 'Contrast', warmth: 'Warmth', sat: 'Saturation', sharp: 'Sharpness', straighten: 'Straighten', zoom: 'Zoom',
    sameColours: 'Same colours for all', sameCrop: 'Same crop for all', centre: '⊕ Centre', holdBefore: 'hold your finger on it = Before',
    cropTip: 'drag = move · pinch = zoom · two fingers = turn', loading: 'Loading', notOpened: n => `Photo ${n} could not be opened.`,
    dupWarn: (n, l, d) => `⧉ Photo ${n} looks like one already posted or waiting${l ? ` (${l}${d ? ' · ' + d : ''})` : ''}.`,
    text: 'Text', note: 'Your note', notePh: 'e.g. gold foil stickers, cut out', gloss: 'Glossary:', write: '✦ Write caption', writing: '✦ Writing…',
    caption: 'Caption', greek: 'Greek', tags: 'Hashtags', altTitle: n => `Alt text (hidden description for SEO) · ${n}`, seeIt: '👁 See it',
    when: 'When', nextSlot: 'Next free slot', myTime: 'My own time', toQueue: '☁ Add to queue', noCaption: 'Write a text first (or press "Write caption").',
    noPlatform: 'Choose Instagram or Facebook.', pastTime: 'That time has passed.', preparing: 'Preparing photos', uploading: 'Uploading to the cloud',
    upPhoto: (a, b) => `Photo ${a} of ${b}`, upQueue: 'Queue and schedule', queuedOk: w => `Queued ✓ · ${w}`,
    wfErr: m => `Queued, but the schedule was not updated (${m}). Give the token "Workflows: Read and write" too.`,
    clientInPost: c => `Careful: the client's name (${c}) is still in the text. Delete it before you queue the post.`,
    titleEdit: 'Title (only in the app)', clientPh: 'Client', titlePh: 'Title', ok: 'OK',
    aiLimit: "Gemini's free limit for today is used up. Try later or write the text yourself.", aiErr: 'The AI did not answer: ', noKey: 'Put the Gemini key in Settings.',
    searchPh: '🔍 Search (e.g. JET24, stickers)', noPosted: 'Nothing posted yet.', noMatch: 'Nothing found.', postsN: n => `${n} post${n === 1 ? '' : 's'}`,
    openIg: 'Open on Instagram ↗', openFb: 'Open on Facebook ↗', postedOn: d => `Posted ${d}`, waitingFor: d => `Goes up ${d}`, failed: 'Not posted',
    remove: 'Take out of the queue', removed: 'Taken out of the queue.', undo: 'Undo', pcOnly: 'This post can only be changed on the computer.', close: 'Close',
    setTitle: 'Settings', ghUser: 'GitHub user', ghToken: 'GitHub token (for the phone)', ghTokenHint: 'Fine-grained token · repos socialpost-queue and socialpost-images · Contents and Workflows → Read and write',
    qRepo: 'Private repo (queue)', iRepo: 'Public repo (photos)', gemKey: 'Gemini key', saved: 'saved ✓', saveBtn: 'Save', check: 'Check the connection',
    keysHere: 'The keys stay only on this phone. Never send them anywhere.', forget: 'Delete the keys from the phone', lang: 'Language',
    chkQueue: 'Queue (private repo)', chkImages: 'Photos (public repo)', chkShared: 'Settings from the computer', chkGem: 'Gemini',
    noShared: 'missing: open the computer app and press "Upload to cloud" once', savedOk: 'Saved.', refreshFail: 'The cloud did not load: ',
    install: 'To put it on the home screen: Safari → Share → "Add to Home Screen".'
  }
};
const lang = () => ((P.cfg.lang || P.shared?.settings?.lang || 'el') === 'en' ? 'en' : 'el');
const t = (k, ...a) => { const v = W[lang()][k] ?? W.el[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const locale = () => (lang() === 'en' ? 'en-GB' : 'el-GR');
function fmtTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return `${TX.L[lang()].days[d.getDay()]} ${d.toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}, ${d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', hour12: false })}`;
}

/* ================= state ================= */
const loadCfg = () => { try { return JSON.parse(localStorage.getItem('sp.cfg')) || {}; } catch { return {}; } };
const P = {
  cfg: Object.assign({ owner: '', queueRepo: 'socialpost-queue', imagesRepo: 'socialpost-images', token: '', geminiKey: '', lang: '', model: '' }, loadCfg()),
  shared: null, queue: { posts: [], removed: [] }, results: {}, loadedAt: 0, online: false,
  tab: 'queue', d: null, cur: 0, edit: null, etab: 'colours', panelLow: false, busy: {}, search: ''
};
try { const c = JSON.parse(localStorage.getItem('sp.cache')); if (c) { P.shared = c.shared; P.queue = c.queue || P.queue; P.results = c.results || {}; } } catch { /* first time */ }
const saveCfg = () => localStorage.setItem('sp.cfg', JSON.stringify(P.cfg));
const ready = () => !!(P.cfg.owner && P.cfg.token && P.cfg.queueRepo && P.cfg.imagesRepo);
const qRepo = () => `${P.cfg.owner}/${P.cfg.queueRepo}`;
const iRepo = () => `${P.cfg.owner}/${P.cfg.imagesRepo}`;
const slots = () => (P.shared?.slots?.length ? P.shared.slots : S.defaultSlots());
const shopTags = () => P.shared?.settings?.shopTags || '#cyprusgraphics #limassol #cyprus #λεμεσος';

/* ================= GitHub ================= */
async function gh(path, opt = {}) {
  const r = await fetch('https://api.github.com' + path, {
    ...opt, cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + P.cfg.token, 'X-GitHub-Api-Version': '2022-11-28', ...(opt.body ? { 'Content-Type': 'application/json' } : {}), ...(opt.headers || {}) }
  });
  const raw = opt.raw;
  const body = raw ? await r.text() : await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error((!raw && body.message) || ('GitHub ' + r.status)); e.status = r.status; throw e; }
  return body;
}
const b64e = str => { const by = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < by.length; i += 0x8000) s += String.fromCharCode(...by.subarray(i, i + 0x8000)); return btoa(s); };
const b64d = b => new TextDecoder().decode(Uint8Array.from(atob(String(b || '').replace(/\s/g, '')), c => c.charCodeAt(0)));
async function getFile(repo, path) { try { return await gh(`/repos/${repo}/contents/${path}`); } catch (e) { if (e.status === 404) return null; throw e; } }
async function readText(repo, path, f) {
  if (f && f.content) return b64d(f.content);
  if (f && f.size) return gh(`/repos/${repo}/contents/${path}`, { raw: true, headers: { Accept: 'application/vnd.github.raw+json' } });   // bigger than 1MB
  return null;
}
async function getJson(repo, path, dflt) {
  const f = await getFile(repo, path);
  try { const s = await readText(repo, path, f); return s ? JSON.parse(s) : dflt; } catch { return dflt; }
}
const pause = ms => new Promise(r => setTimeout(r, ms));
async function putFile(repo, path, base64, message) {
  for (let i = 0; ; i++) {
    const old = await getFile(repo, path);
    try { return await gh(`/repos/${repo}/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message, content: base64, sha: old?.sha }) }); }
    catch (e) { if ((e.status === 409 || e.status === 422) && i < 3) { await pause(800 * (i + 1)); continue; } throw e; }
  }
}
async function putIfChanged(repo, path, text, message) {
  const old = await getFile(repo, path);
  if (old && (await readText(repo, path, old)) === text) return false;
  await putFile(repo, path, b64e(text), message);
  return true;
}
/* queue.json: read, change with fn ({posts, removed}), write; again if the computer wrote at the same moment */
async function updateQueue(fn) {
  for (let i = 0; ; i++) {
    const old = await getFile(qRepo(), 'queue.json');
    let q = { posts: [], removed: [] };
    try { const s = await readText(qRepo(), 'queue.json', old); if (s) q = JSON.parse(s); } catch { /* broken: start again */ }
    const next = fn(q);
    const text = JSON.stringify({ updated: new Date().toISOString(), posts: next.posts, removed: next.removed || [] }, null, 2);
    try {
      await gh(`/repos/${qRepo()}/contents/queue.json`, { method: 'PUT', body: JSON.stringify({ message: 'SocialPost queue (phone)', content: b64e(text), sha: old?.sha }) });
      P.queue = { posts: next.posts, removed: next.removed || [] }; cacheCloud();
      return next.posts;
    } catch (e) { if ((e.status === 409 || e.status === 422) && i < 3) { await pause(800 * (i + 1)); continue; } throw e; }
  }
}
async function updateSchedule(posts) {
  return putIfChanged(qRepo(), '.github/workflows/publish.yml', S.workflowYaml(CM.pendingTimes(posts, P.results), new Date()), 'SocialPost schedule (phone)');
}
function cacheCloud() { try { localStorage.setItem('sp.cache', JSON.stringify({ shared: P.shared, queue: P.queue, results: P.results })); } catch { /* full */ } }
async function loadCloud(showErr) {
  if (!ready()) return;
  try {
    const [shared, q, results] = await Promise.all([getJson(qRepo(), 'shared.json', null), getJson(qRepo(), 'queue.json', { posts: [], removed: [] }), getJson(qRepo(), 'results.json', {})]);
    if (shared) P.shared = shared;
    P.queue = { posts: q.posts || [], removed: q.removed || [] }; P.results = results || {};
    P.loadedAt = Date.now(); P.online = true; cacheCloud();
    if (P.d) markDups();
  } catch (e) { P.online = false; if (showErr) toast(t('refreshFail') + e.message, { bad: true }); }
  render();
}

/* ================= draft storage (survives the phone closing the app) ================= */
const DB = {
  db: null,
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((res, rej) => {
      const r = indexedDB.open('socialpost', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => { this.db = r.result; res(this.db); };
      r.onerror = () => rej(r.error);
    });
  },
  async run(mode, fn) { const db = await this.open(); return new Promise((res, rej) => { const tx = db.transaction('kv', mode); const q = fn(tx.objectStore('kv')); tx.oncomplete = () => res(q && q.result); tx.onerror = () => rej(tx.error); }); },
  put(k, v) { return this.run('readwrite', s => s.put(v, k)).catch(() => null); },
  get(k) { return this.run('readonly', s => s.get(k)).catch(() => null); },
  del(k) { return this.run('readwrite', s => s.delete(k)).catch(() => null); }
};
const META_KEYS = ['id', 'aspect', 'note', 'bilingual', 'caption', 'captionEl', 'hashtags', 'title', 'client', 'titleManual', 'alts', 'platforms', 'manual', 'time', 'step'];
let draftTimer = null;
function saveDraft() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    if (!P.d) { DB.del('draft'); return; }
    const meta = {}; META_KEYS.forEach(k => { meta[k] = P.d[k]; });
    meta.photos = P.d.photos.map(p => ({ id: p.id, name: p.name, w: p.w, h: p.h, adj: p.adj, crop: p.crop, hashes: p.hashes }));
    DB.put('draft', meta);
  }, 400);
}
async function restoreDraft() {
  const meta = await DB.get('draft'); if (!meta || !meta.photos?.length) return;
  const d = { ...meta, photos: [] };
  for (const m of meta.photos) {
    const blob = await DB.get('ph:' + m.id); if (!blob) continue;
    try { const img = await loadImg(blob); d.photos.push(setImages({ ...m }, toCanvas(img, m.w, m.h))); } catch { /* lost */ }
  }
  if (d.photos.length) { P.d = d; markDups(); }
}
async function discardDraft() {
  if (P.d) for (const p of P.d.photos) DB.del('ph:' + p.id);
  DB.del('draft'); P.d = null; P.edit = null; P.cur = 0;
}

/* ================= photos ================= */
function canvasOf(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function toCanvas(img, w, h) { const c = canvasOf(w, h); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height); return c; }
function loadImg(blob) {
  return new Promise((res, rej) => {
    const u = URL.createObjectURL(blob); const im = new Image();
    im.onload = () => { res(im); setTimeout(() => URL.revokeObjectURL(u), 1000); };
    im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('decode')); };
    im.src = u;   // the browser turns the photo upright (EXIF) by itself
  });
}
const toBlob = (c, q) => new Promise(res => c.toBlob(res, 'image/jpeg', q));
function blobB64(blob) { return new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.readAsDataURL(blob); }); }
function smallData(src, w, h, crop) {
  const c = canvasOf(w, h); const x = c.getContext('2d', { willReadFrequently: true });
  if (crop) x.drawImage(src, crop.x, crop.y, crop.w, crop.h, 0, 0, w, h); else x.drawImage(src, 0, 0, w, h);
  return x.getImageData(0, 0, w, h).data;
}
function photoHashes(prev) {
  const full = I.dHashRGBA(smallData(prev, 90, 80), 90, 80);
  const r = I.cropRect(prev.width, prev.height, I.defaultCrop('4:5'));
  return [full, I.dHashRGBA(smallData(prev, 90, 80, r), 90, 80)];
}
/* full working copy (max 2400 px) + quick screen copy (max 1400 px), like the computer */
function setImages(ph, full) {
  ph.img = full; ph.w = full.width; ph.h = full.height;
  const k = Math.min(1, 1400 / Math.max(full.width, full.height));
  ph.prev = k < 1 ? toCanvas(full, full.width * k, full.height * k) : full;
  return ph;
}
function look(ph, useStyle) {
  const k = Math.min(1, 220 / Math.max(ph.prev.width, ph.prev.height));
  const data = smallData(ph.prev, Math.max(1, Math.round(ph.prev.width * k)), Math.max(1, Math.round(ph.prev.height * k)));
  const auto = I.analyseAuto(data);
  const st = P.shared?.style;
  const style = useStyle && st && st.target ? I.matchStyle(data, auto, st.target, (st.strength ?? 80) / 100, st.learn ? st.learned : null) : null;
  ph.adj.auto = auto; ph.adj.style = style; ph.adj.styleName = style ? st.name : null;
}
async function addFiles(files) {
  files = [...files].filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|heic|heif|webp)$/i.test(f.name));
  if (!files.length) return;
  if (!P.d) newDraft();
  P.prog = { done: 0, total: files.length, name: '' }; render();
  const st = P.shared?.style;
  for (const f of files) {
    P.prog.name = f.name; updProg();
    try {
      const im = await loadImg(f);
      const k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight));
      const full = toCanvas(im, im.naturalWidth * k, im.naturalHeight * k);
      const ph = setImages({ id: uid('p'), name: f.name, adj: I.defaultAdj(), crop: I.defaultCrop(P.d.aspect) }, full);
      ph.hashes = photoHashes(ph.prev);
      look(ph, !!(st && st.autoApply !== false));
      await DB.put('ph:' + ph.id, await toBlob(full, 0.92));
      P.d.photos.push(ph);
    } catch { toast(t('notOpened', P.d.photos.length + 1), { bad: true }); }
    P.prog.done++; updProg();
  }
  P.prog = null; P.cur = Math.max(0, P.d.photos.length - 1);
  markDups(); saveDraft(); render();
}
function newDraft() {
  P.d = { id: uid('m'), aspect: '4:5', note: '', bilingual: P.shared?.settings?.greekDefault !== false, caption: '', captionEl: '', hashtags: '', title: '', client: '', titleManual: false,
    alts: [], platforms: { ig: true, fb: true }, manual: false, time: null, step: 'photos', photos: [] };
}
/* duplicate check against what was posted (computer + phone) and what waits in the queue */
function markDups() {
  if (!P.d) return;
  const s = P.shared?.settings || {};
  if (s.dupCheck === false) { P.d.photos.forEach(p => { p.dupe = null; }); return; }
  const th = s.dupThreshold || 10;
  const hist = (P.shared?.history || []).map(h => ({ h: h.h, l: h.l, d: h.d }));
  for (const p of P.queue.posts || []) (p.hashes || []).forEach(h => hist.push({ h, l: p.title || '', d: p.time }));
  for (const ph of P.d.photos) {
    const m = ph.hashes && hist.find(x => x.h && x.h.length && I.minDistance(ph.hashes, x.h) <= th);
    ph.dupe = m ? { l: m.l, d: m.d } : null;
  }
}
/* draws a photo (crop + colours) on a canvas; margin shows a bit around the crop */
function drawTo(cv, ph, withColours, margin, quick) {
  const r0 = I.cropRect(ph.w, ph.h, ph.crop);
  const m = margin || 0;
  const r = m ? { x: r0.x - r0.w * m, y: r0.y - r0.h * m, w: r0.w * (1 + 2 * m), h: r0.h * (1 + 2 * m), angle: r0.angle } : r0;
  const x = cv.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#121314'; x.fillRect(0, 0, cv.width, cv.height);
  x.imageSmoothingQuality = 'high';
  const src = (r.w / ph.w) * ph.prev.width < cv.width * 0.9 ? ph.img : ph.prev;
  I.drawCropped(x, src, ph.w, ph.h, r, cv.width, cv.height);
  if (withColours) {
    const img = x.getImageData(0, 0, cv.width, cv.height);
    I.applyAdj(img.data, ph.adj);
    if (ph.adj.sharp && !quick) I.sharpen(img.data, cv.width, cv.height, ph.adj.sharp);
    x.putImageData(img, 0, 0);
  }
  return { r0, r };
}
async function renderOut(ph, aspect, maxW) {
  const o = I.outputSize(aspect); let W2 = o.w, H2 = o.h;
  if (maxW && W2 > maxW) { H2 = Math.round(H2 * maxW / W2); W2 = maxW; }
  const c = canvasOf(W2, H2); const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high';
  I.drawCropped(x, maxW ? ph.prev : ph.img, ph.w, ph.h, I.cropRect(ph.w, ph.h, ph.crop), W2, H2);
  const img = x.getImageData(0, 0, W2, H2); I.applyAdj(img.data, ph.adj);
  if (ph.adj.sharp) I.sharpen(img.data, W2, H2, ph.adj.sharp);
  x.putImageData(img, 0, 0);
  return toBlob(c, maxW ? 0.8 : 0.92);
}
function thumbUrl(ph, w) {
  const h = Math.round(w / I.aspectRatio(ph.crop.aspect));
  const c = canvasOf(w, h); drawTo(c, ph, true, 0, true);
  return c.toDataURL('image/jpeg', 0.75);
}

/* ================= AI caption ================= */
async function gemini(model, prompt, images) {
  const parts = images.map(b => ({ inline_data: { mime_type: 'image/jpeg', data: b } }));
  parts.push({ text: prompt });
  const r = await fetch(`${GEM}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(P.cfg.geminiKey)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.6, responseMimeType: 'application/json' } })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error?.message || ('Gemini ' + r.status)); e.status = r.status; throw e; }
  return j.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
}
async function pickModel() {
  const m = P.shared?.settings?.model || P.cfg.model; if (m) return m;
  const r = await fetch(`${GEM}/models?pageSize=200&key=${encodeURIComponent(P.cfg.geminiKey)}`);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error?.message || ('Gemini ' + r.status));
  const names = (j.models || []).filter(x => (x.supportedGenerationMethods || []).includes('generateContent')).map(x => x.name.replace(/^models\//, ''))
    .filter(n => /gemini/.test(n) && !/(image|tts|audio|embedding|live|robotics|computer)/.test(n));
  const pick = names.find(x => /flash-lite/.test(x) && !/preview|exp/.test(x)) || names.find(x => /flash/.test(x) && !/preview|exp/.test(x)) || names[0];
  if (!pick) throw new Error('no model');
  P.cfg.model = pick; saveCfg(); return pick;
}
async function writeCaption() {
  const d = P.d; if (!d || !d.photos.length) return;
  if (!P.cfg.geminiKey) { toast(t('noKey'), { bad: true }); return; }
  P.busy.ai = true; render();
  try {
    const model = await pickModel();
    const pics = d.photos.slice(0, 6);
    const imgs = []; for (const ph of pics) imgs.push(await blobB64(await renderOut(ph, d.aspect, 640)));
    const s0 = P.shared?.settings || {};
    const glossary = P.shared?.glossary || [];
    const prompt = TX.captionPrompt(d.note, { greek: d.bilingual, city: s0.city, cityEl: s0.cityEl, keywords: s0.keywords, images: pics.length, glossary, titleLang: lang() });
    const ask = async pr => TX.parseCaption(await gemini(model, pr, imgs));
    let c = await ask(prompt);
    if (!c || !c.caption) throw new Error('empty answer');
    const found = TX.glossaryMatches(d.note, glossary);
    const client = d.titleManual ? d.client : (c.client || d.client || '');
    const problems = x => TX.missingTerms(x, found, d.bilingual).length + TX.clientLeaks(x, client).length;
    if (problems(c)) {
      const miss = TX.missingTerms(c, found, d.bilingual), leak = TX.clientLeaks(c, client);
      const extra = [miss.length ? `IMPORTANT: a previous answer forgot these required words: ${miss.map(w => `"${w}"`).join(', ')}. Use them exactly.` : '',
        leak.length ? `IMPORTANT: never write the client's name "${client}" in caption, caption_el, hashtags or alt_texts.` : ''].filter(Boolean).join('\n');
      const again = await ask(prompt + '\n' + extra).catch(() => null);
      if (again && again.caption && problems(again) < problems(c)) c = { ...again, title: again.title || c.title, client: again.client || c.client };
    }
    c.hashtags = TX.dropClientTags(c.hashtags, client);
    if (!d.titleManual) { if (c.title) d.title = c.title; d.client = c.client || ''; }
    d.caption = c.caption; d.captionEl = c.captionEl || ''; d.hashtags = c.hashtags.join(' ');
    d.alts = pics.map((_, i) => c.altTexts[i] || d.alts[i] || '');
    d.leak = TX.clientLeaks(c, client).length ? client : '';
    saveDraft();
  } catch (e) {
    toast(e.status === 429 || /quota|exhausted|rate/i.test(e.message) ? t('aiLimit') : t('aiErr') + e.message, { bad: true });
  }
  P.busy.ai = false; render();
}

/* ================= queue ================= */
const owner = p => CM.owner(p);
const isDone = p => CM.isPosted(P.results, p);
const postedAt = p => (P.results[p.id] || {}).postedAt || (P.results[p.id] || {}).at || p.time;
function nextSlotIso() { return CM.nextFree(P.queue.posts, slots(), new Date(), S, P.results); }
async function sendToQueue() {
  const d = P.d; if (!d || P.busy.q) return;
  if (!d.caption.trim()) { toast(t('noCaption'), { bad: true }); return; }
  if (!d.platforms.ig && !d.platforms.fb) { toast(t('noPlatform'), { bad: true }); return; }
  if (d.manual && (!d.time || new Date(d.time) <= new Date())) { toast(t('pastTime'), { bad: true }); return; }
  const n = Math.min(10, d.photos.length);
  P.busy.q = { phase: 'prep', done: 0, total: n }; render();
  try {
    const blobs = [];
    for (const ph of d.photos.slice(0, 10)) { blobs.push(await renderOut(ph, d.aspect)); P.busy.q.done++; updProg(); }
    P.busy.q = { phase: 'up', done: 0, total: n + 2, photos: n }; updProg();
    const branch = P.shared?.imagesBranch || 'main', stamp = Date.now().toString(36), urls = [];
    for (let i = 0; i < blobs.length; i++) {
      const path = `posts/${d.id}/${stamp}-${i + 1}.jpg`;
      await putFile(iRepo(), path, await blobB64(blobs[i]), 'Images for ' + d.id);
      urls.push(`https://raw.githubusercontent.com/${iRepo()}/${branch}/${path}`);
      P.busy.q.done++; updProg();
    }
    const post = {
      id: d.id, from: 'phone', time: d.manual ? new Date(d.time).toISOString() : null, platforms: { ...d.platforms }, retry: 0, images: urls,
      alts: d.photos.slice(0, 10).map((_, i) => d.alts[i] || ''),
      caption: TX.finalText(d.caption, d.bilingual ? d.captionEl : '', d.hashtags, shopTags()),
      title: d.title || '', client: d.client || '', text: d.caption, textEl: d.bilingual ? d.captionEl : '', hashtags: d.hashtags,
      hashes: d.photos.slice(0, 10).map(p => p.hashes || [])
    };
    const posts = await updateQueue(q => {
      if (!post.time) post.time = CM.nextFree(q.posts || [], slots(), new Date(), S, P.results);
      const mine = (q.posts || []).filter(p => owner(p) === 'phone' && p.id !== post.id);
      return CM.update(q, 'phone', [...mine, post], [], []);
    });
    P.busy.q.done++; updProg();
    let wfErr = null;
    try { await updateSchedule(posts); } catch (e) { wfErr = e.message; }
    P.busy.q = null;
    await discardDraft();
    P.tab = 'queue'; render();
    if (wfErr) toast(t('wfErr', wfErr), { bad: true, ms: 9000 }); else toast(t('queuedOk', fmtTime(post.time)));
  } catch (e) {
    P.busy.q = null; render();
    toast(t('refreshFail') + e.message, { bad: true, ms: 8000 });
  }
}
async function removeOwn(post) {
  closeSheet();
  try {
    const posts = await updateQueue(q => CM.update(q, 'phone', (q.posts || []).filter(p => owner(p) === 'phone' && p.id !== post.id), [], []));
    updateSchedule(posts).catch(() => null);
    render();
    toast(t('removed'), { undo: async () => {
      const back = await updateQueue(q => CM.update(q, 'phone', [...(q.posts || []).filter(p => owner(p) === 'phone' && p.id !== post.id), post], [], []));
      updateSchedule(back).catch(() => null); render();
    } });
  } catch (e) { toast(t('refreshFail') + e.message, { bad: true }); }
}

/* ================= screens ================= */
function render() {
  renderTabs();
  const main = $('#main'); main.classList.remove('full');
  if (P.tab === 'queue') renderQueue();
  else if (P.tab === 'new') { if (P.edit !== null && P.d?.photos[P.edit]) renderEdit(); else if (P.d?.step === 'text') renderText(); else renderPhotos(); }
  else if (P.tab === 'posted') renderPosted();
  else renderSettings();
}
function renderTabs() {
  const hide = P.tab === 'new' && P.edit !== null;
  $('#tabs').hidden = hide;
  $('#tabs').innerHTML = [['queue', '☰'], ['new', '＋'], ['posted', '✓'], ['settings', '⚙']]
    .map(([k, i]) => `<button class="${P.tab === k ? 'on' : ''}" data-tab="${k}"><i>${i}</i>${esc(t('tab' + k[0].toUpperCase() + k.slice(1)))}</button>`).join('');
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { P.tab = b.dataset.tab; P.edit = null; P.checkOut = ''; render(); $('#main').scrollTop = 0; });
}
function setTop(html) { $('#top').innerHTML = html; }
const cover = (p, i) => p.images?.[i || 0] ? `style="background-image:url('${esc(p.images[i || 0])}')"` : '';
const gcl = p => p.client ? `<span class="gc">${esc(p.client)}</span>` : '';
const pname = p => p.title || (owner(p) === 'phone' ? t('fromPhone') : t('fromPc'));

function renderQueue() {
  setTop(`<span class="logo"></span><span class="ttl">SocialPost</span><span class="sp"></span>
    ${ready() ? `<span class="pill ${P.online ? 'ok' : 'n'}">● ${esc(P.online ? t('cloudOn') : t('cloudOff'))}</span><button class="iconb" id="refresh" title="↻">↻</button>` : ''}`);
  if ($('#refresh')) $('#refresh').onclick = () => loadCloud(true);
  const main = $('#main');
  if (!ready()) {
    main.innerHTML = `<div class="empty-msg">${esc(t('needSetup'))}</div><button class="big primary" id="goSet">${esc(t('goSettings'))}</button><div class="hint" style="text-align:center">${esc(t('install'))}</div>`;
    $('#goSet').onclick = () => { P.tab = 'settings'; render(); };
    return;
  }
  const now = new Date();
  const posts = (P.queue.posts || []);
  const pending = posts.filter(p => !isDone(p)).sort((a, b) => new Date(a.time) - new Date(b.time));
  const taken = new Set(posts.map(p => new Date(p.time).getTime()));
  const free = S.slotTimes(slots(), new Date(now.getTime() + 10 * 60000), 3).filter(x => !taken.has(x.getTime())).slice(0, 2);
  const last = posts.filter(isDone).sort((a, b) => new Date(postedAt(b)) - new Date(postedAt(a)))[0];
  const item = p => {
    const r = P.results[p.id] || {};
    const bad = (r.igError || r.fbError) && !isDone(p);
    return `<button class="card qi" data-post="${esc(p.id)}"><span class="cv" ${cover(p)}></span><span class="t">${gcl(p)}<span class="nm">${esc(pname(p))}</span>
      ${isDone(p) ? `<span class="when">${esc(fmtTime(postedAt(p)))} ✓</span>` : `<span class="tm">${esc(fmtTime(p.time))}</span>`}
      <span class="ell">${esc(p.text || p.caption || '')}</span>
      ${bad ? `<span class="hint bad">✗ ${esc(t('failed'))}</span>` : isDone(p) ? '' : `<span class="src">${owner(p) === 'phone' ? '📱' : '💻'} ${esc(owner(p) === 'phone' ? t('fromPhone') : t('fromPc'))}</span>`}</span></button>`;
  };
  const rows = [...pending.map(p => ({ time: p.time, html: item(p) })), ...free.map(x => ({ time: x.toISOString(), html: `<div class="card qi empty"><span class="cv"></span><span class="t"><span class="nm" style="color:var(--muted)">${esc(t('emptySlot'))}</span><span class="tm" style="color:var(--muted)">${esc(fmtTime(x.toISOString()))}</span></span></div>` }))]
    .sort((a, b) => new Date(a.time) - new Date(b.time));
  main.innerHTML = `<div class="h">${esc(t('upcoming'))}</div>${rows.length ? rows.map(r => r.html).join('') : `<div class="empty-msg">${esc(t('noQueue'))}</div>`}
    ${last ? `<div class="h">${esc(t('lastPosted'))}</div>${item(last)}` : ''}<div style="height:70px"></div>
    <button class="fab" id="fab">＋ ${esc(P.d ? t('continuePost') : t('newPost'))}</button>`;
  $('#fab').onclick = () => { P.tab = 'new'; render(); };
  main.querySelectorAll('[data-post]').forEach(b => b.onclick = () => openPost(posts.find(p => p.id === b.dataset.post)));
}

function openPost(p) {
  if (!p) return;
  const r = P.results[p.id] || {}, done = isDone(p), mine = owner(p) === 'phone';
  openSheet(`<button class="grab" data-close></button>
    <div class="stripv">${(p.images || []).map((_, i) => `<div ${cover(p, i)}></div>`).join('')}</div>
    <div>${gcl(p)}<div class="ttl mid">${esc(pname(p))}</div>
      <div class="${done ? 'when' : 'hint'}">${esc(done ? t('postedOn', fmtTime(postedAt(p))) : t('waitingFor', fmtTime(p.time)))} · ${mine ? '📱 ' + esc(t('fromPhone')) : '💻 ' + esc(t('fromPc'))}</div></div>
    <div class="row">${p.platforms?.ig ? `<span class="pill ${r.igId ? 'ok' : r.igError ? 'bad' : 'n'}">Instagram ${r.igId ? '✓' : r.igError ? '✗' : ''}</span>` : ''}${p.platforms?.fb ? `<span class="pill ${r.fbId ? 'ok' : r.fbError ? 'bad' : 'n'}">Facebook ${r.fbId ? '✓' : r.fbError ? '✗' : ''}</span>` : ''}</div>
    ${r.igError || r.fbError ? `<div class="hint bad">${esc([r.igError, r.fbError].filter(Boolean).join(' · '))}</div>` : ''}
    <div class="ro">${esc(p.caption || '')}</div>
    ${done && r.igId ? `<button class="big" id="oIg">${esc(t('openIg'))}</button>` : ''}
    ${done && r.fbId ? `<button class="big" id="oFb">${esc(t('openFb'))}</button>` : ''}
    ${!done && mine ? `<button class="big danger" id="rmPost">${esc(t('remove'))}</button>` : ''}
    ${!done && !mine ? `<div class="hint">${esc(t('pcOnly'))}</div>` : ''}
    <button class="big" data-close>${esc(t('close'))}</button>`);
  if ($('#oIg')) $('#oIg').onclick = () => window.open(r.igLink || 'https://www.instagram.com/', '_blank');
  if ($('#oFb')) $('#oFb').onclick = () => window.open(r.fbLink || `https://www.facebook.com/${r.fbId}`, '_blank');
  if ($('#rmPost')) $('#rmPost').onclick = () => removeOwn(p);
}

/* ---------- new post: photos ---------- */
function renderPhotos() {
  const d = P.d;
  const pickers = `<input type="file" id="fCam" accept="image/*" capture="environment" hidden><input type="file" id="fLib" accept="image/*" multiple hidden>`;
  if (!d || !d.photos.length) {
    setTop(`<span class="ttl">${esc(t('newPost'))}</span>`);
    $('#main').innerHTML = `${pickers}<div class="pick"><div class="hint">${esc(t('pickHint'))}</div>
      ${P.prog ? progHtml() : `<button class="big primary" id="bCam">${esc(t('takePhoto'))}</button><button class="big" id="bLib">${esc(t('fromLibrary'))}</button>`}</div>`;
    bindPickers(); return;
  }
  P.cur = clamp(P.cur, 0, d.photos.length - 1);
  const ph = d.photos[P.cur];
  setTop(`<button class="link" id="bBack">${esc(t('back'))}</button><span class="sp"></span><span class="ttl mid">${esc(t('newPost'))}</span><span class="sp"></span><button class="link" id="bNext">${esc(t('next'))}</button>`);
  const dups = d.photos.map((p, i) => p.dupe ? { i, ...p.dupe } : null).filter(Boolean);
  $('#main').innerHTML = `${pickers}
    <div class="photo" id="bigPhoto"><canvas id="cvBig"></canvas><span class="n">${P.cur + 1} / ${d.photos.length}</span><span class="tip">${esc(t('tapEdit'))}</span></div>
    <div class="strip">${d.photos.map((p, i) => `<button class="th ${i === P.cur ? 'on' : ''} ${p.dupe ? 'dup' : ''}" data-i="${i}" style="background-image:url(${thumbUrl(p, 124)})"><span class="n">${i + 1}</span></button>`).join('')}
      ${P.prog ? '' : '<button class="add" id="bAdd">＋</button>'}</div>
    ${P.prog ? progHtml() : ''}
    <div class="seg">${Object.keys(I.ASPECTS).map(a => `<button class="${d.aspect === a ? 'on' : ''}" data-aspect="${a}">${a}</button>`).join('')}</div>
    ${dups.map(x => `<div class="warnbox">${esc(t('dupWarn', x.i + 1, x.l, x.d ? fmtTime(x.d) : ''))}</div>`).join('')}
    <div class="btns"><button class="big" id="bEdit">${esc(t('edit'))}</button><button class="big" id="bL" ${P.cur === 0 ? 'disabled' : ''}>${t('moveL')}</button><button class="big" id="bR" ${P.cur === d.photos.length - 1 ? 'disabled' : ''}>${t('moveR')}</button><button class="big" id="bDel">${t('del')}</button></div>
    <button class="link" id="bDiscard" style="color:var(--bad);font-size:15px">${esc(t('discard'))}</button>`;
  const cv = $('#cvBig'), bw = $('#bigPhoto').clientWidth, dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(bw * dpr); cv.height = Math.round(bw * dpr / I.aspectRatio(d.aspect));
  drawTo(cv, ph, true);
  bindPickers();
  $('#bBack').onclick = () => { P.tab = 'queue'; render(); };
  $('#bNext').onclick = () => { d.step = 'text'; saveDraft(); render(); $('#main').scrollTop = 0; };
  $('#bigPhoto').onclick = $('#bEdit').onclick = () => { P.edit = P.cur; P.etab = 'colours'; render(); };
  document.querySelectorAll('.th[data-i]').forEach(b => b.onclick = () => { P.cur = +b.dataset.i; render(); });
  document.querySelectorAll('[data-aspect]').forEach(b => b.onclick = () => {
    d.aspect = b.dataset.aspect; d.photos.forEach(p => { p.crop = I.clampCrop(p.w, p.h, { ...p.crop, aspect: d.aspect }); }); saveDraft(); render();
  });
  const move = k => { const j = P.cur + k; [d.photos[P.cur], d.photos[j]] = [d.photos[j], d.photos[P.cur]]; [d.alts[P.cur], d.alts[j]] = [d.alts[j], d.alts[P.cur]]; P.cur = j; saveDraft(); render(); };
  $('#bL').onclick = () => move(-1); $('#bR').onclick = () => move(1);
  $('#bDel').onclick = () => { const [p] = d.photos.splice(P.cur, 1); d.alts.splice(P.cur, 1); DB.del('ph:' + p.id); if (!d.photos.length) { discardDraft(); } saveDraft(); render(); };
  $('#bDiscard').onclick = () => openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('discardQ'))}</div>
    <button class="big danger" id="yesD">${esc(t('yesDiscard'))}</button><button class="big" data-close>${esc(t('cancel'))}</button>`, () => {
    $('#yesD').onclick = async () => { closeSheet(); await discardDraft(); render(); };
  });
}
function bindPickers() {
  const pick = id => { const f = $(id); f.value = ''; f.click(); };
  if ($('#bCam')) $('#bCam').onclick = () => pick('#fCam');
  if ($('#bLib')) $('#bLib').onclick = () => pick('#fLib');
  if ($('#bAdd')) $('#bAdd').onclick = () => pick('#fLib');
  ['#fCam', '#fLib'].forEach(id => { $(id).onchange = ev => addFiles(ev.target.files); });
}
function progHtml() {
  const p = P.prog;
  if (p) return `<div class="prog" id="prog"><div class="row" style="justify-content:space-between"><b>${esc(t('loading'))}</b><span>${p.done} / ${p.total}</span></div><div class="bar"><i style="width:${Math.round(100 * p.done / p.total)}%"></i></div><div class="hint ell">${esc(p.name)}</div></div>`;
  const q = P.busy.q; if (!q) return '';
  const pct = Math.round(100 * Math.min(1, q.done / q.total));
  const label = q.phase === 'prep' ? t('preparing') : '☁ ' + t('uploading');
  const hint = q.phase === 'prep' ? '' : q.done < q.photos ? t('upPhoto', q.done + 1, q.photos) : t('upQueue');
  return `<div class="prog" id="prog"><div class="row" style="justify-content:space-between"><b>${esc(label)}</b><span>${q.phase === 'prep' ? `${q.done} / ${q.total}` : `${Math.min(q.done, q.photos)} / ${q.photos}`}</span></div>
    <div class="bar"><i style="width:${pct}%"></i></div>${hint ? `<div class="hint">${esc(hint)}</div>` : ''}</div>`;
}
function updProg() { const el = $('#prog'); if (el) el.outerHTML = progHtml(); else if (P.prog || P.busy.q) render(); }

/* ---------- one photo: colours and crop ---------- */
function renderEdit() {
  const d = P.d, ph = d.photos[P.edit], main = $('#main');
  main.classList.add('full');
  setTop(`<button class="link" id="eBack">${esc(t('backShort'))}</button><span class="sp"></span><span class="ttl mid">${esc(t('photoN', P.edit + 1, d.photos.length))}</span><span class="sp"></span><button class="link" id="eDone">${esc(t('done'))}</button>`);
  const st = P.shared?.style;
  const styleChip = st ? (ph.adj.style ? t('style', st.name) : t('styleOff')) : t('autoOnly');
  const sl = (k, min, max, step, val, show) => `<div class="sl"><span>${esc(t(k))}</span><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${val}"><span class="v" id="v_${k}">${show}</span></div>`;
  const sign = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
  const colours = `${['bright', 'contrast', 'warmth', 'sat'].map(k => sl(k, -100, 100, 1, ph.adj[k] || 0, sign(ph.adj[k] || 0))).join('')}${sl('sharp', 0, 100, 1, ph.adj.sharp || 0, ph.adj.sharp || 0)}
    <div class="btns"><button class="big" id="sameCol">${esc(t('sameColours'))}</button></div>`;
  const crop = `<div class="seg">${Object.keys(I.ASPECTS).map(a => `<button class="${d.aspect === a ? 'on' : ''}" data-aspect="${a}">${a}</button>`).join('')}</div>
    ${sl('straighten', -15, 15, 0.1, ph.crop.angle || 0, (ph.crop.angle || 0).toFixed(1) + '°')}${sl('zoom', 1, 4, 0.01, ph.crop.zoom || 1, (ph.crop.zoom || 1).toFixed(2) + '×')}
    <div class="btns"><button class="big" id="cCentre">${esc(t('centre'))}</button><button class="big" id="sameCrop">${esc(t('sameCrop'))}</button></div>`;
  main.innerHTML = `<div class="edit"><div class="stage" id="stage"><canvas id="cvEd"></canvas><span class="tip">${esc(P.etab === 'crop' ? t('cropTip') : t('holdBefore'))}</span></div>
    <div class="panel ${P.panelLow ? 'low' : ''}"><button class="grab" id="grab" aria-label="▾"></button>
      <div class="seg"><button class="${P.etab === 'colours' ? 'on' : ''}" data-etab="colours">${esc(t('colours'))}</button><button class="${P.etab === 'crop' ? 'on' : ''}" data-etab="crop">${esc(t('crop'))}</button></div>
      ${P.panelLow ? '' : P.etab === 'colours' ? `<div class="row"><button class="pill ${ph.adj.style || !st ? 'ok' : 'n'} big" id="stTog">${esc(styleChip)}</button><span class="sp"></span><button class="pill n big" id="eReset">${esc(t('reset'))}</button></div>${colours}` : crop}
    </div></div>`;
  renderTabs();
  const cv = $('#cvEd'), stage = $('#stage');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const margin = P.etab === 'crop' ? 0.08 : 0;
  const ar = I.aspectRatio(d.aspect);
  const sw = stage.clientWidth - 24, sh = stage.clientHeight - 24;
  const k = 1 + 2 * margin;
  const cw = Math.max(40, Math.min(sw / k, (sh / k) * ar)), chh = cw / ar;   // the crop frame; the margin goes around it
  cv.style.width = Math.round(cw * k) + 'px'; cv.style.height = Math.round(chh * k) + 'px';
  cv.width = Math.round(cw * k * dpr); cv.height = Math.round(chh * k * dpr);
  let before = false, raf = 0;
  const draw = quick => {
    drawTo(cv, ph, !before, margin, quick);
    if (P.etab === 'crop') overlay(cv, margin, !!P.gesture?.rot);
  };
  const later = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; draw(true); }); };
  draw();
  $('#eBack').onclick = $('#eDone').onclick = () => { P.edit = null; saveDraft(); render(); };
  $('#grab').onclick = () => { P.panelLow = !P.panelLow; render(); };
  document.querySelectorAll('[data-etab]').forEach(b => b.onclick = () => { P.etab = b.dataset.etab; render(); });
  document.querySelectorAll('input[type=range][data-k]').forEach(inp => {
    inp.oninput = () => {
      const k2 = inp.dataset.k, v = +inp.value;
      if (k2 === 'straighten') { ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, angle: Math.round(v * 10) / 10 }); $('#v_straighten').textContent = v.toFixed(1) + '°'; P.gesture = { rot: true }; }
      else if (k2 === 'zoom') { ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, zoom: v }); $('#v_zoom').textContent = v.toFixed(2) + '×'; }
      else { ph.adj[k2] = v; $('#v_' + k2).textContent = k2 === 'sharp' ? v : sign(v); }
      later();
    };
    inp.onchange = () => { P.gesture = null; draw(); saveDraft(); };
  });
  if ($('#stTog')) $('#stTog').onclick = () => { if (!st) return; look(ph, !ph.adj.style); saveDraft(); render(); };
  if ($('#eReset')) $('#eReset').onclick = () => { ['bright', 'contrast', 'warmth', 'sat', 'sharp'].forEach(k2 => { ph.adj[k2] = 0; }); look(ph, !!(st && st.autoApply !== false)); saveDraft(); render(); };
  if ($('#sameCol')) $('#sameCol').onclick = () => {
    d.photos.forEach(p => { if (p === ph) return; ['bright', 'contrast', 'warmth', 'sat', 'sharp'].forEach(k2 => { p.adj[k2] = ph.adj[k2]; }); look(p, !!ph.adj.style); });
    saveDraft(); toast('✓ ' + t('sameColours'));
  };
  if ($('#cCentre')) $('#cCentre').onclick = () => { ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, cx: 0.5, cy: 0.5 }); saveDraft(); draw(); };
  if ($('#sameCrop')) $('#sameCrop').onclick = () => { d.photos.forEach(p => { if (p !== ph) p.crop = I.clampCrop(p.w, p.h, { ...ph.crop }); }); saveDraft(); toast('✓ ' + t('sameCrop')); };
  document.querySelectorAll('.panel [data-aspect]').forEach(b => b.onclick = () => {
    d.aspect = b.dataset.aspect; d.photos.forEach(p => { p.crop = I.clampCrop(p.w, p.h, { ...p.crop, aspect: d.aspect }); }); saveDraft(); render();
  });
  // fingers on the photo
  const pts = new Map();
  let g0 = null, holdT = 0;
  const two = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(b.x - a.x, b.y - a.y), a: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  const start = () => {
    const c = ph.crop;
    g0 = { cx: c.cx, cy: c.cy, zoom: c.zoom || 1, angle: c.angle || 0, n: pts.size };
    if (pts.size === 1) { const p = [...pts.values()][0]; g0.x = p.x; g0.y = p.y; }
    if (pts.size >= 2) Object.assign(g0, two());
  };
  cv.onpointerdown = ev => {
    cv.setPointerCapture(ev.pointerId);
    pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (P.etab === 'colours') { holdT = setTimeout(() => { before = true; draw(true); }, 160); return; }
    start();
  };
  cv.onpointermove = ev => {
    if (!pts.has(ev.pointerId)) return;
    pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (P.etab !== 'crop' || !g0) return;
    const r0 = I.cropRect(ph.w, ph.h, ph.crop);
    const perPx = r0.w / (cv.clientWidth / (1 + 2 * margin));   // photo pixels per screen pixel
    if (pts.size === 1 && g0.n === 1) {
      const p = [...pts.values()][0];
      ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, cx: g0.cx - (p.x - g0.x) * perPx / ph.w, cy: g0.cy - (p.y - g0.y) * perPx / ph.h });
    } else if (pts.size >= 2 && g0.n >= 2) {
      const n = two();
      const zoom = clamp(g0.zoom * n.d / g0.d, 1, 4);
      const angle = clamp(Math.round((g0.angle + (n.a - g0.a) * 180 / Math.PI) * 10) / 10, -15, 15);
      P.gesture = { rot: Math.abs(angle - g0.angle) > 0.3 };
      ph.crop = I.clampCrop(ph.w, ph.h, { ...ph.crop, zoom, angle });
    }
    later();
  };
  const end = ev => {
    pts.delete(ev.pointerId); clearTimeout(holdT);
    if (before) { before = false; draw(); }
    if (P.etab === 'crop') {
      if (pts.size) start(); else { g0 = null; P.gesture = null; draw(); saveDraft(); const a = $('[data-k=straighten]'), z = $('[data-k=zoom]');
        if (a) { a.value = ph.crop.angle || 0; $('#v_straighten').textContent = (ph.crop.angle || 0).toFixed(1) + '°'; }
        if (z) { z.value = ph.crop.zoom || 1; $('#v_zoom').textContent = (ph.crop.zoom || 1).toFixed(2) + '×'; } }
    }
  };
  cv.onpointerup = cv.onpointercancel = end;
}
/* crop frame: darker outside, thirds (fine grid while turning) */
function overlay(cv, m, fine) {
  const x = cv.getContext('2d'), W2 = cv.width, H2 = cv.height;
  const fx = W2 * m / (1 + 2 * m), fy = H2 * m / (1 + 2 * m), fw = W2 - 2 * fx, fh = H2 - 2 * fy;
  x.save();
  x.fillStyle = 'rgba(0,0,0,.5)';
  x.fillRect(0, 0, W2, fy); x.fillRect(0, fy + fh, W2, H2 - fy - fh); x.fillRect(0, fy, fx, fh); x.fillRect(fx + fw, fy, W2 - fx - fw, fh);
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = Math.max(2, W2 / 300); x.strokeRect(fx, fy, fw, fh);
  const n = fine ? 8 : 3;
  x.strokeStyle = 'rgba(255,255,255,.45)'; x.lineWidth = 1;
  for (let i = 1; i < n; i++) {
    x.beginPath(); x.moveTo(fx + fw * i / n, fy); x.lineTo(fx + fw * i / n, fy + fh); x.stroke();
    x.beginPath(); x.moveTo(fx, fy + fh * i / n); x.lineTo(fx + fw, fy + fh * i / n); x.stroke();
  }
  x.restore();
}

/* ---------- new post: text and queue ---------- */
function renderText() {
  const d = P.d;
  setTop(`<button class="link" id="tBack">${esc(t('backPhotos'))}</button><span class="sp"></span><span class="ttl mid">${esc(t('text'))}</span><span class="sp"></span><span style="width:60px"></span>`);
  const found = TX.glossaryMatches(d.note, P.shared?.glossary || []);
  const glossHtml = () => { const f = TX.glossaryMatches($('#note') ? $('#note').value : d.note, P.shared?.glossary || []); return f.length ? `<span>${esc(t('gloss'))}</span>${f.map(x => `<span class="t">${esc(x.mine)} → ${esc([x.en, d.bilingual ? x.el : ''].filter(Boolean).join(' · '))}</span>`).join('')}` : ''; };
  const nextIso = nextSlotIso();
  const tagsHint = shopTags();
  const nAlt = d.photos.slice(0, 10).filter((_, i) => d.alts[i]).length;
  $('#main').innerHTML = `
    <label class="lbl">${esc(t('note'))}</label>
    <input type="text" id="note" value="${esc(d.note)}" placeholder="${esc(t('notePh'))}" enterkeyhint="go">
    <div class="gl" id="gl">${found.length ? glossHtml() : ''}</div>
    <div class="row"><button class="big" id="bAi" ${P.busy.ai ? 'disabled' : ''}>${esc(P.busy.ai ? t('writing') : t('write'))}</button><button class="tog ${d.bilingual ? 'on' : ''}" id="bEl">${d.bilingual ? '✓ ' : ''}ΕΛ</button></div>
    ${d.title || d.client ? `<div class="field titlebox" id="tBox"><span style="display:flex;flex-direction:column;flex:1;min-width:0">${d.client ? `<span class="gc">${esc(d.client)}</span>` : ''}<b>${esc(d.title || '—')}</b></span><span class="pen">✎</span></div>` : ''}
    ${d.leak ? `<div class="warnbox">${esc(t('clientInPost', d.leak))}</div>` : ''}
    <label class="lbl">${esc(t('caption'))}</label>
    <textarea id="cap" rows="4">${esc(d.caption)}</textarea>
    ${d.bilingual ? `<label class="lbl">${esc(t('greek'))}</label><textarea id="capEl" class="el" rows="2">${esc(d.captionEl)}</textarea>` : ''}
    <label class="lbl">${esc(t('tags'))}</label>
    <textarea id="tags" class="tags" rows="2">${esc(d.hashtags)}</textarea>
    <div class="hint">+ ${esc(tagsHint)}</div>
    <details class="alts"><summary>${esc(t('altTitle', `${nAlt}/${Math.min(10, d.photos.length)}`))}</summary>${d.photos.slice(0, 10).map((_, i) => `<textarea data-alt="${i}" rows="2">${esc(d.alts[i] || '')}</textarea>`).join('')}</details>
    <div class="row"><button class="pill big ${d.platforms.ig ? 'ok' : 'n'}" id="pIg">${d.platforms.ig ? '✓ ' : ''}Instagram</button><button class="pill big ${d.platforms.fb ? 'ok' : 'n'}" id="pFb">${d.platforms.fb ? '✓ ' : ''}Facebook</button><span class="sp"></span><button class="pill acc big" id="pPrev">${esc(t('seeIt'))}</button></div>
    <div class="seg"><button class="${d.manual ? '' : 'on'}" data-when="auto">${esc(t('nextSlot'))}</button><button class="${d.manual ? 'on' : ''}" data-when="manual">${esc(t('myTime'))}</button></div>
    ${d.manual ? `<input type="datetime-local" id="mt" value="${esc(localInput(d.time || nextIso))}">` : `<div class="field row"><span class="hint" style="font-size:15px">${esc(t('when'))}</span><span class="sp"></span><b>${esc(fmtTime(nextIso))}</b></div>`}
    ${P.busy.q ? progHtml() : `<button class="big primary" id="bQ">${esc(t('toQueue'))}</button>`}
    <div style="height:10px"></div>`;
  const bind = (id, k) => { const el = $(id); if (el) el.oninput = () => { d[k] = el.value; saveDraft(); }; };
  bind('#cap', 'caption'); bind('#capEl', 'captionEl'); bind('#tags', 'hashtags');
  $('#note').oninput = () => { d.note = $('#note').value; $('#gl').innerHTML = glossHtml(); saveDraft(); };
  $('#note').onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); $('#note').blur(); writeCaption(); } };
  document.querySelectorAll('[data-alt]').forEach(a => a.oninput = () => { d.alts[+a.dataset.alt] = a.value; saveDraft(); });
  $('#tBack').onclick = () => { d.step = 'photos'; saveDraft(); render(); };
  $('#bAi').onclick = writeCaption;
  $('#bEl').onclick = () => { d.bilingual = !d.bilingual; saveDraft(); render(); };
  if ($('#tBox')) $('#tBox').onclick = editTitle;
  $('#pIg').onclick = () => { d.platforms.ig = !d.platforms.ig; saveDraft(); render(); };
  $('#pFb').onclick = () => { d.platforms.fb = !d.platforms.fb; saveDraft(); render(); };
  $('#pPrev').onclick = preview;
  document.querySelectorAll('[data-when]').forEach(b => b.onclick = () => { d.manual = b.dataset.when === 'manual'; if (d.manual && !d.time) d.time = nextIso; saveDraft(); render(); });
  if ($('#mt')) $('#mt').onchange = () => { const v = new Date($('#mt').value); if (!isNaN(v)) { d.time = v.toISOString(); saveDraft(); } if (v <= new Date()) toast(t('pastTime'), { bad: true }); };
  if ($('#bQ')) $('#bQ').onclick = sendToQueue;
}
function localInput(iso) { const d = new Date(iso || Date.now()); const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; }
function editTitle() {
  const d = P.d;
  openSheet(`<button class="grab" data-close></button><div class="ttl mid">${esc(t('titleEdit'))}</div>
    <input type="text" id="eClient" placeholder="${esc(t('clientPh'))}" value="${esc(d.client)}" style="text-transform:uppercase;color:var(--gold);font-weight:700">
    <input type="text" id="eTitle" placeholder="${esc(t('titlePh'))}" value="${esc(d.title)}">
    <div class="row"><button class="big" data-close>${esc(t('cancel'))}</button><button class="big primary" id="eOk">${esc(t('ok'))}</button></div>`, () => {
    $('#eOk').onclick = () => { d.client = $('#eClient').value.trim(); d.title = $('#eTitle').value.trim(); d.titleManual = !!d.title; saveDraft(); closeSheet(); render(); };
  });
}
/* how it looks on Instagram (phone) */
function preview() {
  const d = P.d; let i = 0;
  const text = TX.finalText(d.caption, d.bilingual ? d.captionEl : '', d.hashtags, shopTags());
  const cut = text.length > 125;
  const fmt = s => esc(s).replace(/(#[\p{L}\p{N}_]+)/gu, '<span class="tg">$1</span>');
  openSheet(`<button class="grab" data-close></button>
    <div class="ig"><div class="hd"><span class="av"></span>cyprus_graphics_prints</div>
      <div class="car"><canvas id="pvc"></canvas></div>
      <div class="dots">${d.photos.slice(0, 10).map((_, k) => `<i class="${k === 0 ? 'on' : ''}"></i>`).join('')}</div>
      <div class="tx" id="pvt"><b>cyprus_graphics_prints</b> ${cut ? fmt(text.slice(0, 125)) + '<span class="more">… ' + (lang() === 'en' ? 'more' : 'περισσότερα') + '</span>' : fmt(text)}</div></div>
    <button class="big" data-close>${esc(t('close'))}</button>`, () => {
    const cv = $('#pvc'), w = $('.ig').clientWidth, dpr = Math.min(2, window.devicePixelRatio || 1);
    const show = () => { cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr / I.aspectRatio(d.aspect)); drawTo(cv, d.photos[i], true); document.querySelectorAll('.dots i').forEach((x, k) => x.classList.toggle('on', k === i)); };
    show();
    cv.onclick = ev => { const r = cv.getBoundingClientRect(); i = clamp(i + (ev.clientX - r.left > r.width / 2 ? 1 : -1), 0, Math.min(10, d.photos.length) - 1); show(); };
    if ($('.more')) $('.more').onclick = () => { $('#pvt').innerHTML = `<b>cyprus_graphics_prints</b> ${fmt(text)}`; };
  });
}

/* ---------- posted ---------- */
function renderPosted() {
  const all = (P.queue.posts || []).filter(isDone).sort((a, b) => new Date(postedAt(b)) - new Date(postedAt(a)));
  setTop(`<span class="ttl">${esc(t('tabPosted'))}</span><span class="sp"></span><span class="pill n">${esc(t('postsN', all.length))}</span>`);
  $('#main').innerHTML = `${all.length ? `<input type="text" class="search" id="pSearch" placeholder="${esc(t('searchPh'))}" value="${esc(P.search)}">` : ''}<div id="pgrid"></div>`;
  const norm = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const draw = () => {
    const q = norm(P.search).trim();
    const list = q ? all.filter(p => norm([p.title, p.client, p.text, p.textEl, p.hashtags, p.caption].join(' ')).includes(q)) : all;
    const months = [];
    list.forEach(p => { const dt = new Date(postedAt(p)), key = dt.getFullYear() * 12 + dt.getMonth(); let m = months.find(x => x.key === key); if (!m) months.push(m = { key, name: dt.toLocaleDateString(locale(), { month: 'long', year: 'numeric' }), items: [] }); m.items.push(p); });
    $('#pgrid').innerHTML = !all.length ? `<div class="empty-msg">${esc(t('noPosted'))}</div>` : !list.length ? `<div class="empty-msg">${esc(t('noMatch'))}</div>`
      : months.map(m => `<div class="mon">${esc(m.name)}</div><div class="pg" style="margin-top:8px">${m.items.map(p => `<button class="pc" data-post="${esc(p.id)}"><div class="im" ${cover(p)}>${(p.images || []).length > 1 ? `<span class="n">⧉ ${p.images.length}</span>` : ''}</div>
        <div class="in">${gcl(p)}<b>${esc(pname(p))}</b><span class="when">${esc(fmtTime(postedAt(p)))} ✓</span></div></button>`).join('')}</div>`).join('');
    document.querySelectorAll('.pc[data-post]').forEach(b => b.onclick = () => openPost(all.find(p => p.id === b.dataset.post)));
  };
  draw();
  if ($('#pSearch')) $('#pSearch').oninput = ev => { P.search = ev.target.value; draw(); };
}

/* ---------- settings ---------- */
function renderSettings() {
  setTop(`<span class="ttl">${esc(t('setTitle'))}</span>`);
  const c = P.cfg;
  $('#main').innerHTML = `<div class="set">
    <label class="lbl">${esc(t('ghUser'))}</label><input type="text" id="sOwner" value="${esc(c.owner)}" autocapitalize="off" autocorrect="off" spellcheck="false">
    <label class="lbl">${esc(t('ghToken'))}</label><input type="password" id="sToken" placeholder="${c.token ? esc(t('saved')) : 'github_pat_…'}" autocomplete="off">
    <div class="hint">${esc(t('ghTokenHint'))}</div>
    <label class="lbl">${esc(t('qRepo'))}</label><input type="text" id="sQ" value="${esc(c.queueRepo)}" autocapitalize="off" autocorrect="off" spellcheck="false">
    <label class="lbl">${esc(t('iRepo'))}</label><input type="text" id="sI" value="${esc(c.imagesRepo)}" autocapitalize="off" autocorrect="off" spellcheck="false">
    <label class="lbl">${esc(t('gemKey'))}</label><input type="password" id="sGem" placeholder="${c.geminiKey ? esc(t('saved')) : 'AIza…'}" autocomplete="off">
    <div class="hint">${esc(t('keysHere'))}</div>
    <button class="big primary" id="sSave">${esc(t('saveBtn'))}</button>
    <button class="big" id="sCheck">${esc(t('check'))}</button>
    <div id="sOut" class="field" ${P.checkOut ? '' : 'hidden'}>${P.checkOut || ''}</div>
    <label class="lbl">${esc(t('lang'))}</label>
    <div class="seg"><button class="${lang() === 'el' ? 'on' : ''}" data-lang="el">Ελληνικά</button><button class="${lang() === 'en' ? 'on' : ''}" data-lang="en">English</button></div>
    <div class="hint">${esc(t('install'))}</div>
    <button class="big danger" id="sForget">${esc(t('forget'))}</button>
    <div class="hint" style="text-align:center">SocialPost phone · 1.0.0</div></div>`;
  const store = () => {
    c.owner = $('#sOwner').value.trim(); c.queueRepo = $('#sQ').value.trim() || 'socialpost-queue'; c.imagesRepo = $('#sI').value.trim() || 'socialpost-images';
    if ($('#sToken').value.trim()) c.token = $('#sToken').value.trim();
    if ($('#sGem').value.trim()) c.geminiKey = $('#sGem').value.trim();
    saveCfg();
  };
  $('#sSave').onclick = () => { store(); toast(t('savedOk')); render(); loadCloud(true); };
  $('#sCheck').onclick = async () => {
    store();
    const out = $('#sOut'); out.hidden = false; out.innerHTML = '…'; P.checkOut = '';
    const line = (k, ok, msg) => `<div>${ok ? '<span class="status-ok">✓</span>' : '<span class="hint bad">✗</span>'} ${esc(t(k))}${msg ? ' – ' + esc(msg) : ''}</div>`;
    const rows = [];
    try { await gh(`/repos/${qRepo()}`); rows.push(line('chkQueue', true)); } catch (e) { rows.push(line('chkQueue', false, e.message)); }
    try { await gh(`/repos/${iRepo()}`); rows.push(line('chkImages', true)); } catch (e) { rows.push(line('chkImages', false, e.message)); }
    try { const s = await getJson(qRepo(), 'shared.json', null); rows.push(line('chkShared', !!s, s ? '' : t('noShared'))); if (s) P.shared = s; } catch (e) { rows.push(line('chkShared', false, e.message)); }
    if (c.geminiKey) {
      try {
        const r = await fetch(`${GEM}/models?pageSize=1&key=${encodeURIComponent(c.geminiKey)}`); const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.error?.message || ('Gemini ' + r.status));
        rows.push(line('chkGem', true, P.shared?.settings?.model || ''));
      } catch (e) { rows.push(line('chkGem', false, e.message)); }
    }
    else rows.push(line('chkGem', false, t('noKey')));
    P.checkOut = rows.join('');
    await loadCloud(false);   // draws the screen again, with the results
  };
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { c.lang = b.dataset.lang; saveCfg(); render(); });
  $('#sForget').onclick = () => { c.token = ''; c.geminiKey = ''; saveCfg(); render(); };
}

/* ================= sheet and messages ================= */
function openSheet(html, bind) {
  const w = $('#sheet'); w.hidden = false;
  w.innerHTML = `<div class="sheet" id="sheetIn">${html}</div>`;
  w.onclick = ev => { if (ev.target === w) closeSheet(); };
  w.querySelectorAll('[data-close]').forEach(b => b.onclick = closeSheet);
  if (bind) bind();
}
function closeSheet() { const w = $('#sheet'); w.hidden = true; w.innerHTML = ''; }
let toastTimer = null;
function toast(msg, o = {}) {
  const el = $('#toast'); el.hidden = false; el.className = 'toast' + (o.bad ? ' bad' : '');
  el.innerHTML = `<span style="flex:1">${esc(msg)}</span>${o.undo ? `<button id="tUndo">${esc(t('undo'))}</button>` : ''}`;
  if (o.undo) $('#tUndo').onclick = () => { el.hidden = true; o.undo(); };
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, o.ms || (o.undo ? 7000 : 3500));
}

/* ================= start ================= */
(async function start() {
  await restoreDraft();
  render();
  loadCloud(false);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - P.loadedAt > 60000) loadCloud(false); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => null);
})();
