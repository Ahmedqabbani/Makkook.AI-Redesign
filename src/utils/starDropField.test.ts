import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeStarOpacity,
  createStarDropField,
  stepStarDropField,
} from './starDropField';

test('createStarDropField generates sparse all-orange tailed drops with shallow top-left to high-right angle', () => {
  const first = createStarDropField(1440, 900, { seed: 42 });
  const second = createStarDropField(1440, 900, { seed: 42 });

  assert.deepEqual(first, second);
  assert.ok(first.length >= 2 && first.length <= 4);

  for (const star of first) {
    assert.equal(star.kind, 'drop');
    assert.equal(star.warmAccent, true);
    assert.ok(star.tailLength > 0);
    assert.ok(star.speedX > 0 && star.speedY > 0);
    // Shallow slope: horizontal velocity exceeds vertical velocity so streaks aim higher on the right
    assert.ok(
      star.speedY / star.speedX <= 0.42,
      `expected shallow downward slope, got ${star.speedY / star.speedX}`,
    );
    assert.ok(star.x >= 0 && star.x <= 1440);
    assert.ok(star.y >= 0 && star.y <= 900);
  }
});

test('stepStarDropField advances drops down-right and respawns along top-left/upper-left after exit', () => {
  const field = createStarDropField(1440, 900, { seed: 7, dropCount: 2 });

  const midScreen = [{ ...field[0], x: 200, y: 200 }];
  const moved = stepStarDropField(midScreen, 1440, 900, 0.05);
  assert.ok(moved[0].x > 200);
  assert.ok(moved[0].y > 200);
  assert.ok(moved[0].x - 200 > moved[0].y - 200);

  const pastRight = [
    {
      ...field[1],
      x: 1620,
      y: 420,
      tailLength: 70,
    },
  ];
  const wrapped = stepStarDropField(pastRight, 1440, 900, 0.05);
  assert.ok(wrapped[0].x < 0 || wrapped[0].y < 0);
});

test('computeStarOpacity stays bounded cleanly', () => {
  const field = createStarDropField(1440, 900, { seed: 9 });
  for (const star of field) {
    for (const t of [0, 0.5, 1.5, 3.2, 6.0]) {
      const alpha = computeStarOpacity(star, t);
      assert.ok(alpha >= 0.18 && alpha <= 0.9);
    }
  }
});
