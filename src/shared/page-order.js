/**
 * Ordena páginas de cima para baixo pela posição registrada no documento.
 * Páginas antigas, sem posição salva, permanecem ao final na ordem atual.
 *
 * @template {{ documentTop?: number }} T
 * @param {T[]} pages
 * @returns {T[]}
 */
export function sortPagesByScreenPosition(pages) {
  return pages
    .map((page, index) => ({ page, index }))
    .sort((a, b) => {
      const topA = Number.isFinite(a.page.documentTop) ? a.page.documentTop : Infinity;
      const topB = Number.isFinite(b.page.documentTop) ? b.page.documentTop : Infinity;
      return topA - topB || a.index - b.index;
    })
    .map(({ page }) => page);
}
