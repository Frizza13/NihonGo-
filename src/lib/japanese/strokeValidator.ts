import type { Point2D } from './svgPath';

export type StrokeValidationReason = 'ok' | 'too_short' | 'wrong_direction' | 'off_shape';

export interface StrokeValidationResult {
  isMatch: boolean;
  reason: StrokeValidationReason;
  feedback: string;
  averageDistance: number;
}

export function polylineLength(points: Point2D[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return total;
}

export function resamplePolyline(points: Point2D[], count = 24): Point2D[] {
  if (points.length === 0) return [];
  if (points.length === 1) return Array.from({ length: count }, () => ({ ...points[0] }));

  const totalLen = polylineLength(points);
  if (totalLen < 0.001) return Array.from({ length: count }, () => ({ ...points[0] }));

  const step = totalLen / (count - 1);
  const resampled: Point2D[] = [{ ...points[0] }];
  let accum = 0;
  let prev = points[0];

  for (let i = 1; i < points.length; i++) {
    let cur = points[i];
    let segLen = Math.hypot(cur.x - prev.x, cur.y - prev.y);

    while (accum + segLen >= step && resampled.length < count) {
      const ratio = (step - accum) / segLen;
      const interp: Point2D = {
        x: prev.x + (cur.x - prev.x) * ratio,
        y: prev.y + (cur.y - prev.y) * ratio,
      };
      resampled.push(interp);
      prev = interp;
      segLen = Math.hypot(cur.x - prev.x, cur.y - prev.y);
      accum = 0;
    }
    accum += segLen;
    prev = cur;
  }

  while (resampled.length < count) {
    resampled.push({ ...points[points.length - 1] });
  }

  return resampled;
}

/**
 * Gentle, forgiving stroke validator operating in normalized 0..109 KanjiVG coordinates.
 * Never penalizes; provides warm guidance so learners can refine or continue freely.
 */
export function validateStroke(
  userPoints: Point2D[],
  templatePoints: Point2D[],
  options: { maxAvgDistance?: number; minLengthRatio?: number } = {},
): StrokeValidationResult {
  const maxAvgDistance = options.maxAvgDistance ?? 26;
  const minLengthRatio = options.minLengthRatio ?? 0.35;

  if (userPoints.length < 2 || templatePoints.length < 2) {
    return {
      isMatch: false,
      reason: 'too_short',
      feedback: 'Goresan terlalu pendek, coba tarik garis lebih mantap.',
      averageDistance: 999,
    };
  }

  const userLen = polylineLength(userPoints);
  const tplLen = polylineLength(templatePoints);

  if (userLen < Math.max(5, tplLen * minLengthRatio)) {
    return {
      isMatch: false,
      reason: 'too_short',
      feedback: 'Goresan terasa masih terlalu pendek. Coba ikuti panjang panduannya.',
      averageDistance: 999,
    };
  }

  // Check coarse direction (start -> end vector) when stroke is not a closed loop
  const uDx = userPoints[userPoints.length - 1].x - userPoints[0].x;
  const uDy = userPoints[userPoints.length - 1].y - userPoints[0].y;
  const tDx = templatePoints[templatePoints.length - 1].x - templatePoints[0].x;
  const tDy = templatePoints[templatePoints.length - 1].y - templatePoints[0].y;

  const uVecLen = Math.hypot(uDx, uDy);
  const tVecLen = Math.hypot(tDx, tDy);

  if (uVecLen > 8 && tVecLen > 8) {
    const dotCos = (uDx * tDx + uDy * tDy) / (uVecLen * tVecLen);
    if (dotCos < -0.15) {
      return {
        isMatch: false,
        reason: 'wrong_direction',
        feedback: 'Hampir pas, coba ikuti arah panah dari titik awal bernomor.',
        averageDistance: 999,
      };
    }
  }

  // Compare resampled shape points with generous tolerance
  const sampleCount = 24;
  const uSample = resamplePolyline(userPoints, sampleCount);
  const tSample = resamplePolyline(templatePoints, sampleCount);

  let sumDist = 0;
  for (let i = 0; i < sampleCount; i++) {
    sumDist += Math.hypot(uSample[i].x - tSample[i].x, uSample[i].y - tSample[i].y);
  }
  const averageDistance = sumDist / sampleCount;

  if (averageDistance > maxAvgDistance) {
    return {
      isMatch: false,
      reason: 'off_shape',
      feedback: 'Hampir pas! Coba lebih dekat dengan posisi dan lengkungan panduan.',
      averageDistance,
    };
  }

  return {
    isMatch: true,
    reason: 'ok',
    feedback: 'Bagus! Alur goresan sudah pas.',
    averageDistance,
  };
}
