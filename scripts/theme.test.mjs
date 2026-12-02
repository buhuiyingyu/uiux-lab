import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { readTheme, themeStorageKey } from '../src/lib/theme.ts'

const bootScript = readFileSync(
  new URL('../index.html', import.meta.url),
  'utf8',
).match(/<script>([\s\S]*?)<\/script>/)[1]

test('stored preferences, invalid values and blocked storage agree with first paint', () => {
  const originalStorage = Object.getOwnPropertyDescriptor(
    globalThis,
    'localStorage',
  )
  try {
    for (const value of [
      'light',
      'dark',
      'system',
      'invalid',
      null,
      'blocked',
    ]) {
      const storage = {
        getItem(key) {
          assert.equal(key, themeStorageKey)
          if (value === 'blocked') throw new Error('Storage disabled')
          return value
        },
      }
      Object.defineProperty(globalThis, 'localStorage', {
        value: storage,
        configurable: true,
      })
      const expected = ['light', 'dark', 'system'].includes(value)
        ? value
        : 'system'
      assert.equal(readTheme(), expected)
      for (const systemDark of [false, true]) {
        let appliedDark
        runInNewContext(bootScript, {
          localStorage: storage,
          matchMedia: () => ({ matches: systemDark }),
          document: {
            documentElement: {
              classList: {
                toggle(name, enabled) {
                  assert.equal(name, 'dark')
                  appliedDark = enabled
                },
              },
            },
          },
        })
        assert.equal(
          appliedDark,
          expected === 'dark' || (expected === 'system' && systemDark),
        )
      }
    }
  } finally {
    if (originalStorage)
      Object.defineProperty(globalThis, 'localStorage', originalStorage)
    else delete globalThis.localStorage
  }
})
