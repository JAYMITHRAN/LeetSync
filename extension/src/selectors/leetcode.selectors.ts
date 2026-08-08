export interface ILeetCodeSelectors {
  readonly resultContainer: readonly string[];
  readonly statusText: readonly string[];
  readonly runtimeText: readonly string[];
  readonly memoryText: readonly string[];
  readonly problemTitle: readonly string[];
  readonly difficulty: readonly string[];
  readonly tags: readonly string[];
  readonly languageBtn: readonly string[];
  readonly monacoEditorLines: readonly string[];
  readonly codeTextArea: readonly string[];
}

export const LEETCODE_SELECTORS: Readonly<ILeetCodeSelectors> = {
  resultContainer: [
    '[data-e2e-locator="submission-result"]',
    'div[class*="result-container"]',
    'div[class*="resultContainer"]',
    'div[class*="submission-result"]',
    'div[class*="resultState"]',
    'div[class*="result__"]',
  ],
  statusText: [
    '[data-e2e-locator="submission-result-status"]',
    'span[data-e2e-locator="submission-result-title"]',
    'span[class*="status-accepted"]',
    'div[class*="result-state"]',
    'span[class*="text-sd-easy"]',
    'span[class*="text-emerald"]',
    'span[class*="text-green"]',
    'span[class*="text-red"]',
    'span[class*="text-amber"]',
    'div[class*="statusColumn"]',
  ],
  runtimeText: [
    '[data-e2e-locator="submission-runtime"]',
    'div[class*="runtime-detail"]',
    'span[class*="runtime"]',
    'div[class*="runtime__"]',
  ],
  memoryText: [
    '[data-e2e-locator="submission-memory"]',
    'div[class*="memory-detail"]',
    'span[class*="memory"]',
    'div[class*="memory__"]',
  ],
  problemTitle: [
    '[data-cy="question-title"]',
    'div[class*="title"] a',
    'a[href^="/problems/"]',
    'div[class*="text-title"]',
    'h4[class*="title"]',
  ],
  difficulty: [
    'div[class*="text-difficulty-"]',
    'span[class*="text-sd-easy"]',
    'span[class*="text-sd-medium"]',
    'span[class*="text-sd-hard"]',
    'div[class*="difficulty"]',
  ],
  tags: [
    'a[href^="/tag/"]',
    'div[class*="topic-tag"]',
    'div[class*="tag-item"]',
    'span[class*="tag"]',
  ],
  languageBtn: [
    'button[id*="language"]',
    'button[class*="lang"]',
    'div[class*="language-select"]',
    'span[class*="lang"]',
  ],
  monacoEditorLines: [
    '.monaco-editor .view-line',
    'div.view-line',
    '.view-lines .view-line',
    'div[class*="view-line"]',
    'div.CodeMirror-line',
  ],
  codeTextArea: [
    '.monaco-editor textarea',
    'textarea.inputarea',
    'textarea',
  ],
};

/**
 * Safe helper to query the first matching element from a list of selector fallbacks.
 * Never throws exceptions. Returns null if not found.
 */
export function queryFirstElement(
  selectors: readonly string[],
  parent: ParentNode = document
): Element | null {
  try {
    for (const selector of selectors) {
      const element = parent.querySelector(selector);
      if (element !== null) {
        return element;
      }
    }
  } catch {
    // Suppress selector syntax errors silently
  }
  return null;
}

/**
 * Safe helper to query all matching elements from a list of selector fallbacks.
 */
export function queryAllElements(
  selectors: readonly string[],
  parent: ParentNode = document
): Element[] {
  try {
    for (const selector of selectors) {
      const elements = Array.from(parent.querySelectorAll(selector));
      if (elements.length > 0) {
        return elements;
      }
    }
  } catch {
    console.log("Failured services")
    // Suppress selector syntax errors silently
  }
  return [];
}
