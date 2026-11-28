export interface Point2D {
  x: number;
  y: number;
}

function cubicPoint(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  t: number,
): Point2D {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

function quadPoint(p0: Point2D, p1: Point2D, p2: Point2D, t: number): Point2D {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

/**
 * Pure TypeScript SVG path sampler (works identically in browser & Node tests without DOM).
 */
export function sampleSvgPath(d: string, samplesPerSegment = 10): Point2D[] {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g);
  if (!tokens) return [];

  const points: Point2D[] = [];
  let i = 0;
  let cmd = '';
  let cur: Point2D = { x: 0, y: 0 };
  let startSub: Point2D = { x: 0, y: 0 };
  let prevCtrl: Point2D | null = null;

  const num = () => parseFloat(tokens[i++]);
  const pushPt = (pt: Point2D) => {
    const last = points[points.length - 1];
    if (!last || Math.hypot(last.x - pt.x, last.y - pt.y) > 0.01) {
      points.push(pt);
    }
  };

  while (i < tokens.length) {
    const tok = tokens[i];
    if (/^[a-zA-Z]$/.test(tok)) {
      cmd = tok;
      i += 1;
      if (cmd === 'Z' || cmd === 'z') {
        pushPt({ ...startSub });
        cur = { ...startSub };
        prevCtrl = null;
        continue;
      }
    } else {
      if (cmd === 'M') cmd = 'L';
      else if (cmd === 'm') cmd = 'l';
    }

    switch (cmd) {
      case 'M': {
        cur = { x: num(), y: num() };
        startSub = { ...cur };
        pushPt(cur);
        prevCtrl = null;
        break;
      }
      case 'm': {
        cur = { x: cur.x + num(), y: cur.y + num() };
        startSub = { ...cur };
        pushPt(cur);
        prevCtrl = null;
        break;
      }
      case 'L': {
        const next = { x: num(), y: num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          pushPt({ x: cur.x + (next.x - cur.x) * t, y: cur.y + (next.y - cur.y) * t });
        }
        cur = next;
        prevCtrl = null;
        break;
      }
      case 'l': {
        const next = { x: cur.x + num(), y: cur.y + num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          pushPt({ x: cur.x + (next.x - cur.x) * t, y: cur.y + (next.y - cur.y) * t });
        }
        cur = next;
        prevCtrl = null;
        break;
      }
      case 'H': {
        const next = { x: num(), y: cur.y };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          pushPt({ x: cur.x + (next.x - cur.x) * t, y: cur.y });
        }
        cur = next;
        prevCtrl = null;
        break;
      }
      case 'h': {
        const next = { x: cur.x + num(), y: cur.y };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          pushPt({ x: cur.x + (next.x - cur.x) * t, y: cur.y });
        }
        cur = next;
        prevCtrl = null;
        break;
      }
      case 'V': {
        const next = { x: cur.x, y: num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          pushPt({ x: cur.x, y: cur.y + (next.y - cur.y) * t });
        }
        cur = next;
        prevCtrl = null;
        break;
      }
      case 'v': {
        const next = { x: cur.x, y: cur.y + num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          const t = s / samplesPerSegment;
          pushPt({ x: cur.x, y: cur.y + (next.y - cur.y) * t });
        }
        cur = next;
        prevCtrl = null;
        break;
      }
      case 'C': {
        const c1 = { x: num(), y: num() };
        const c2 = { x: num(), y: num() };
        const end = { x: num(), y: num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          pushPt(cubicPoint(cur, c1, c2, end, s / samplesPerSegment));
        }
        prevCtrl = c2;
        cur = end;
        break;
      }
      case 'c': {
        const c1 = { x: cur.x + num(), y: cur.y + num() };
        const c2 = { x: cur.x + num(), y: cur.y + num() };
        const end = { x: cur.x + num(), y: cur.y + num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          pushPt(cubicPoint(cur, c1, c2, end, s / samplesPerSegment));
        }
        prevCtrl = c2;
        cur = end;
        break;
      }
      case 'S': {
        const c1 = prevCtrl
          ? { x: 2 * cur.x - prevCtrl.x, y: 2 * cur.y - prevCtrl.y }
          : { ...cur };
        const c2 = { x: num(), y: num() };
        const end = { x: num(), y: num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          pushPt(cubicPoint(cur, c1, c2, end, s / samplesPerSegment));
        }
        prevCtrl = c2;
        cur = end;
        break;
      }
      case 's': {
        const c1 = prevCtrl
          ? { x: 2 * cur.x - prevCtrl.x, y: 2 * cur.y - prevCtrl.y }
          : { ...cur };
        const c2 = { x: cur.x + num(), y: cur.y + num() };
        const end = { x: cur.x + num(), y: cur.y + num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          pushPt(cubicPoint(cur, c1, c2, end, s / samplesPerSegment));
        }
        prevCtrl = c2;
        cur = end;
        break;
      }
      case 'Q': {
        const c1 = { x: num(), y: num() };
        const end = { x: num(), y: num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          pushPt(quadPoint(cur, c1, end, s / samplesPerSegment));
        }
        prevCtrl = c1;
        cur = end;
        break;
      }
      case 'q': {
        const c1 = { x: cur.x + num(), y: cur.y + num() };
        const end = { x: cur.x + num(), y: cur.y + num() };
        for (let s = 1; s <= samplesPerSegment; s++) {
          pushPt(quadPoint(cur, c1, end, s / samplesPerSegment));
        }
        prevCtrl = c1;
        cur = end;
        break;
      }
      default: {
        i += 1;
        break;
      }
    }
  }

  return points;
}
