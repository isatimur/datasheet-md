// A dimension drawing as inline SVG: front, top and side views of a box or a
// cylinder, drawn to scale from width, height and depth, with dimension lines.
// Colours come from CSS variables, so every theme restyles the drawing.
// Every number and label is escaped.

import { esc, fmt } from './text.mjs';

const r1 = (n) => Math.round(n * 10) / 10;
const CW = 720;
const CH = 400;
const ML = 92;
const MR = 34;
const MT = 30;
const MB = 62;
const GAP = 42;
const OFFSET = 30;

/** A small filled arrowhead at (x, y) pointing in direction 'l', 'r', 'u' or 'd'. */
function arrow(x, y, dir) {
  const L = 9;
  const W = 3.4;
  const pts = {
    l: [[x, y], [x + L, y - W], [x + L, y + W]],
    r: [[x, y], [x - L, y - W], [x - L, y + W]],
    u: [[x, y], [x - W, y + L], [x + W, y + L]],
    d: [[x, y], [x - W, y - L], [x + W, y - L]],
  }[dir];
  return `<path class="d-arrow" d="M${pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join('L')}Z"/>`;
}

/** A horizontal dimension line from x1 to x2 at height y, with extension lines down from yFrom. */
function dimH(x1, x2, y, yFrom, label) {
  const mid = (x1 + x2) / 2;
  return `<g class="d-dim"><path class="d-ext" d="M${r1(x1)} ${r1(yFrom + 4)}V${r1(y + 6)}M${r1(x2)} ${r1(yFrom + 4)}V${r1(y + 6)}"/>` +
    `<path class="d-line" d="M${r1(x1)} ${r1(y)}H${r1(x2)}"/>${arrow(x1, y, 'l')}${arrow(x2, y, 'r')}` +
    `<text class="d-txt" x="${r1(mid)}" y="${r1(y - 7)}" text-anchor="middle">${esc(label)}</text></g>`;
}

/**
 * A vertical dimension line from y1 to y2 at x, with extension lines from xFrom.
 * The line sits left of the view by default, or right of it when `right` is set.
 */
function dimV(y1, y2, x, xFrom, label, right = false) {
  const mid = (y1 + y2) / 2;
  const s = right ? 1 : -1;
  return `<g class="d-dim"><path class="d-ext" d="M${r1(xFrom + 4 * s)} ${r1(y1)}H${r1(x + 6 * s)}M${r1(xFrom + 4 * s)} ${r1(y2)}H${r1(x + 6 * s)}"/>` +
    `<path class="d-line" d="M${r1(x)} ${r1(y1)}V${r1(y2)}"/>${arrow(x, y1, 'u')}${arrow(x, y2, 'd')}` +
    `<text class="d-txt" transform="translate(${r1(x + 8 * s)} ${r1(mid)}) rotate(-90)" text-anchor="middle">${esc(label)}</text></g>`;
}

/** Centre lines (dash-dot) through a view. */
function centre(x, y, w, h) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return `<path class="d-ctr" d="M${r1(cx)} ${r1(y - 7)}V${r1(y + h + 7)}M${r1(x - 7)} ${r1(cy)}H${r1(x + w + 7)}"/>`;
}

/**
 * Draw the three views. `d` holds width, height, depth, unit, shape and radius.
 * `L` holds the labels for the view names and the diameter sign.
 */
export function drawDimensions(d, L) {
  const unit = d.unit || 'mm';
  const cyl = d.shape === 'cylinder';
  const W = d.width;
  const H = d.height;
  const D = cyl ? d.width : d.depth;
  const availW = CW - ML - MR;
  const availH = CH - MT - MB;
  const s = Math.min((availW - GAP) / (W + D), (availH - GAP) / (H + D));
  const drawW = s * (W + D) + GAP;
  const drawH = s * (H + D) + GAP;
  const ox = ML + (availW - drawW) / 2;
  const oy = MT + (availH - drawH) / 2;
  const fw = s * W;
  const fh = s * H;
  const sd = s * D;
  const fx = ox;
  const fy = oy + sd + GAP;
  const sx = fx + fw + GAP;
  const ty = oy;
  const rad = Math.max(0, Math.min((d.radius || 0) * s, fw / 2, fh / 2, sd / 2));
  const rx = r1(rad);

  const views = [];
  const box = (x, y, w, h) => {
    const inset = Math.min(5, w / 4, h / 4);
    return `<rect class="d-body" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}"/>` +
      `<rect class="d-hid" x="${r1(x + inset)}" y="${r1(y + inset)}" width="${r1(Math.max(0, w - 2 * inset))}" height="${r1(Math.max(0, h - 2 * inset))}" rx="${r1(Math.max(0, rad - inset))}"/>`;
  };
  // Front view.
  views.push(box(fx, fy, fw, fh), centre(fx, fy, fw, fh));
  // Side view.
  views.push(box(sx, fy, sd, fh), centre(sx, fy, sd, fh));
  // Top view: a circle for a cylinder, a box otherwise.
  if (cyl) {
    const cx = fx + fw / 2;
    const cy = ty + sd / 2;
    views.push(
      `<circle class="d-body" cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(fw / 2)}"/><circle class="d-hid" cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(Math.max(0, fw / 2 - 5))}"/>`,
      centre(fx, ty, fw, sd),
    );
  } else views.push(box(fx, ty, fw, sd), centre(fx, ty, fw, sd));

  // Projection lines join the views.
  const proj = `<path class="d-proj" d="M${r1(fx)} ${r1(ty + sd + 3)}V${r1(fy - 3)}M${r1(fx + fw)} ${r1(ty + sd + 3)}V${r1(fy - 3)}` +
    `M${r1(fx + fw + 3)} ${r1(fy)}H${r1(sx - 3)}M${r1(fx + fw + 3)} ${r1(fy + fh)}H${r1(sx - 3)}"/>`;

  const wText = `${cyl ? 'Ø ' : ''}${fmt(W)} ${unit}`;
  const dimY = fy + fh + OFFSET;
  const dims =
    dimH(fx, fx + fw, dimY, fy + fh, wText) +
    (cyl ? '' : dimH(sx, sx + sd, dimY, fy + fh, `${fmt(D)} ${unit}`) + dimV(ty, ty + sd, fx + fw + OFFSET, fx + fw, `${fmt(D)} ${unit}`, true)) +
    dimV(fy, fy + fh, fx - OFFSET, fx, `${fmt(H)} ${unit}`);

  const names =
    `<text class="d-view" x="${r1(fx)}" y="${r1(fy - 9)}">${esc(L.front)}</text>` +
    `<text class="d-view" x="${r1(sx)}" y="${r1(fy - 9)}">${esc(L.side)}</text>` +
    `<text class="d-view" x="${r1(fx)}" y="${r1(ty - 9)}">${esc(L.top)}</text>`;

  const title = `${cyl ? 'Ø ' : ''}${fmt(W)} × ${fmt(H)}${cyl ? '' : ` × ${fmt(D)}`} ${unit}`;
  return `<svg class="dim-svg" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">` +
    `<title>${esc(title)}</title>${proj}${views.join('')}${dims}${names}</svg>`;
}
