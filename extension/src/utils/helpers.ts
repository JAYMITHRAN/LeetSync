export function formatTimestamp(timestamp: number): string {
  return new Date(timestamp).toISOString();
}

export function isValidLeetCodeUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.hostname === 'leetcode.com' || parsed.hostname === 'leetcode.cn';
  } catch {
    return false;
  }
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function retryOperation<T>(
  operation: () => Promise<T>,
  retries = 3,
  delayMs = 500
): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < retries; i++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (i < retries - 1) {
        await delay(delayMs * Math.pow(2, i));
      }
    }
  }
  throw lastError;
}
