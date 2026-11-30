import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import {
  LICENSE_WHITELIST,
  isAllowedLicense,
  normalizeLicense,
} from '../../scripts/collect/license';
import { dedupe, hamming } from '../../scripts/collect/dedupe';
import { monsterShouldRise, nextPhase, SIT_THRESHOLD } from '../../src/interactions/labMonster';
import type { MonsterPhase } from '../../src/interactions/labMonster';

describe('property: license whitelist', () => {
  it('normalizeLicense returns null or a whitelisted id', () => {
    fc.assert(
      fc.property(fc.string(), fc.option(fc.string(), { nil: undefined }), (raw, v) => {
        const r = normalizeLicense(raw, v);
        expect(r === null || isAllowedLicense(r)).toBe(true);
      }),
    );
  });
  it('rejects NC, ND and SA variants', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('nc', 'nd', 'sa'),
        fc.constantFrom('3.0', '4.0'),
        (flag, ver) => normalizeLicense(`by-${flag}`, ver) === null,
      ),
    );
  });
  it('accepts every whitelisted id', () => {
    for (const l of LICENSE_WHITELIST) expect(isAllowedLicense(l)).toBe(true);
  });
});

describe('property: dedupe', () => {
  const item = fc.record({
    id: fc.uuid(),
    sha256: fc.constantFrom('a', 'b', 'c', 'd'),
    width: fc.integer({ min: 1, max: 100 }),
    height: fc.integer({ min: 1, max: 100 }),
  });
  it('keeps one item per hash and partitions the input', () => {
    fc.assert(
      fc.property(fc.array(item, { maxLength: 20 }), (items) => {
        const { kept, dropped } = dedupe(items);
        expect(kept.length + dropped.length).toBe(items.length);
        expect(new Set(kept.map((k) => k.sha256)).size).toBe(kept.length);
        expect(new Set(items.map((i) => i.sha256)).size).toBe(kept.length);
      }),
    );
  });
  it('is idempotent', () => {
    fc.assert(
      fc.property(fc.array(item, { maxLength: 20 }), (items) => {
        const once = dedupe(items).kept;
        expect(dedupe(once).dropped).toHaveLength(0);
      }),
    );
  });
  it('hamming is symmetric and zero for equal hashes', () => {
    const hex = fc.stringMatching(/^[0-9a-f]{16}$/);
    fc.assert(
      fc.property(hex, hex, (a, b) => {
        expect(hamming(a, b)).toBe(hamming(b, a));
        expect(hamming(a, a)).toBe(0);
      }),
    );
  });
});

describe('property: lab monster', () => {
  it('rises only when live and above the threshold', () => {
    fc.assert(
      fc.property(fc.double({ min: -1000, max: 1000, noNaN: true }), fc.boolean(), (v, live) => {
        expect(monsterShouldRise(v, live)).toBe(live && v > SIT_THRESHOLD);
      }),
    );
  });
  it('lies down when not rising and never walks without motion', () => {
    const phase = fc.constantFrom<MonsterPhase>('lying', 'sitting', 'walking');
    fc.assert(
      fc.property(phase, fc.boolean(), fc.boolean(), fc.nat(10000), (p, rise, canWalk, ms) => {
        const n = nextPhase(p, rise, canWalk, ms);
        if (!rise) expect(n).toBe('lying');
        if (!canWalk) expect(n).not.toBe('walking');
      }),
    );
  });
});
