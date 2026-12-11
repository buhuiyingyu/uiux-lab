// Run in the Vite workbench with Chrome DevTools evaluate_script (sourcePath).
async function checkComponentDownloads() {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message)
  }
  const { componentAssets } =
    await import('/uiux-lab/src/studio/scheme-actions/component-assets.ts')
  const { defaultConfig } =
    await import('/uiux-lab/src/design-system/foundations/config.ts')
  const { componentCatalog } = await import('/uiux-lab/src/studio/catalog.ts')
  const config = defaultConfig()
  config.values['brand-600'] = '#123456'
  config.values['button-radius'] = 17
  const assets = componentAssets(config, 'button')
  const json = JSON.parse(assets.json)
  assert(json.values['button-radius'] === 17, 'JSON lost the edited radius')
  assert(json.values['brand-600'] === '#123456', 'JSON lost the brand color')
  assert(
    !('dialog-width' in json.values),
    'JSON includes unrelated dialog tokens',
  )
  assert(
    assets.css.includes('--button-radius: 17px;'),
    'CSS lost the edited radius',
  )
  assert(
    assets.css.includes('--brand-600: #123456;'),
    'CSS lost the brand color',
  )
  assert(assets.css.includes("[data-slot='button']"), 'Button CSS missing')
  assert(
    !assets.css.includes("[data-slot='dialog-content']"),
    'Unrelated dialog CSS',
  )
  assert(assets.css.includes('button-group'), 'Button group dependency missing')

  const originalHash = location.hash
  const originalClick = HTMLAnchorElement.prototype.click
  const captured = []
  HTMLAnchorElement.prototype.click = function () {
    if (this.download && this.href.startsWith('blob:')) {
      captured.push(
        fetch(this.href).then(async (response) => ({
          filename: this.download,
          contents: await response.text(),
        })),
      )
    } else originalClick.call(this)
  }
  async function waitFor(predicate) {
    const deadline = Date.now() + 10000
    while (!predicate()) {
      if (Date.now() > deadline)
        throw new Error('Timed out waiting for downloads')
      await new Promise((resolve) => setTimeout(resolve, 30))
    }
  }
  const results = []
  async function checkHtml(contents, componentId) {
    const parsed = new DOMParser().parseFromString(contents, 'text/html')
    const payload = JSON.parse(
      parsed.getElementById('uiux-export-data').textContent,
    )
    assert(payload.componentId === componentId, 'Stale HTML component')
    assert(
      !parsed.querySelector('script[src], link[rel=stylesheet]'),
      'External runtime dependency',
    )
    const policy = parsed.createElement('meta')
    policy.httpEquiv = 'Content-Security-Policy'
    policy.content =
      "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:"
    parsed.head.prepend(policy)
    const frame = document.createElement('iframe')
    frame.style.cssText =
      'position:fixed;inset:0;width:1200px;height:900px;z-index:99999;background:white'
    frame.srcdoc = parsed.documentElement.outerHTML
    document.body.append(frame)
    try {
      await waitFor(() =>
        frame.contentDocument?.querySelector('[data-export-component]'),
      )
      const doc = frame.contentDocument
      const sections = doc.querySelectorAll('[data-export-component]')
      assert(
        sections.length === (componentId ? 1 : componentCatalog.length),
        'Wrong HTML component count',
      )
      const button = (text) =>
        [...doc.querySelectorAll('button')].find(
          (el) => el.textContent === text,
        )
      if (componentId === 'dialog' || !componentId) {
        assert(
          !doc.querySelector('[data-slot=dialog-content]'),
          'Dialog should start closed',
        )
        button('打开弹窗').click()
        await waitFor(() => doc.querySelector('[data-slot=dialog-content]'))
        const dialog = doc.querySelector('[data-slot=dialog-content]')
        const input = dialog.querySelector('input')
        input.value = '离线交互测试'
        dialog.querySelector('form').requestSubmit()
        await waitFor(() =>
          doc.body.textContent.includes('已完成「离线交互测试」的创建演示。'),
        )
        await waitFor(() => !doc.querySelector('[data-slot=dialog-content]'))
        button('打开弹窗').click()
        await waitFor(() => doc.querySelector('[data-slot=dialog-content]'))
        doc.dispatchEvent(
          new frame.contentWindow.KeyboardEvent('keydown', {
            key: 'Escape',
            code: 'Escape',
            bubbles: true,
          }),
        )
        await waitFor(() => !doc.querySelector('[data-slot=dialog-content]'))
      }
      if (componentId === 'drawer') {
        button('打开抽屉').click()
        await waitFor(() => doc.querySelector('[data-slot=sheet-content]'))
        doc.dispatchEvent(
          new frame.contentWindow.KeyboardEvent('keydown', {
            key: 'Escape',
            code: 'Escape',
            bubbles: true,
          }),
        )
        await waitFor(() => !doc.querySelector('[data-slot=sheet-content]'))
      }
      if (componentId === 'tabs' || !componentId) {
        const tabs = doc.querySelector('[data-export-component=tabs]')
        const tab = [...tabs.querySelectorAll('[role=tab]')].find(
          (el) => el.textContent === '创作档案',
        )
        tab.click()
        await waitFor(() => tab.getAttribute('aria-selected') === 'true')
        assert(
          tabs.textContent.includes('回顾已保存的创作记录、版本与灵感。'),
          'Tab content did not switch',
        )
      }
      const actual = doc
        .querySelector('main')
        .style.getPropertyValue('--button-radius')
      const expected = payload.config.values['button-radius']
      if (expected !== null)
        assert(actual === `${expected}px`, 'HTML lost adjusted parameters')
    } finally {
      frame.remove()
    }
  }
  try {
    for (const component of componentCatalog) {
      location.hash = `/components/${component.id}`
      await waitFor(
        () => document.querySelector('h1')?.textContent === component.label,
      )
      // Downloads must also work while the preview is unmounted on the mapping tab.
      const mapping = [...document.querySelectorAll('[role=tab]')].find(
        (el) => el.textContent === '参数映射',
      )
      mapping.click()
      for (const format of ['JSON', 'CSS', 'HTML']) {
        const button = [...document.querySelectorAll('button')].find(
          (el) => el.textContent === `下载 ${format}`,
        )
        assert(
          button && !button.disabled,
          `${component.id}: ${format} unavailable`,
        )
        const before = captured.length
        button.click()
        await waitFor(() => captured.length > before)
        const file = await captured[before]
        assert(
          file.filename.endsWith(`-${component.id}.${format.toLowerCase()}`),
          'Wrong component filename',
        )
        if (format === 'JSON') {
          assert(
            JSON.parse(file.contents).componentId === component.id,
            'Stale JSON component',
          )
        } else if (format === 'CSS') {
          assert(
            file.contents.includes('.uiux-theme {'),
            'Missing CSS variables',
          )
          assert(!file.contents.includes('undefined'), 'Missing CSS dependency')
        } else {
          await checkHtml(file.contents, component.id)
        }
      }
      results.push(component.id)
    }
    const { exportSchemeHtml } =
      await import('/uiux-lab/src/studio/scheme-actions/export-html.ts')
    await checkHtml(
      await exportSchemeHtml(
        config,
        '</script><script>throw new Error("unsafe title")</script>',
      ),
    )
  } finally {
    HTMLAnchorElement.prototype.click = originalClick
    location.hash = originalHash
  }
  return {
    checked: results,
    downloads: captured.length,
    editedParameters: 'passed',
  }
}
