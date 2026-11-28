import { describe, expect, it } from 'vitest';
import { sampleSvgPath } from '@/lib/japanese/svgPath';
import { validateStroke } from '@/lib/japanese/strokeValidator';

describe('strokeValidator', () => {
  const horizontalTemplate = sampleSvgPath('M20,30 L85,30', 12);

  it('accepts a forgiving stroke that follows direction and general shape', () => {
    const userStroke = [
      { x: 24, y: 34 },
      { x: 45, y: 31 },
      { x: 68, y: 28 },
      { x: 82, y: 33 },
    ];
    const result = validateStroke(userStroke, horizontalTemplate);
    expect(result.isMatch).toBe(true);
    expect(result.reason).toBe('ok');
  });

  it('rejects a stroke drawn in the reverse direction', () => {
    const reverseStroke = [
      { x: 84, y: 30 },
      { x: 60, y: 30 },
      { x: 22, y: 30 },
    ];
    const result = validateStroke(reverseStroke, horizontalTemplate);
    expect(result.isMatch).toBe(false);
    expect(result.reason).toBe('wrong_direction');
  });

  it('rejects a stroke that is far too short', () => {
    const shortStroke = [
      { x: 20, y: 30 },
      { x: 28, y: 30 },
    ];
    const result = validateStroke(shortStroke, horizontalTemplate);
    expect(result.isMatch).toBe(false);
    expect(result.reason).toBe('too_short');
  });

  it('rejects a stroke that is completely off-position', () => {
    const farStroke = [
      { x: 20, y: 92 },
      { x: 55, y: 94 },
      { x: 85, y: 90 },
    ];
    const result = validateStroke(farStroke, horizontalTemplate);
    expect(result.isMatch).toBe(false);
    expect(result.reason).toBe('off_shape');
  });
});
