import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeTags, filterByTag } from '../lib/tags.ts'

test('normalizes front matter without discarding spelling or punctuation', () => {
  assert.deepEqual(normalizeTags([' DL ', 'DL', '', null, 'C++', '設計/実装']), ['DL', 'C++', '設計/実装'])
  assert.deepEqual(normalizeTags(undefined), [])
})

test('filters by exact tag, keeping the original post order', () => {
  const posts = [
    { slug: 'new', tags: ['go', 'book'] },
    { slug: 'untagged', tags: [] },
    { slug: 'old', tags: ['go'] },
  ]

  assert.deepEqual(filterByTag(posts, 'go'), [posts[0], posts[2]])
  assert.deepEqual(filterByTag(posts, 'boo'), [])
  assert.deepEqual(filterByTag(posts, 'unknown'), [])
  assert.deepEqual(filterByTag(posts), posts)
})
