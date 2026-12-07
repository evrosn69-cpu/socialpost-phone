/* SocialPost – image maths (colours, crop, duplicate fingerprints).
   Pure functions: used by the app (browser) and by the Node tests. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Imaging = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const ASPECTS = {
    '4:5': { w: 4, h: 5, outW: 1080, outH: 1350 },
    '1:1': { w: 1, h: 1, outW: 1080, outH: 1080 },
    '1.91:1': { w: 1.91, h: 1, outW: 1080, outH: 566 }
  };
  /* Reels (videos) are always 9:16, 1080 x 1920. Kept out of ASPECTS so the photo screens do not offer it. */
  const REEL = { w: 9, h: 16, outW: 1080, outH: 1920 };
  const shape = aspect => ASPECTS[aspect] || (aspect === '9:16' ? REEL : ASPECTS['4:5']);

  function defaultAdj() {
    return { auto: null, style: null, bright: 0, contrast: 0, warmth: 0, sat: 0, sharp: 0 };
  }
  function defaultCrop(aspect) {
    return { aspect: aspect || '4:5', zoom: 1, cx: 0.5, cy: 0.5 };
  }

  /* ---------- automatic colours ----------
     Looks at a (small) RGBA buffer and works out:
     - white balance gains from the brightest, fairly neutral pixels (paper, walls)
     - black / white points for a gentle levels stretch
     Gains are limited so gold foil and coloured inks are not "corrected" away. */
  function analyseAuto(data) {
    const n = data.length / 4;
    const lums = new Float32Array(n);
    for (let i = 0, p = 0; i < n; i++, p += 4) {
      lums[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
    }
    const sorted = Array.from(lums).sort((a, b) => a - b);
    const pct = q => sorted[Math.min(n - 1, Math.max(0, Math.floor(q * (n - 1))))];
    const black = pct(0.005);
    const white = pct(0.995);
    const brightLimit = pct(0.90);

    let r = 0, g = 0, b = 0, c = 0;
    for (let i = 0, p = 0; i < n; i++, p += 4) {
      if (lums[i] < brightLimit || lums[i] > 252) continue;
      const R = data[p], G = data[p + 1], B = data[p + 2];
      const mx = Math.max(R, G, B), mn = Math.min(R, G, B);
      if (mx - mn > 70) continue; // strongly coloured (e.g. gold foil) – ignore
      r += R; g += G; b += B; c++;
    }
    let gain = [1, 1, 1];
    if (c >= Math.max(20, n * 0.005)) {
      r /= c; g /= c; b /= c;
      const avg = (r + g + b) / 3;
      const strength = 1.0;
      gain = [avg / r, avg / g, avg / b].map(x => {
        const v = 1 + (x - 1) * strength;
        return Math.min(1.35, Math.max(0.75, v));
      });
    }
    // gentle levels: never stretch more than needed
    const bl = Math.min(black, 40);
    const wh = Math.max(white, 190);
    return { gain, black: round2(bl), white: round2(wh) };
  }

  function round2(x) { return Math.round(x * 100) / 100; }

  /* "Auto": slider values worked out for THIS photo (after the white balance / levels of analyseAuto):
     a dull photo gets more contrast, a dark one more light, a grey one more colour, a cast a little warmth.
     Kept gentle, so dark papers stay dark and gold stays gold. */
  function autoValues(data, auto) {
    const buf = applyAdj(new Uint8ClampedArray(data), { auto });
    const n = buf.length / 4;
    let sl = 0, sl2 = 0, ss = 0, sw = 0, cs = 0, cw = 0;
    for (let p = 0; p < buf.length; p += 4) {
      const R = buf[p], G = buf[p + 1], B = buf[p + 2];
      const L = 0.299 * R + 0.587 * G + 0.114 * B;
      sl += L; sl2 += L * L;
      const mx = Math.max(R, G, B), mn = Math.min(R, G, B);
      if (mx > 40) { ss += (mx - mn) / mx; cs++; }
      if (mx - mn < 40 && L > 60 && L < 235) { sw += R - B; cw++; }
    }
    const mean = sl / n, sd = Math.sqrt(Math.max(0, sl2 / n - mean * mean));
    const sat = cs ? ss / cs : 0.3, cast = cw ? sw / cw : 0;
    const lim = (v, a, b) => Math.round(Math.max(a, Math.min(b, v)));
    return {
      bright: lim((132 - mean) * 0.5, -20, 35),
      contrast: lim((58 - sd) * 0.7, -5, 25),
      warmth: lim(-cast * 0.6, -12, 12),
      sat: lim((0.32 - sat) * 70, -10, 20),
      sharp: 15
    };
  }

  /* Applies adjustments in place to an RGBA buffer. */
  function applyAdj(data, adj) {
    if (!adj) return data;
    const a = adj.auto;
    const gain = a ? a.gain : [1, 1, 1];
    const black = a ? a.black : 0;
    const white = a ? a.white : 255;
    const range = Math.max(1, white - black);
    const st = adj.style || {};
    const v = k => (adj[k] || 0) + (st[k] || 0);
    const expo = Math.pow(2, v('bright') / 100);
    const con = 1 + v('contrast') / 100;
    const warm = v('warmth') * 0.35;
    const sat = 1 + v('sat') / 100;
    const lut = new Uint8ClampedArray(256 * 3);
    // build one LUT per channel for gain+levels+brightness+contrast+warmth
    for (let ch = 0; ch < 3; ch++) {
      for (let v = 0; v < 256; v++) {
        let x = v * gain[ch];
        x = (x - black) * 255 / range;
        x = x * expo;
        x = (x - 128) * con + 128;
        if (ch === 0) x += warm;
        if (ch === 2) x -= warm;
        lut[ch * 256 + v] = x;
      }
    }
    const doSat = Math.abs(sat - 1) > 1e-3;
    for (let p = 0; p < data.length; p += 4) {
      let R = lut[data[p]], G = lut[256 + data[p + 1]], B = lut[512 + data[p + 2]];
      if (doSat) {
        const L = 0.299 * R + 0.587 * G + 0.114 * B;
        R = L + (R - L) * sat; G = L + (G - L) * sat; B = L + (B - L) * sat;
      }
      data[p] = R; data[p + 1] = G; data[p + 2] = B;
    }
    return data;
  }

  /* ---------- sharpness (unsharp mask, 3x3) ---------- */
  function sharpen(data, w, h, amount) {
    const a = (amount || 0) / 100 * 1.2;
    if (a <= 0) return data;
    const src = new Uint8ClampedArray(data);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = (y * w + x) * 4;
        for (let c = 0; c < 3; c++) {
          const i = p + c;
          const blur = (src[i - 4] + src[i + 4] + src[i - w * 4] + src[i + w * 4] + 4 * src[i]) / 8;
          data[i] = src[i] + (src[i] - blur) * a * 2;
        }
      }
    }
    return data;
  }

  /* ---------- style: make a photo look like the favourite photos ----------
     stats() measures brightness, contrast, warm/cool cast and colourfulness.
     matchStyle() works out slider values (same units as the sliders) that bring a photo,
     already white-balanced by the auto colours, close to the favourites – separately for every
     photo, so a dark photo is lifted more and a bright one less. */
  function stats(data) {
    let sl = 0, sl2 = 0, rb = 0, sat = 0, n = 0;
    for (let p = 0; p < data.length; p += 4) {
      const R = data[p], G = data[p + 1], B = data[p + 2];
      const L = 0.299 * R + 0.587 * G + 0.114 * B;
      sl += L; sl2 += L * L; rb += R - B; sat += Math.max(R, G, B) - Math.min(R, G, B); n++;
    }
    const mean = sl / n;
    return { mean, std: Math.sqrt(Math.max(1, sl2 / n - mean * mean)), rb: rb / n, sat: sat / n };
  }
  function averageStats(list) {
    const n = list.length || 1;
    const o = { mean: 0, std: 0, rb: 0, sat: 0 };
    for (const s of list) for (const k in o) o[k] += s[k] / n;
    return o;
  }
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  function matchStyle(data, auto, target, strength, learned) {
    const k = clamp(strength ?? 0.8, 0, 1);
    let style = { bright: 0, contrast: 0, warmth: 0, sat: 0 };
    for (let it = 0; it < 3; it++) {
      const buf = applyAdj(new Uint8ClampedArray(data), { auto, style });
      const s = stats(buf);
      style = {
        bright: style.bright + 100 * Math.log2(clamp(target.mean, 10, 245) / clamp(s.mean, 10, 245)),
        contrast: style.contrast + (clamp(target.std / s.std, 0.6, 1.6) - 1) * 100,
        warmth: style.warmth + (target.rb - s.rb) / 0.7,
        sat: style.sat + (clamp(target.sat / Math.max(1, s.sat), 0.6, 1.6) - 1) * 100
      };
    }
    // Brightness and contrast follow the favourites closely. Warmth and colourfulness only a little:
    // the white balance already handles the light, and a gold job must stay gold.
    const lim = { bright: 100, contrast: 40, warmth: 15, sat: 20 };
    const share = { bright: 1, contrast: 1, warmth: 0.35, sat: 0.35 };
    const out = {};
    for (const key of Object.keys(lim)) {
      const x = clamp(style[key] * share[key], -lim[key], lim[key]) * k + ((learned && learned[key]) || 0);
      out[key] = Math.round(clamp(x, -100, 100));
    }
    return out;
  }

  /* ---------- crop ---------- */
  function aspectRatio(aspect) {
    const a = shape(aspect);
    return a.w / a.h;
  }
  /* Crop with straightening.
     The photo (W x H) is turned by crop.angle degrees around its centre. The crop rectangle is
     given in that turned frame (same W x H box) and is always kept inside the turned photo,
     so no empty corners can appear. Returns {x, y, w, h, angle}. */
  function insideTurned(W, H, angle, cx, cy, w, h) {
    const a = angle * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    for (const [dx, dy] of [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]) {
      const x = cx + dx - W / 2, y = cy + dy - H / 2;
      // back into the original photo
      const ox = x * c + y * s, oy = -x * s + y * c;
      if (Math.abs(ox) > W / 2 + 1e-6 || Math.abs(oy) > H / 2 + 1e-6) return false;
    }
    return true;
  }
  function cropRect(W, H, crop) {
    const ar = aspectRatio(crop.aspect);
    const angle = Math.max(-45, Math.min(45, crop.angle || 0));
    let cw, ch;
    if (W / H > ar) { ch = H; cw = H * ar; } else { cw = W; ch = W / ar; }
    if (angle) {
      // largest size (same shape) that fits in the turned photo when centred
      const a = Math.abs(angle) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const k = Math.min((W / 2) / ((cw / 2) * c + (ch / 2) * s), (H / 2) / ((cw / 2) * s + (ch / 2) * c));
      if (k < 1) { cw *= k; ch *= k; }
    }
    const z = Math.max(1, crop.zoom || 1);
    cw /= z; ch /= z;
    let cx = (crop.cx ?? 0.5) * W, cy = (crop.cy ?? 0.5) * H;
    cx = Math.min(Math.max(cw / 2, cx), W - cw / 2);
    cy = Math.min(Math.max(ch / 2, cy), H - ch / 2);
    if (angle && !insideTurned(W, H, angle, cx, cy, cw, ch)) {
      // slide the centre towards the middle until it fits
      let lo = 0, hi = 1;
      for (let i = 0; i < 30; i++) {
        const m = (lo + hi) / 2;
        const tx = cx + (W / 2 - cx) * m, ty = cy + (H / 2 - cy) * m;
        if (insideTurned(W, H, angle, tx, ty, cw, ch)) hi = m; else lo = m;
      }
      cx = cx + (W / 2 - cx) * hi; cy = cy + (H / 2 - cy) * hi;
    }
    return { x: cx - cw / 2, y: cy - ch / 2, w: cw, h: ch, angle };
  }
  /* Keeps the centre inside the allowed area (after a drag). */
  function clampCrop(W, H, crop) {
    const r = cropRect(W, H, crop);
    return Object.assign({}, crop, { cx: (r.x + r.w / 2) / W, cy: (r.y + r.h / 2) / H });
  }
  /* Canvas drawing: maps the crop rectangle of a W x H photo onto a canvas of outW x outH. */
  function drawCropped(ctx, src, W, H, r, outW, outH) {
    ctx.save();
    ctx.scale(outW / r.w, outH / r.h);
    ctx.translate(-r.x, -r.y);
    if (r.angle) { ctx.translate(W / 2, H / 2); ctx.rotate(r.angle * Math.PI / 180); ctx.translate(-W / 2, -H / 2); }
    ctx.drawImage(src, 0, 0, W, H);
    ctx.restore();
  }
  function outputSize(aspect) {
    const a = shape(aspect);
    return { w: a.outW, h: a.outH };
  }
  /* Posted sizes: Instagram takes up to 1440 px wide, Facebook shows up to 2048 px. */
  const IG_W = 1440, FB_W = 2048;
  /* Final size for a platform: as wide as asked, never wider than the crop has real pixels,
     never under the usual 1080 px. */
  function finalSize(aspect, cropW, maxW) {
    const a = shape(aspect);
    const w = Math.max(a.outW, Math.min(maxW || a.outW, Math.floor(cropW || 0)));
    return { w, h: Math.round(w * a.outH / a.outW) };
  }
  /* Light sharpening after making the photo smaller (the Sharpness slider adds to it): the browser's resize is a
     little soft, more so the more it shrinks. Measured against a top-quality (Lanczos) resize of a 3024 px photo:
     about 12 at 2/3 size (Facebook 2048), about 45 at half size (Instagram 1440); kept at most 40. */
  function outSharp(scale) { return Math.round(Math.max(6, Math.min(40, 12 + (0.68 - (scale || 1)) * 160))); }
  /* The posted photo: the crop (with straightening) drawn in one step from all the photo's pixels at high quality.
     (Measured: one step is closer to a top-quality resize than halving step by step.) The canvas is ready for getImageData. */
  function renderCrop(make, src, W, H, r, outW, outH) {
    const out = make(outW, outH);
    const x = out.getContext('2d', { willReadFrequently: true });
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
    drawCropped(x, src, W, H, r, outW, outH);
    return out;
  }

  /* ---------- the same colours for a video ----------
     applyAdj only changes each pixel by its own colour, so it can be written as a 3D table (.cube) that ffmpeg
     uses on every frame of the video. 52 points per colour: every point is a whole number (0, 5, 10 … 255),
     so the table gives exactly the photo's colours there and smooth values in between. Red changes fastest. */
  function cubeLUT(adj, n) {
    n = n || 52;
    const step = 255 / (n - 1), N = n * n * n;
    const data = new Uint8ClampedArray(N * 4);
    for (let b = 0, i = 0; b < n; b++) for (let g = 0; g < n; g++) for (let r = 0; r < n; r++, i += 4) {
      data[i] = Math.round(r * step); data[i + 1] = Math.round(g * step); data[i + 2] = Math.round(b * step); data[i + 3] = 255;
    }
    applyAdj(data, adj);
    const lines = ['TITLE "SocialPost"', `LUT_3D_SIZE ${n}`, 'DOMAIN_MIN 0.0 0.0 0.0', 'DOMAIN_MAX 1.0 1.0 1.0'];
    const f = x => (x / 255).toFixed(5);
    for (let i = 0; i < N * 4; i += 4) lines.push(`${f(data[i])} ${f(data[i + 1])} ${f(data[i + 2])}`);
    return lines.join('\n') + '\n';
  }

  /* ---------- duplicate fingerprints (difference hash) ----------
     gray: Float/Uint array of 9x8 luminance values (row-major). */
  function dHashFromGray9x8(gray) {
    let bits = '';
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        bits += gray[y * 9 + x] > gray[y * 9 + x + 1] ? '1' : '0';
      }
    }
    let hex = '';
    for (let i = 0; i < 64; i += 4) hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
    return hex;
  }
  /* Box-filter an RGBA buffer (w x h) down to 9x8 grey and hash it. */
  function dHashRGBA(data, w, h) {
    const gray = new Float32Array(72);
    for (let gy = 0; gy < 8; gy++) {
      for (let gx = 0; gx < 9; gx++) {
        const x0 = Math.floor(gx * w / 9), x1 = Math.max(x0 + 1, Math.floor((gx + 1) * w / 9));
        const y0 = Math.floor(gy * h / 8), y1 = Math.max(y0 + 1, Math.floor((gy + 1) * h / 8));
        let s = 0, c = 0;
        for (let y = y0; y < y1; y++) {
          for (let x = x0; x < x1; x++) {
            const p = (y * w + x) * 4;
            s += 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]; c++;
          }
        }
        gray[gy * 9 + gx] = s / c;
      }
    }
    return dHashFromGray9x8(gray);
  }
  function hamming(a, b) {
    if (!a || !b || a.length !== b.length) return 64;
    let d = 0;
    for (let i = 0; i < a.length; i++) {
      let x = parseInt(a[i], 16) ^ parseInt(b[i], 16);
      while (x) { d += x & 1; x >>= 1; }
    }
    return d;
  }
  /* Smallest distance between two sets of hashes (full image + centre crop). */
  function minDistance(hashesA, hashesB) {
    let best = 64;
    for (const a of hashesA || []) for (const b of hashesB || []) best = Math.min(best, hamming(a, b));
    return best;
  }

  return { autoValues, ASPECTS, REEL, cubeLUT, insideTurned, drawCropped, defaultAdj, sharpen, stats, averageStats, matchStyle, defaultCrop, analyseAuto, applyAdj, cropRect, clampCrop, outputSize, finalSize, renderCrop, outSharp, IG_W, FB_W,
    aspectRatio, dHashRGBA, dHashFromGray9x8, hamming, minDistance };
});
