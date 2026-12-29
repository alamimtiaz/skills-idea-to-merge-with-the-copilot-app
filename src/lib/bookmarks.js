export const BOOKMARKS_STORAGE_KEY = 'mona-bookmarks';

const SLUG_PATTERN = /^mona-[a-zA-Z0-9]{4}$/;

export function normalizeBookmarkUrl(input) {
  if (typeof input !== 'string') return null;

  const value = input.trim();
  if (!value) return null;

  const hasWebScheme = /^https?:/i.test(value);
  const hasOtherScheme = /^[a-z][a-z\d+.-]*:/i.test(value)
    && !/^[^/?#]+:\d+(?:\/|$)/.test(value)
    && !hasWebScheme;
  if (hasOtherScheme) return null;

  try {
    const url = new URL(hasWebScheme ? value : `https://${value}`);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function loadBookmarks(rawValue) {
  if (typeof rawValue !== 'string' || rawValue.trim() === '') return [];

  try {
    const value = JSON.parse(rawValue);
    if (!Array.isArray(value)) return [];

    return value.flatMap((bookmark) => {
      if (!bookmark || typeof bookmark !== 'object' || Array.isArray(bookmark)) return [];
      if (typeof bookmark.url !== 'string' || typeof bookmark.slug !== 'string') return [];
      if (!SLUG_PATTERN.test(bookmark.slug)) return [];

      const url = normalizeBookmarkUrl(bookmark.url);
      return url ? [{ url, slug: bookmark.slug }] : [];
    });
  } catch {
    return [];
  }
}

export function formatBookmark({ url, slug }) {
  return `${url} :: ${slug}`;
}
