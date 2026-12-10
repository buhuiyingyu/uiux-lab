import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  formatFileDate,
  filePageNumbers,
  selectFiles,
} from '../src/design-system/components/file-list/file-list-model.ts'

const files = Array.from({ length: 21 }, (_, index) => ({
  id: String(index),
  name: `File ${index}`,
  description: index === 0 ? '敏感肌防晒' : undefined,
  type: index % 2 ? 'report' : 'document',
  source: index % 2 ? '批量创作' : 'AI策略专家',
  creator: 'cindy li',
  updatedAt: new Date(Date.UTC(2026, 7, 19, 0, index)).toISOString(),
}))
const defaults = { page: 1 }

test('page links cover small lists and bound long lists around the current page', () => {
  assert.deepEqual(filePageNumbers(1, 1), [1])
  assert.deepEqual(filePageNumbers(2, 2), [1, 2])
  assert.deepEqual(filePageNumbers(3, 5), [1, 2, 3, 4, 5])
  assert.deepEqual(filePageNumbers(1, 100), [1, 2, 100])
  assert.deepEqual(filePageNumbers(50, 100), [1, 49, 50, 51, 100])
  assert.deepEqual(filePageNumbers(100, 100), [1, 99, 100])
})

test('sorting and pagination preserve the input array', () => {
  const snapshot = structuredClone(files)
  assert.equal(selectFiles(files, defaults).total, 21)
  assert.equal(selectFiles(files, defaults).items[0].id, '20')
  assert.deepEqual(files, snapshot)
})

test('pagination covers the boundary and clamps stale pages after deletion or an empty result', () => {
  const first = selectFiles(files, defaults)
  assert.equal(first.items.length, 20)
  assert.equal(first.pageCount, 2)
  const second = selectFiles(files, { ...defaults, page: 2 })
  assert.deepEqual(
    second.items.map((file) => file.id),
    ['0'],
  )
  const afterDelete = selectFiles(files.slice(1), { ...defaults, page: 2 })
  assert.equal(afterDelete.page, 1)
  assert.equal(afterDelete.items.length, 20)
  const empty = selectFiles([], { ...defaults, page: 9 })
  assert.deepEqual([empty.page, empty.pageCount, empty.total], [1, 1, 0])
})

test('newest-first ordering compares instants across offsets and keeps invalid dates last', () => {
  const dated = [
    { ...files[0], id: 'later', updatedAt: '2026-08-19T04:00:00Z' },
    { ...files[0], id: 'earlier', updatedAt: '2026-08-19T10:00:00+08:00' },
    { ...files[0], id: 'unknown', updatedAt: '' },
  ]
  assert.deepEqual(
    selectFiles(dated, defaults).items.map((file) => file.id),
    ['later', 'earlier', 'unknown'],
  )
  assert.equal(formatFileDate('bad-date'), '—')
  assert.match(
    formatFileDate(dated[0].updatedAt),
    /^2026-08-\d{2} \d{2}:\d{2}$/,
  )
})
