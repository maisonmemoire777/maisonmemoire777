// Run from the frontend folder:  node src/scripts/measure-envelope-art.mjs
// Prints the numbers used by src/constants/envelopeArt.js and writes them to
// src/scripts/envelope-art-measurements.json so they can be copied across.
// Requires: npm install --no-save pngjs

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PNG } from 'pngjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(here, '..', 'assets', 'envelope');

function toGrey(x, y, W, data) {
  const i = (y * W + x) * 4;
  const a = data[i + 3];
  if (a < 40) return null;
  return 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
}

/**
 * The flap of a front-facing envelope is bounded by two straight seams that
 * run from the top-left and top-right corners down to a single point on the
 * vertical centre line. We score every candidate point by the mean gradient
 * magnitude sampled exactly along those two lines, and keep the best one.
 * Confidence compares that score against the image's median gradient.
 */
function detectApex(file) {
  const png = PNG.sync.read(fs.readFileSync(`${dir}/${file}`));
  const { width: CW, height: CH, data } = png;

  let minX = CW, maxX = -1, minY = CH, maxY = -1;
  for (let y = 0; y < CH; y += 1) {
    for (let x = 0; x < CW; x += 1) {
      if (data[(y * CW + x) * 4 + 3] > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const cx = minX + bw / 2;

  // pre-compute vertical gradient magnitude map over the bbox
  const gm = new Float64Array(bw * bh);
  for (let y = 0; y < bh; y += 1) {
    for (let x = 0; x < bw; x += 1) {
      const top = toGrey(minX + x, minY + y, CW, data);
      const bot = toGrey(minX + x, minY + Math.min(y + 1, bh - 1), CW, data);
      gm[y * bw + x] = top !== null && bot !== null ? Math.abs(top - bot) : 0;
    }
  }

  const sorted = Array.from(gm).filter((v) => v > 0).sort((a, b) => a - b);
  const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;

  const scoreLine = (x0, y0, x1, y1) => {
    const steps = 220;
    let sum = 0;
    let n = 0;
    for (let s = 0; s <= steps; s += 1) {
      const t = s / steps;
      const x = Math.round(x0 + (x1 - x0) * t);
      const y = Math.round(y0 + (y1 - y0) * t);
      if (y < 0 || y >= bh) continue;
      // sample a 3px band perpendicular-ish for tolerance
      for (let o = -1; o <= 1; o += 1) {
        const yy = Math.min(bh - 1, Math.max(0, y + o));
        sum += gm[yy * bw + Math.min(bw - 1, Math.max(0, x))];
        n += 1;
      }
    }
    return n ? sum / n : 0;
  };

  let best = { apex: 0.56, score: -1 };
  for (let apex = 0.2; apex <= 0.72; apex += 0.005) {
    const ay = apex * bh;
    const left = scoreLine(0, 0, bw / 2, ay);
    const right = scoreLine(bw - 1, 0, bw / 2, ay);
    const score = Math.min(left, right);
    if (score > best.score) best = { apex, score, left, right };
  }

  const confidence = median > 0 ? best.score / median : 0;

  // colour just inside the flap (a thin band above the apex)
  const sample = (x0, y0, x1, y1) => {
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) {
        const i = ((minY + y) * CW + (minX + x)) * 4;
        if (data[i + 3] < 40) continue;
        r += data[i]; g += data[i + 1]; b += data[i + 2]; n += 1;
      }
    }
    return n ? [Math.round(r / n), Math.round(g / n), Math.round(b / n)] : null;
  };

  const apexY = Math.round(best.apex * bh);
  return {
    file,
    canvas: [CW, CH],
    bbox: { minX, minY, w: bw, h: bh },
    aspect: +(bw / bh).toFixed(4),
    apex: +best.apex.toFixed(3),
    confidence: +confidence.toFixed(2),
    score: +best.score.toFixed(1),
    median: +median.toFixed(2),
    leftScore: +best.left.toFixed(1),
    rightScore: +best.right.toFixed(1),
    flap: sample(Math.round(bw * 0.3), Math.round(bh * 0.06), Math.round(bw * 0.7), Math.round(bh * 0.16)),
    body: sample(Math.round(bw * 0.12), Math.round(bh * 0.86), Math.round(bw * 0.88), Math.round(bh * 0.96)),
    belowApex: sample(Math.round(cx - 12), apexY + 6, Math.round(cx + 12), apexY + 18),
  };
}

const out = [];
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort()) {
  const a = detectApex(file);
  out.push(a);
  console.log(
    `${a.file.padEnd(14)} aspect=${String(a.aspect).padEnd(6)} apex=${String(a.apex).padEnd(6)} ` +
    `conf=${String(a.confidence).padEnd(5)} L/R=${a.leftScore}/${a.rightScore} median=${a.median} ` +
    `flap=${JSON.stringify(a.flap)} body=${JSON.stringify(a.body)}`,
  );
}

fs.writeFileSync(
  path.join(here, 'envelope-art-measurements.json'),
  JSON.stringify(out, null, 2),
);
