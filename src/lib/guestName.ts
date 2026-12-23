/**
 * Parse and decode a guest name from the `?to=` or `?guest=` URL query parameter.
 * Converts `+` and `-` separators to spaces while preserving `%20` decoding.
 */
export function parseGuestName(
  raw: string | null | undefined,
  fallback = 'Tamu Undangan'
): string {
  if (!raw) return fallback;
  try {
    const normalized = raw.replace(/[+-]/g, ' ').trim();
    const decoded = decodeURIComponent(normalized).replace(/[+-]/g, ' ').trim();
    return decoded || fallback;
  } catch {
    return raw.replace(/[+-]/g, ' ').trim() || fallback;
  }
}
