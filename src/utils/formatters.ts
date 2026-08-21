/**
 * Checks if a string is a valid URL
 */
export function isUrl(str: string): boolean {
  if (!str) return false;
  try {
    new URL(str);
    return true;
  } catch (_) {
    return false;
  }
}
