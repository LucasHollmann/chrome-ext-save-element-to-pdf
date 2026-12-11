/**
 * Preferências da extensão, em `chrome.storage.local`.
 */

/** Resolução de referência do CSS: 1px equivale a 1/96 de polegada. */
export const CSS_DPI = 96;

/**
 * Presets de qualidade das imagens.
 *
 * `dpi` é a resolução alvo em relação ao tamanho físico da página: a largura em
 * pixels da imagem vira `larguraDaPágina × dpi / 96`. A imagem nunca é ampliada
 * — se o original já for menor que o alvo, ele é mantido.
 *
 * `quality` é a qualidade do JPEG resultante. Em `original`, os dois são nulos:
 * os bytes do arquivo seguem intactos, sem recompressão.
 */
export const IMAGE_PRESETS = Object.freeze({
  original: { dpi: null, quality: null },
  high: { dpi: 300, quality: 0.92 },
  medium: { dpi: 150, quality: 0.85 },
  screen: { dpi: CSS_DPI, quality: 0.8 },
});

/** @typedef {keyof typeof IMAGE_PRESETS} ImagePresetName */

/** Preset usado quando nada foi escolhido: não mexer nos arquivos originais. */
export const DEFAULT_IMAGE_PRESET = 'original';

const STORAGE_KEY = 'imagePreset';
const KEEP_PAGES_ON_NAVIGATION_KEY = 'keepPagesOnNavigation';
const AUTO_SEARCH_SELECTOR_KEY = 'autoSearchSelector';
const LAST_SEARCH_SELECTOR_KEY = 'lastSearchSelector';
const AUTO_SEARCH_DELAY_KEY = 'autoSearchDelayMs';
export const DEFAULT_AUTO_SEARCH_DELAY_MS = 3000;
export const MAX_AUTO_SEARCH_DELAY_MS = 20000;

const BATCH_CAPTURE_DELAY_KEY = 'batchCaptureDelayMs';
/** Tempo padrão, em ms, para cada elemento se assentar na tela antes da captura. */
export const DEFAULT_BATCH_CAPTURE_DELAY_MS = 300;
export const MAX_BATCH_CAPTURE_DELAY_MS = 10000;

const AUTO_SAVE_AFTER_BATCH_KEY = 'autoSaveAfterBatch';
const CLICK_AFTER_SAVE_ENABLED_KEY = 'clickAfterSaveEnabled';
const CLICK_AFTER_SAVE_SELECTOR_KEY = 'clickAfterSaveSelector';

/**
 * @param {unknown} delay
 * @returns {number}
 */
export function normalizeAutoSearchDelayMs(delay) {
  if (typeof delay !== 'number' || !Number.isFinite(delay)) {
    return DEFAULT_AUTO_SEARCH_DELAY_MS;
  }
  return Math.min(MAX_AUTO_SEARCH_DELAY_MS, Math.max(0, Math.round(delay)));
}

/**
 * @param {unknown} delay
 * @returns {number}
 */
export function normalizeBatchCaptureDelayMs(delay) {
  if (typeof delay !== 'number' || !Number.isFinite(delay)) {
    return DEFAULT_BATCH_CAPTURE_DELAY_MS;
  }
  return Math.min(MAX_BATCH_CAPTURE_DELAY_MS, Math.max(0, Math.round(delay)));
}

/**
 * @returns {Promise<number>}
 */
export async function readBatchCaptureDelayMs() {
  try {
    const stored = await chrome.storage.local.get(BATCH_CAPTURE_DELAY_KEY);
    return normalizeBatchCaptureDelayMs(stored?.[BATCH_CAPTURE_DELAY_KEY]);
  } catch {
    return DEFAULT_BATCH_CAPTURE_DELAY_MS;
  }
}

/**
 * @param {number} delayMs
 * @returns {Promise<void>}
 */
export async function writeBatchCaptureDelayMs(delayMs) {
  await chrome.storage.local.set({
    [BATCH_CAPTURE_DELAY_KEY]: normalizeBatchCaptureDelayMs(delayMs),
  });
}

/**
 * @returns {Promise<boolean>}
 */
export async function readKeepPagesOnNavigation() {
  try {
    const stored = await chrome.storage.local.get(KEEP_PAGES_ON_NAVIGATION_KEY);
    return stored?.[KEEP_PAGES_ON_NAVIGATION_KEY] === true;
  } catch {
    return false;
  }
}

/**
 * @param {boolean} keep
 * @returns {Promise<void>}
 */
export async function writeKeepPagesOnNavigation(keep) {
  await chrome.storage.local.set({ [KEEP_PAGES_ON_NAVIGATION_KEY]: keep === true });
}

/**
 * @returns {Promise<{ enabled: boolean, selector: string, delayMs: number }>}
 */
export async function readAutoSearchSelector() {
  try {
    const stored = await chrome.storage.local.get([
      AUTO_SEARCH_SELECTOR_KEY,
      LAST_SEARCH_SELECTOR_KEY,
      AUTO_SEARCH_DELAY_KEY,
    ]);
    return {
      enabled: stored?.[AUTO_SEARCH_SELECTOR_KEY] === true,
      selector:
        typeof stored?.[LAST_SEARCH_SELECTOR_KEY] === 'string'
          ? stored[LAST_SEARCH_SELECTOR_KEY].trim()
          : '',
      delayMs: normalizeAutoSearchDelayMs(stored?.[AUTO_SEARCH_DELAY_KEY]),
    };
  } catch {
    return { enabled: false, selector: '', delayMs: DEFAULT_AUTO_SEARCH_DELAY_MS };
  }
}

/**
 * @param {boolean} enabled
 * @returns {Promise<void>}
 */
export async function writeAutoSearchSelectorEnabled(enabled) {
  await chrome.storage.local.set({ [AUTO_SEARCH_SELECTOR_KEY]: enabled === true });
}

/**
 * @param {number} delayMs
 * @returns {Promise<void>}
 */
export async function writeAutoSearchDelayMs(delayMs) {
  await chrome.storage.local.set({
    [AUTO_SEARCH_DELAY_KEY]: normalizeAutoSearchDelayMs(delayMs),
  });
}

/**
 * @param {string} selector
 * @returns {Promise<void>}
 */
export async function writeLastSearchSelector(selector) {
  await chrome.storage.local.set({ [LAST_SEARCH_SELECTOR_KEY]: selector.trim() });
}

/**
 * @returns {Promise<boolean>}
 */
export async function readAutoSaveAfterBatch() {
  try {
    const stored = await chrome.storage.local.get(AUTO_SAVE_AFTER_BATCH_KEY);
    return stored?.[AUTO_SAVE_AFTER_BATCH_KEY] === true;
  } catch {
    return false;
  }
}

/**
 * @param {boolean} enabled
 * @returns {Promise<void>}
 */
export async function writeAutoSaveAfterBatch(enabled) {
  await chrome.storage.local.set({ [AUTO_SAVE_AFTER_BATCH_KEY]: enabled === true });
}

/**
 * @returns {Promise<{ enabled: boolean, selector: string }>}
 */
export async function readClickAfterSave() {
  try {
    const stored = await chrome.storage.local.get([
      CLICK_AFTER_SAVE_ENABLED_KEY,
      CLICK_AFTER_SAVE_SELECTOR_KEY,
    ]);
    return {
      enabled: stored?.[CLICK_AFTER_SAVE_ENABLED_KEY] === true,
      selector:
        typeof stored?.[CLICK_AFTER_SAVE_SELECTOR_KEY] === 'string'
          ? stored[CLICK_AFTER_SAVE_SELECTOR_KEY].trim()
          : '',
    };
  } catch {
    return { enabled: false, selector: '' };
  }
}

/**
 * @param {boolean} enabled
 * @returns {Promise<void>}
 */
export async function writeClickAfterSaveEnabled(enabled) {
  await chrome.storage.local.set({ [CLICK_AFTER_SAVE_ENABLED_KEY]: enabled === true });
}

/**
 * @param {string} selector
 * @returns {Promise<void>}
 */
export async function writeClickAfterSaveSelector(selector) {
  await chrome.storage.local.set({ [CLICK_AFTER_SAVE_SELECTOR_KEY]: selector.trim() });
}

/**
 * @param {unknown} name
 * @returns {ImagePresetName}
 */
export function normalizePreset(name) {
  return typeof name === 'string' && name in IMAGE_PRESETS
    ? /** @type {ImagePresetName} */ (name)
    : DEFAULT_IMAGE_PRESET;
}

/**
 * @returns {Promise<ImagePresetName>}
 */
export async function readImagePreset() {
  try {
    const stored = await chrome.storage.local.get(STORAGE_KEY);
    return normalizePreset(stored?.[STORAGE_KEY]);
  } catch {
    return DEFAULT_IMAGE_PRESET;
  }
}

/**
 * @param {unknown} name
 * @returns {Promise<void>}
 */
export async function writeImagePreset(name) {
  await chrome.storage.local.set({ [STORAGE_KEY]: normalizePreset(name) });
}

/**
 * Converte um preset nas instruções concretas de reamostragem para uma página.
 *
 * @param {ImagePresetName} name
 * @param {number} boxWidth largura da página, em px de CSS
 * @returns {{ maxWidth: number | null, quality: number | null }}
 */
export function resampleTargetFor(name, boxWidth) {
  const preset = IMAGE_PRESETS[normalizePreset(name)];
  if (!preset.dpi) return { maxWidth: null, quality: null };

  return {
    maxWidth: Math.max(1, Math.round((boxWidth * preset.dpi) / CSS_DPI)),
    quality: preset.quality,
  };
}
