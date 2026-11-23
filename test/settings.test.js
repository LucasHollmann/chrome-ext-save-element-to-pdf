import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  DEFAULT_AUTO_SEARCH_DELAY_MS,
  MAX_AUTO_SEARCH_DELAY_MS,
  normalizeAutoSearchDelayMs,
} from '../src/shared/settings.js';

describe('normalizeAutoSearchDelayMs', () => {
  it('uses a 3-second default for invalid values', () => {
    assert.equal(normalizeAutoSearchDelayMs(undefined), DEFAULT_AUTO_SEARCH_DELAY_MS);
    assert.equal(normalizeAutoSearchDelayMs(Number.NaN), DEFAULT_AUTO_SEARCH_DELAY_MS);
  });

  it('allows zero and rounds fractional milliseconds', () => {
    assert.equal(normalizeAutoSearchDelayMs(0), 0);
    assert.equal(normalizeAutoSearchDelayMs(1234.6), 1235);
  });

  it('keeps the delay within the supported range', () => {
    assert.equal(normalizeAutoSearchDelayMs(-1), 0);
    assert.equal(
      normalizeAutoSearchDelayMs(MAX_AUTO_SEARCH_DELAY_MS + 1),
      MAX_AUTO_SEARCH_DELAY_MS,
    );
  });
});
