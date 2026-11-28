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
    return { posts, removed };
  }

  /* Posts of the other side (what this side shows but does not change). */
  function othersOf(remote, who) { return (remote || []).filter(p => owner(p) !== who); }

  /* Has the post gone up on every platform it was meant for? */
  function isPosted(results, p) {
    const r = (results || {})[p.id]; if (!r) return false;
    const pl = p.platforms || { ig: true, fb: true };
    return (!pl.ig || !!r.igId) && (!pl.fb || !!r.fbId);
  }

  /* Times that still need a cron line in the schedule file. */
  function pendingTimes(posts, results) {
    return (posts || []).filter(p => p.time && !isPosted(results, p)).map(p => p.time);
  }

  /* Free automatic time for a new post: the next slot that no other post uses. */
  function nextFree(posts, slots, now, S, results) {
    const list = (posts || []).filter(p => p.time).map(p => ({ id: p.id, status: isPosted(results, p) ? 'posted' : 'queued', time: p.time, manualTime: true }));
    list.push({ id: '__new', status: 'queued' });
    return S.assign(list, slots, now || new Date(), 10).__new || null;
  }

  return { owner, mergeQueue, update, othersOf, isPosted, pendingTimes, nextFree };
});
