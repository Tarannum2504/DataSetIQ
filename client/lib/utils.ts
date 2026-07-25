/**
 * Helper function to generate a deterministic score (60-95%) from a string hash.
 * Ensures chart values remain stable across component rerenders.
 */
export function hashToScore(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return 60 + (Math.abs(hash) % 36);
}
