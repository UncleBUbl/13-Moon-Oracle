/**
 * Calendar verification — run with `npm test`.
 *
 * Imports the real TypeScript modules directly (Node >= 22.6 type
 * stripping; no test framework, no duplicated JS port to drift).
 * Every assertion is against a known Dreamspell reference point.
 */
import assert from 'node:assert/strict';
import { calculateKin, getMoonDate, getOracleBoard, signatureFromKin } from '../calendarUtils.ts';
import { generateReading, generateSync } from '../reading.ts';

let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log(`  ok — ${name}`);
}

console.log('13-Moon Oracle calendar verification');

// Anchor: 26 July 1987 = Kin 34, White Galactic Wizard.
check('anchor 1987-07-26 = Kin 34 White Galactic Wizard', () => {
  const kin = calculateKin(new Date(1987, 6, 26));
  assert.equal(kin.kinNumber, 34);
  assert.equal(kin.fullTitle, 'White Galactic Wizard');
});

// Known date: 20 Dec 2026 = Rhythmic Moon Day 8, Dali, Kin 116.
check('2026-12-20 = Rhythmic Moon Day 8, Dali, Kin 116 Yellow Crystal Warrior', () => {
  const md = getMoonDate(new Date(2026, 11, 20));
  assert.equal(md.moonName, 'Rhythmic');
  assert.equal(md.dayOfMonth, 8);
  assert.equal(md.dayName, 'Dali');
  const kin = calculateKin(new Date(2026, 11, 20));
  assert.equal(kin.kinNumber, 116);
  assert.equal(kin.fullTitle, 'Yellow Crystal Warrior');
});

// Day Out of Time: 25 July belongs to no moon.
check('2026-07-25 = Day Out of Time', () => {
  const md = getMoonDate(new Date(2026, 6, 25));
  assert.equal(md.isDayOutOfTime, true);
  // And 26 July opens the new year: Magnetic Moon Day 1.
  const ny = getMoonDate(new Date(2026, 6, 26));
  assert.equal(ny.moonName, 'Magnetic');
  assert.equal(ny.dayOfMonth, 1);
});

// Leap day: 29 Feb is 0.0 Hunab Ku, count pauses, 1 Mar = 28 Feb + 1 kin.
check('2028-02-29 = Hunab Ku pause; kin resumes +1 on 1 Mar', () => {
  const leap = getMoonDate(new Date(2028, 1, 29));
  assert.equal(leap.isLeapDay, true);
  assert.equal(calculateKin(new Date(2028, 1, 29)).kinNumber, 0);
  const feb28 = calculateKin(new Date(2028, 1, 28)).kinNumber;
  const mar1 = calculateKin(new Date(2028, 2, 1)).kinNumber;
  assert.equal(mar1, (feb28 % 260) + 1);
});

// Pre-anchor date works (negative direction, leap correction reversed).
check('pre-anchor 1980-01-01 computes and round-trips seal/tone', () => {
  const kin = calculateKin(new Date(1980, 0, 1));
  assert.ok(kin.kinNumber >= 1 && kin.kinNumber <= 260);
  const again = signatureFromKin(kin.kinNumber);
  assert.equal(again.fullTitle, kin.fullTitle);
  // One day later advances exactly one kin.
  const next = calculateKin(new Date(1980, 0, 2)).kinNumber;
  assert.equal(next, (kin.kinNumber % 260) + 1);
});

// Oracle board reference: Kin 17 Red Self-Existing Earth.
check('oracle Kin 17 = guide 173, analog 82, antipode 147, occult 244', () => {
  const b = getOracleBoard(17);
  assert.equal(b.destiny.fullTitle, 'Red Self-Existing Earth');
  assert.equal(b.guide.kinNumber, 173);
  assert.equal(b.analog.kinNumber, 82);
  assert.equal(b.antipode.kinNumber, 147);
  assert.equal(b.occult.kinNumber, 244);
});

// Guide reference: Kin 55 guide is Kin 159.
check('oracle Kin 55 guide = Kin 159', () => {
  assert.equal(getOracleBoard(55).guide.kinNumber, 159);
});

// Oracle invariants across the whole 260.
check('oracle invariants hold for all 260 kin', () => {
  for (let k = 1; k <= 260; k++) {
    const b = getOracleBoard(k);
    // Antipode 130 away, occult sums to 261.
    assert.equal((b.antipode.kinNumber - k + 260) % 260, 130);
    assert.equal(b.occult.kinNumber + k, 261);
    // Analog/guide share destiny tone; guide shares colour.
    assert.equal(b.analog.toneIndex, b.destiny.toneIndex);
    assert.equal(b.guide.toneIndex, b.destiny.toneIndex);
    assert.equal(b.guide.colorName, b.destiny.colorName);
    // Analog seal numbers sum to 19 (Sun = 0).
    const sum = ((b.destiny.sealIndex + 1) % 20) + ((b.analog.sealIndex + 1) % 20);
    assert.equal(sum, 19);
  }
});

// Deterministic reading: same inputs, same output, seal-specific.
check('deterministic reading is stable and seal-specific', () => {
  const args = {
    todayKin: calculateKin(new Date(2026, 11, 20)),
    personalKin: signatureFromKin(17),
    moonDate: getMoonDate(new Date(2026, 11, 20)),
    isGapDay: false
  };
  const a = generateReading(args);
  const b = generateReading(args);
  assert.deepEqual(a, b);
  assert.ok(a.biomass.includes('Sync with the ground')); // Earth action
  const sync = generateSync({ intention: 'finish the catalogue', ...args });
  assert.ok(sync.includes('finish the catalogue'));
  assert.ok(sync.includes('Kin 116'));
});

console.log(`\nAll ${passed} checks passed.`);
