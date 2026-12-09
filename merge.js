/* SocialPost – one cloud queue for the computer and the phone.
   queue.json has every post; each post says who made it ("from": "desktop" or "phone").
   Each side only changes its own posts and keeps the other side's posts as they are.
   Used by the desktop app (main process), the phone app and the tests. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CloudMerge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const owner = p => (p && p.from) || 'desktop';

  /* remote: posts now in queue.json; mine: this side's posts (all of them);
     who: 'desktop' or 'phone'; removed: ids of the OTHER side's posts this side took out. */
  function mergeQueue(remote, mine, who, removed) {
    const gone = new Set(removed || []);
    const own = (mine || []).map(p => ({ ...p, from: who }));
    const ids = new Set(own.map(p => p.id));
    const others = (remote || []).filter(p => owner(p) !== who && !gone.has(p.id) && !ids.has(p.id));
    return [...others, ...own].sort((a, b) => new Date(a.time || 8.64e15) - new Date(b.time || 8.64e15));
  }

  /* A whole change of queue.json ({posts, removed}) by one side.
     removed = notes of posts taken out ({id, by, at}); a post that THIS side took out can come back
     with Undo (restore), but a post its own side deleted never comes back. */
  function update(q, who, mine, removeIds, restore, now) {
    const posts0 = (q && q.posts) || [], tomb = (q && q.removed) || [];
    const at = (now || new Date()).toISOString();
    const rm = new Set(removeIds || []);
    let posts = mergeQueue(posts0, mine, who, removeIds);
    const back = (restore || []).filter(p => !posts.some(x => x.id === p.id) && tomb.some(tb => tb.id === p.id && tb.by === who));
    posts = [...posts, ...back].sort((a, b) => new Date(a.time || 8.64e15) - new Date(b.time || 8.64e15));
    const backIds = new Set(back.map(p => p.id));
    const mineIds = new Set((mine || []).map(p => p.id));
    const newTomb = posts0.filter(p => (rm.has(p.id) && owner(p) !== who) || (owner(p) === who && !mineIds.has(p.id)))
      .map(p => ({ id: p.id, by: who, at }));
    const removed = [...tomb.filter(tb => !backIds.has(tb.id) && !newTomb.some(n => n.id === tb.id)), ...newTomb].slice(-200);
    return { posts, removed, edits: (q && q.edits) || [] };
  }

  /* ---------- one side changing the OTHER side's queued post (the phone changing a computer post) ----------
     The change goes into queue.json at once (so the publisher uses it even when the computer is off) and a note
     of it stays in q.edits until the post's owner has taken it in (taken: true), so the owner does not write
     its old copy over it. edit: { id, postId, by, at, set: { text, textEl, hashtags, caption, private, platforms,
     time, manualTime, retry }, remove?: true, taken?: true } */
  const EDIT_KEYS = ['text', 'textEl', 'hashtags', 'caption', 'ggText', 'private', 'platforms', 'time', 'manualTime', 'retry', 'images', 'imagesFb', 'alts', 'hashes'];   // the last four: the order of the photos
  const pick = set => { const o = {}; for (const k of EDIT_KEYS) if (set && set[k] !== undefined) o[k] = set[k]; return o; };
  function addEdit(q, edit, now) {
    const posts0 = (q && q.posts) || [], tomb = (q && q.removed) || [];
    const at = edit.at || (now || new Date()).toISOString();
    const e = { ...edit, at, set: pick(edit.set) };
    let posts = posts0, removed = tomb;
    if (e.remove) {
      posts = posts0.filter(p => p.id !== e.postId);
      if (posts.length !== posts0.length) removed = [...tomb.filter(tb => tb.id !== e.postId), { id: e.postId, by: e.by, at }].slice(-200);
    } else posts = posts0.map(p => p.id === e.postId ? { ...p, ...editWins(p, e).set } : p);   // a newer change on the post's own side stays
    posts = posts.slice().sort((a, b) => new Date(a.time || 8.64e15) - new Date(b.time || 8.64e15));
    const edits = [...((q && q.edits) || []).filter(x => x.id !== e.id), e].slice(-200);
    return { posts, removed, edits };
  }
  /* Changes the other side made to `who`'s posts that `who` has not taken in yet (oldest first). */
  function editsFor(q, who) {
    return ((q && q.edits) || []).filter(e => !e.taken && e.by !== who).sort((a, b) => String(a.at).localeCompare(String(b.at)));
  }
  /* `who`'s own posts with those changes on top; a post taken out from the other side is left out. */
  /* A field changed on this side AFTER the other side's change keeps this side's value (post.fieldAt: when each
     field was last changed here). The caption follows the text fields; manualTime follows the time. */
  const FIELD_OF = { ggText: 'text', text: 'text', textEl: 'textEl', hashtags: 'hashtags', private: 'private', platforms: 'platforms', time: 'time', manualTime: 'time', images: 'order', imagesFb: 'order', alts: 'order', hashes: 'order' };
  function editWins(post, e) {
    const fa = (post && post.fieldAt) || {}, set = pick(e.set), out = {}, lost = [];
    for (const k of Object.keys(set)) {
      if (k === 'caption') continue;
      const f = FIELD_OF[k];
      if (f && fa[f] && String(fa[f]) > String(e.at || '')) { if (!lost.includes(f)) lost.push(f); continue; }
      out[k] = set[k];
    }
    if (set.caption !== undefined && !lost.some(f => ['text', 'textEl', 'hashtags', 'private'].includes(f))) out.caption = set.caption;
    return { set: out, lost };
  }
  /* The photo lists of a post in a new order (order = old positions, e.g. [1, 0, 2]); for a change note */
  function reorderSet(post, order) {
    const re = a => Array.isArray(a) && a.length === order.length ? order.map(i => a[i]) : a;
    const set = { images: re(post.images || []) };
    if (Array.isArray(post.imagesFb) && post.imagesFb.length) set.imagesFb = re(post.imagesFb);
    if (Array.isArray(post.alts)) set.alts = order.map(i => post.alts[i] || '');
    if (Array.isArray(post.hashes) && post.hashes.length) set.hashes = re(post.hashes);
    return set;
  }
  /* fieldAt after changing `set` on a post: each changed field gets the time `at` */
  function stampSet(fieldAt, set, at) {
    const out = { ...(fieldAt || {}) };
    for (const k of Object.keys(set || {})) { const f = FIELD_OF[k]; if (f) out[f] = at; }
    return out;
  }
  function applyEdits(mine, edits) {
    let out = (mine || []).slice();
    for (const e of edits || []) {
      if (e.remove) out = out.filter(p => p.id !== e.postId);
      else out = out.map(p => p.id === e.postId ? { ...p, ...editWins(p, e).set } : p);
    }
    return out;
  }
  /* Marks changes as taken in; notes older than 30 days go away. */
  function markTaken(edits, ids, now) {
    const set = new Set(ids || []), old = (now || new Date()).getTime() - 30 * 86400000;
    return (edits || []).map(e => set.has(e.id) ? { ...e, taken: true } : e).filter(e => !e.taken || new Date(e.at).getTime() > old);
  }

  /* Posts of the other side (what this side shows but does not change). */
  function othersOf(remote, who) { return (remote || []).filter(p => owner(p) !== who); }

  /* Has the post gone up on every platform it was meant for? */
  function isPosted(results, p) {
    const r = (results || {})[p.id]; if (!r) return false;
    const pl = p.platforms || { ig: true, fb: true };
    return (!pl.ig || !!r.igId) && (!pl.fb || !!r.fbId) && (!pl.gg || !!r.ggId || (!!r.ggError && (!!pl.ig || !!pl.fb)));   // Google failing never holds a post back (a Google-only post that fails is a failed post)
  }

  /* Times that still need a cron line in the schedule file. */
  function pendingTimes(posts, results) {
    return (posts || []).filter(p => p.time && !isPosted(results, p)).map(p => p.time);
  }

  /* Google-only posts (a posted post sent to Google too) do not use the Instagram/Facebook slots. */
  const ggOnly = p => !!(p && (p.ggOf || (p.platforms && p.platforms.gg && !p.platforms.ig && !p.platforms.fb)));
  /* Times for n Google-only posts: the first today in a few minutes if nothing else goes to Google today,
     the rest one a day at 12:00 from tomorrow, on days without another Google post. skip = ids being re-planned. */
  function ggTimes(posts, n, now, skip) {
    now = now ? new Date(now) : new Date(); skip = skip || [];
    const key = d => { const x = new Date(d); return x.getFullYear() + '-' + x.getMonth() + '-' + x.getDate(); };
    const taken = new Set((posts || []).filter(p => p && p.time && p.platforms && p.platforms.gg && !skip.includes(p.id)).map(p => key(p.time)));
    const out = [];
    if (n > 0 && !taken.has(key(now))) { out.push(new Date(now.getTime() + 3 * 60000).toISOString()); taken.add(key(now)); }
    const d = new Date(now); d.setHours(12, 0, 0, 0);
    for (let i = 0; out.length < n && i < 400; i++) { d.setDate(d.getDate() + 1); if (!taken.has(key(d))) { out.push(d.toISOString()); taken.add(key(d)); } }
    return out;
  }

  /* Free automatic time for a new post: the next slot that no other post uses. */
  function nextFree(posts, slots, now, S, results) {
    const list = (posts || []).filter(p => p.time && !ggOnly(p)).map(p => ({ id: p.id, status: isPosted(results, p) ? 'posted' : 'queued', time: p.time, manualTime: true }));
    list.push({ id: '__new', status: 'queued' });
    return S.assign(list, slots, now || new Date(), 10).__new || null;
  }

  /* ---------- edits and take-downs of posted posts (requests.json) ----------
     request: { id, postId, action: 'delete' | 'edit', ig, fb, message, by: 'desktop' | 'phone', at, done? }
     The computer does its own at once (done is filled in); the phone's wait for the publisher,
     which writes the outcome to results._requests[id]. */
  function addRequests(list, add) {
    const out = (list || []).slice();
    for (const q of [].concat(add || [])) {
      const i = out.findIndex(x => x.id === q.id);
      if (i >= 0) out[i] = { ...out[i], ...q }; else out.push(q);
    }
    return out.slice(-300);
  }
  const outcome = (q, results) => q.done || ((results || {})._requests || {})[q.id] || null;
  function pendingRequests(list, results) { return (list || []).filter(q => !outcome(q, results)); }
  /* Per post: { ig: 'down'|'pending'|'failed', fb: …, downAt, text, textState: 'ok'|'pending'|'failed', error } */
  function manageState(list, results) {
    const out = {};
    for (const q of list || []) {
      const m = out[q.postId] = out[q.postId] || {};
      const d = outcome(q, results);
      if (q.action === 'delete') {
        for (const k of ['ig', 'fb', 'gg']) {
          if (!q[k] || m[k] === 'down') continue;
          if (!d) m[k] = 'pending';
          else if (d[k] && d[k].ok) { m[k] = 'down'; m.downAt = d.at || q.at; }
          else { m[k] = 'failed'; m.error = (d[k] && d[k].error) || ''; }
        }
      } else if (q.action === 'edit') {
        m.text = q.message;
        m.textState = !d ? 'pending' : (d.fb && d.fb.ok) || (!d.fb && d.gg && d.gg.ok) ? 'ok' : 'failed';
        if (d && d.fb && !d.fb.ok) m.error = d.fb.error || '';
      }
    }
    return out;
  }
  /* Is the post gone from every platform it went up on? */
  function isDown(results, p, m) {
    const r = (results || {})[p.id] || {};
    if (!m || (!r.igId && !r.fbId && !r.ggId)) return false;
    return (!r.igId || m.ig === 'down') && (!r.fbId || m.fb === 'down') && (!r.ggId || m.gg === 'down');
  }

  return { owner, mergeQueue, update, addEdit, editsFor, applyEdits, editWins, stampSet, reorderSet, markTaken, othersOf, isPosted, pendingTimes, nextFree, ggOnly, ggTimes, addRequests, pendingRequests, manageState, isDown };
});
