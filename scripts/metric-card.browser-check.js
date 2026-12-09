// Run against the local app with a Playwright page.
export async function checkMetricCards(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message)
  }
  await page.goto('http://localhost:5173/uiux-lab/#/components/skill-card')
  const cards = page.locator('[data-slot="metric-card"]')
  await cards.first().waitFor()
  assert((await cards.count()) === 6, 'Six metrics must be shown')
  const selected = page.locator(
    '[data-slot="metric-card-select"][aria-pressed="true"]',
  )
  assert(
    (await selected.getAttribute('aria-label')) === '询盘次数：—',
    'Default selection',
  )
  await page.getByRole('button', { name: '询盘转化率：—', exact: true }).click()
  assert((await selected.count()) === 1, 'Only one metric can be selected')
  assert(
    (await selected.getAttribute('aria-label')) === '询盘转化率：—',
    'Click selection',
  )
  const info = page.getByRole('button', { name: '互动率说明', exact: true })
  const tooltip = page.locator('[role="tooltip"][data-open]')
  await info.hover()
  await tooltip.waitFor()
  assert((await tooltip.innerText()).includes('互动会话数'), 'Tooltip content')
  await info.click()
  assert(
    (await selected.getAttribute('aria-label')) === '询盘转化率：—',
    'Info must not select a metric',
  )
  await page.keyboard.press('Escape')
  const first = cards.first().locator('[data-slot="metric-card-select"]')
  await first.focus()
  await page.keyboard.press('Enter')
  assert(
    (await first.getAttribute('aria-pressed')) === 'true',
    'Enter selection',
  )
  await page.keyboard.press('Tab')
  await tooltip.waitFor()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Space')
  assert(
    (await selected.getAttribute('aria-label')) === '互动率：81.7%',
    'Space selection',
  )
  assert(
    (await page.locator('button button').count()) === 0,
    'No nested buttons',
  )
  const states = page.getByRole('group', { name: '列表状态' })
  const list = page.locator('[data-slot="metric-card-list"]')
  const status = list.locator('[data-slot="list-status"]')
  for (const [label, count, message, busy] of [
    ['默认', 6, '加载更多数据', false],
    ['空状态', 0, '', false],
    ['列表加载', 0, '正在加载列表…', true],
    ['加载更多', 6, '正在加载更多…', true],
    ['没有更多数据', 6, '没有更多数据', false],
  ]) {
    await states.getByRole('button', { name: label, exact: true }).click()
    assert((await cards.count()) === count, `${label}: metric count`)
    assert(
      (await page.locator('[data-slot="skill-card"]').count()) === count,
      `${label}: synchronized skill count`,
    )
    assert((await status.innerText()) === message, `${label}: feedback`)
    assert(
      (await list
        .locator('[data-slot="metric-card-grid"]')
        .getAttribute('aria-busy')) === String(busy),
      `${label}: busy state`,
    )
    if (label === '空状态') {
      await list.getByText('暂无数据指标', { exact: true }).waitFor()
      await list.getByRole('button', { name: '查看示例卡片' }).click()
      assert((await cards.count()) === 6, 'Empty action restores metrics')
      assert(
        (await page.locator('[data-slot="skill-card"]').count()) === 6,
        'Empty action restores skills',
      )
    }
    if (count) {
      assert(
        (await selected.getAttribute('aria-label')) === '互动率：81.7%',
        `${label}: preserve selection`,
      )
    }
    if (label === '加载更多') {
      await page
        .getByRole('button', { name: '购买转化率：3.23%', exact: true })
        .click()
      assert(
        (await selected.getAttribute('aria-label')) === '购买转化率：3.23%',
        'Loading more retains interaction',
      )
      await page
        .getByRole('button', { name: '互动率：81.7%', exact: true })
        .click()
    }
  }
  await states.getByRole('button', { name: '默认', exact: true }).click()
  const layouts = []
  for (const width of [2560, 1920, 1280, 375]) {
    await page.setViewportSize({ width, height: 1000 })
    const layout = await page
      .locator('[data-slot="metric-card-grid"]')
      .evaluate((grid) => ({
        columns: getComputedStyle(grid).gridTemplateColumns.split(' ').length,
        overflow:
          grid.scrollWidth > grid.clientWidth + 1 ||
          document.documentElement.scrollWidth > innerWidth,
      }))
    assert(!layout.overflow, `Overflow at ${width}px`)
    layouts.push({ width, ...layout })
  }
  assert(
    layouts[0].columns === 4 && layouts.at(-1).columns === 1,
    'Responsive columns',
  )
  return { passed: true, layouts }
}
