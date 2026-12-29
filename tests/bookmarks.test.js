import test from 'node:test';
import assert from 'node:assert/strict';
import { formatBookmark, loadBookmarks, normalizeBookmarkUrl } from '../src/lib/bookmarks.js';

test('normalizes a URL with and without https to the same saved value', () => {
  assert.equal(
    normalizeBookmarkUrl('www.example.com/path'),
    normalizeBookmarkUrl('https://www.example.com/path'),
  );
});

test('recovers empty, corrupted, legacy, and non-array storage values', () => {
  for (const rawValue of ['', 'not-json', '"legacy bookmark"', '{"url":"https://example.com"}']) {
    assert.deepEqual(loadBookmarks(rawValue), []);
  }
});

test('drops malformed entries from an otherwise valid bookmark array', () => {
  assert.deepEqual(
    loadBookmarks(JSON.stringify([
      { url: 'https://www.example.com', slug: 'mona-7fk2' },
      { url: 'javascript:alert(1)', slug: 'mona-aaaa' },
      { url: 'https://example.com', slug: 'legacy' },
      'not a bookmark',
    ])),
    [{ url: 'https://www.example.com/', slug: 'mona-7fk2' }],
  );
});

test('formats a saved bookmark with the exact visible separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});
