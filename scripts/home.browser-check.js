// Run on the home page after the HTML preview loads, at desktop and mobile widths.
function checkHomePreview() {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message)
  }
  const frame = document.querySelector('#visual-preview')
  const preview = frame?.contentDocument
  assert(preview?.body, 'Preview must be loaded')
  assert(
    document.documentElement.scrollHeight <= innerHeight + 1,
    'Unexpected outer document scrollbar',
  )
  const shell = document.querySelector('#main-content').closest('.h-svh')
  assert(
    shell.scrollHeight <= shell.clientHeight + 1 && shell.scrollTop === 0,
    'App shell must not scroll or shift the navigation on anchor jumps',
  )
  assert(
    preview.documentElement.scrollHeight <= frame.clientHeight + 1,
    'Preview has its own vertical scrollbar',
  )
  assert(
    Math.abs(
      preview.body.getBoundingClientRect().height - frame.clientHeight,
    ) <= 1,
    'Preview must fit its content when growing or shrinking',
  )
  assert(
    preview.documentElement.scrollWidth <= frame.clientWidth + 1,
    'Preview overflows horizontally',
  )
  for (const [token, color] of Object.entries({
    success: 'rgb(0, 180, 42)',
    destructive: 'rgb(245, 63, 63)',
    warning: 'rgb(247, 114, 52)',
  })) {
    const swatch = preview.querySelector(
      `[data-token="${token}"] .swatch-color`,
    )
    assert(
      swatch &&
        preview.defaultView.getComputedStyle(swatch).backgroundColor === color,
      `Incorrect ${token} color`,
    )
  }
  assert(
    document.querySelector('a[href="https://arco.design/palette/list"]'),
    'Arco reference link is missing',
  )
  return {
    preset: preview.body.dataset.preset,
    width: innerWidth,
    height: frame.clientHeight,
  }
}

// Run in an isolated home-page tab; restores the edited field after the check.
async function checkHomeColorEditing() {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message)
  }
  const waitFor = async (predicate) => {
    const deadline = Date.now() + 4000
    while (!predicate() && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 30))
    }
    assert(predicate(), 'Live preview did not update')
  }
  const toggle = document.querySelector('button[aria-controls="home-colors"]')
  const wasOpen = toggle.getAttribute('aria-expanded') === 'true'
  if (!wasOpen) toggle.click()
  await waitFor(() => document.querySelector('[data-parameter="brand-600"]'))
  const input = document.querySelector('[data-parameter="brand-600"]')
  const original = input.value
  const sample = original.toLowerCase() === '#123456' ? '#654321' : '#123456'
  const preview = document.querySelector('#visual-preview').contentDocument
  const edit = (value) => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    ).set.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }
  try {
    edit(sample)
    await waitFor(
      () =>
        preview.querySelector('[data-token-value="brand-600"]').textContent ===
        sample.toUpperCase(),
    )
    assert(
      document.querySelector('#visual-preview').contentDocument === preview,
      'Editing colors must not reload the preview',
    )
    const color = preview.defaultView.getComputedStyle(
      preview.querySelector('[data-token="brand-600"] .swatch-color'),
    ).backgroundColor
    assert(
      color === (sample === '#123456' ? 'rgb(18, 52, 86)' : 'rgb(101, 67, 33)'),
      'Swatch text and actual color disagree',
    )
    return { liveColor: color, reloaded: false }
  } finally {
    edit(original)
    await waitFor(
      () =>
        preview.querySelector('[data-token-value="brand-600"]').textContent ===
        original.toUpperCase(),
    )
    if (!wasOpen) toggle.click()
  }
}
