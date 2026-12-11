import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { sortPagesByScreenPosition } from '../src/shared/page-order.js';

describe('sortPagesByScreenPosition', () => {
  it('ordena de cima para baixo e preserva a ordem em posições iguais', () => {
    const pages = [
      { id: 'later', documentTop: 240 },
      { id: 'first', documentTop: 40 },
      { id: 'same-position', documentTop: 40 },
    ];

    assert.deepEqual(
      sortPagesByScreenPosition(pages).map((page) => page.id),
      ['first', 'same-position', 'later'],
    );
  });

  it('mantém páginas antigas sem posição salva no fim, na ordem atual', () => {
    const pages = [
      { id: 'legacy-a' },
      { id: 'later', documentTop: 240 },
      { id: 'first', documentTop: 40 },
      { id: 'legacy-b', documentTop: Number.NaN },
    ];

    assert.deepEqual(
      sortPagesByScreenPosition(pages).map((page) => page.id),
      ['first', 'later', 'legacy-a', 'legacy-b'],
    );
  });
});
