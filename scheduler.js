/* SocialPost – weekly schedule: next free slots, and the cron lines for GitHub Actions. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Scheduler = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // day: 0 = Sunday … 6 = Saturday (JavaScript getDay)
  function defaultSlots() {
    return [
      { day: 1, time: '18:30' },
      { day: 3, time: '18:30' },
      { day: 5, time: '18:30' },
      { day: 6, time: '12:00' }
    ];
  }

  function parseTime(t) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || '').trim());
    if (!m) return null;
    const h = +m[1], mi = +m[2];
    if (h > 23 || mi > 59) return null;
    return { h, mi };
  }

  /* All slot times (local) from `from` (exclusive) for `weeks` weeks, sorted. */
  function slotTimes(slots, from, weeks) {
    const out = [];
    const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    for (let d = 0; d < 7 * (weeks || 8); d++) {
      const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + d);
      for (const s of slots) {
        if (s.day !== day.getDay()) continue;
        const t = parseTime(s.time);
        if (!t) continue;
        const when = new Date(day.getFullYear(), day.getMonth(), day.getDate(), t.h, t.mi, 0, 0);
        if (when > from) out.push(when);
      }
    }
    out.sort((a, b) => a - b);
    return out;
  }

  /* Gives every queued post without a manual time the next free slot, in queue order.
     posts: [{id, status, time (ISO|null), manualTime}] – order of the array = queue order.
     Returns a map id -> ISO time. Posts with manual times, and posted ones, keep theirs. */
  function assign(posts, slots, now, leadMinutes) {
    const from = new Date(now.getTime() + (leadMinutes ?? 10) * 60000);
    const taken = new Set();
    const result = {};
    for (const p of posts) {
      if ((p.status === 'posted' || p.manualTime) && p.time) {
        taken.add(new Date(p.time).getTime());
        result[p.id] = p.time;
      }
    }
    const needing = posts.filter(p => p.status === 'queued' && !p.manualTime);
    if (!needing.length) return result;
    let weeks = 8;
    let times = slotTimes(slots, from, weeks);
    while (times.filter(t => !taken.has(t.getTime())).length < needing.length && weeks < 104) {
      weeks *= 2; times = slotTimes(slots, from, weeks);
    }
    let i = 0;
    for (const p of needing) {
      while (i < times.length && taken.has(times[i].getTime())) i++;
      if (i >= times.length) { result[p.id] = null; continue; }
      result[p.id] = times[i].toISOString();
      taken.add(times[i].getTime());
      i++;
    }
    return result;
  }

  /* Cron lines (UTC) for GitHub Actions. GitHub sometimes starts a scheduled run late or skips it,
     so each pending post time gets a second line 10 minutes later, and while anything is waiting
     there is an hourly catch-up run (the publisher posts anything up to 3 days late).
     With nothing waiting, one daily safety run is enough.
     A date-specific line ("M H D Mo *") only fires on that day. */
  function cronLines(isoTimes, now) {
    const lines = new Set();
    const n = now ? now.getTime() : Date.now();
    const line = d => `${d.getUTCMinutes()} ${d.getUTCHours()} ${d.getUTCDate()} ${d.getUTCMonth() + 1} *`;
    let pending = false;
    for (const iso of isoTimes) {
      if (!iso) continue;
      const d = new Date(iso);
      if (isNaN(d)) continue;
      if (d.getTime() < n - 3 * 24 * 3600000) continue;   // the publisher gives up after 3 days
      pending = true;
      if (d.getTime() < n - 3600000) continue;             // already past: the hourly run covers it
      lines.add(line(d));
      lines.add(line(new Date(d.getTime() + 10 * 60000)));
    }
    const arr = Array.from(lines).slice(0, 60);
    arr.push(pending ? '7 * * * *' : '17 3 * * *');
    return arr;
  }

  function workflowYaml(isoTimes, now) {
    const crons = cronLines(isoTimes, now).map(c => `    - cron: '${c}'`).join('\n');
    return `# Written by SocialPost – do not edit by hand (it is rewritten on every upload).
name: SocialPost publish
on:
  schedule:
${crons}
  workflow_dispatch: {}
permissions:
  contents: write
concurrency:
  group: socialpost
  cancel-in-progress: false
jobs:
  publish:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: '24'
      - name: Publish due posts
        env:
          META_PAGE_TOKEN: \${{ secrets.META_PAGE_TOKEN }}
          FB_PAGE_ID: \${{ secrets.FB_PAGE_ID }}
          IG_USER_ID: \${{ secrets.IG_USER_ID }}
          GOOGLE_CLIENT_ID: \${{ secrets.GOOGLE_CLIENT_ID }}
          GOOGLE_CLIENT_SECRET: \${{ secrets.GOOGLE_CLIENT_SECRET }}
          GOOGLE_REFRESH_TOKEN: \${{ secrets.GOOGLE_REFRESH_TOKEN }}
          GOOGLE_LOCATION: \${{ secrets.GOOGLE_LOCATION }}
        run: node publish.mjs
      - name: Save results
        run: |
          git config user.name "SocialPost"
          git config user.email "socialpost@users.noreply.github.com"
          git add results.json 2>/dev/null || true
          if ! git diff --cached --quiet; then
            git commit -m "Posted by SocialPost"
            for i in 1 2 3; do git pull --rebase && git push && break; sleep 5; done
          fi
`;
  }

  return { defaultSlots, parseTime, slotTimes, assign, cronLines, workflowYaml };
});
