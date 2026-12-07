// Run with Playwright: await checkSkillCards(page) / checkSkillCardShadows(page).
// The app must be running locally.
async function checkSkillCardShadows(page) {
  const context = await page
    .context()
    .browser()
    .newContext({ viewport: { width: 1600, height: 1000 } })
  const tab = await context.newPage()
  try {
    await tab.goto('http://localhost:5173/uiux-lab/#/components/skill-card')
    const card = tab.locator('[data-slot="skill-card"]').first()
    await card.waitFor()
    await tab.getByRole('button', { name: /阴影与动效/ }).click()
    const readShadow = () =>
      card.evaluate((element) => getComputedStyle(element).boxShadow)
    const checked = []
    for (const label of [
      '无阴影',
      'XS 阴影',
      'SM 阴影',
      'MD 阴影',
      'LG 阴影',
    ]) {
      await tab.getByRole('combobox', { name: '卡片阴影', exact: true }).click()
      await tab.getByRole('option', { name: label, exact: true }).click()
      await tab.mouse.move(0, 0)
      const normal = await readShadow()
      if ((normal === 'none') !== (label === '无阴影'))
        throw new Error(`Incorrect shadow configuration: ${label}`)
      await card.hover()
      if ((await readShadow()) !== normal)
        throw new Error(`Hover replaced ${label}`)
      const more = card.locator('[data-slot="skill-card-more"]')
      await more.hover()
      if ((await readShadow()) !== normal)
        throw new Error(`Icon hover replaced ${label}`)
      await more.click()
      await tab
        .getByRole('menuitem', { name: '查看详情', exact: true })
        .waitFor()
      if ((await readShadow()) !== normal)
        throw new Error(`Open menu replaced ${label}`)
      await tab.keyboard.press('Escape')
      await tab.getByRole('menu').waitFor({ state: 'hidden' })
      if ((await readShadow()) !== normal)
        throw new Error(`Menu focus return replaced ${label}`)
      checked.push(label)
    }
    return { passed: true, checked }
  } finally {
    await context.close()
  }
}

async function checkSkillCards(page) {
  const tab = await page.context().newPage()
  const assert = (condition, message) => {
    if (!condition) throw new Error(message)
  }
  const errors = []
  tab.on('pageerror', (error) => errors.push(error.message))
  try {
    await tab.setViewportSize({ width: 1920, height: 1000 })
    await tab.goto('http://localhost:5173/uiux-lab/#/components/skill-card')
    await tab.getByRole('heading', { name: '技能卡片', exact: true }).waitFor()
    const cards = tab.locator('[data-slot="skill-card"]')
    assert(
      (await tab.getByRole('searchbox', { name: '搜索技能' }).count()) === 0,
      'Search control must be removed',
    )
    assert(
      (await tab.getByRole('combobox', { name: '技能分类' }).count()) === 0,
      'Category filter must be removed',
    )
    assert((await cards.count()) === 6, 'Initial list must contain six skills')
    assert(
      (await tab.locator('a[href="#/components/card-list"]').innerText()) ===
        '图片卡片',
      'Image card navigation must be renamed',
    )

    const card = tab.getByRole('button', {
      name: '查看详情：网站 GEO＋SEO 技术诊断',
      exact: true,
    })
    await card.focus()
    await tab.keyboard.press('Enter')
    await tab.getByRole('dialog').waitFor()
    assert(
      (await tab.getByRole('dialog').innerText()).includes(
        '明确优先修什么、怎么修。',
      ),
      'Details must show the full description',
    )
    await tab.keyboard.press('Escape')
    await tab.getByRole('dialog').waitFor({ state: 'hidden' })
    assert(
      await card.evaluate((element) => element === document.activeElement),
      'Closing details must restore card focus',
    )

    const more = tab.getByRole('button', {
      name: '更多操作：网站 GEO＋SEO 技术诊断',
      exact: true,
    })
    await more.focus()
    await more.click()
    await tab.getByRole('menuitem', { name: '查看详情', exact: true }).waitFor()
    assert(
      (await tab.getByRole('dialog').count()) === 0,
      'Opening more actions must not open details',
    )
    await tab.keyboard.press('Escape')
    await tab.getByRole('menu').waitFor({ state: 'hidden' })
    assert(
      await more.evaluate((element) => element === document.activeElement),
      'Closing menu must restore trigger focus',
    )
    await more.click()
    await tab.getByRole('menuitem', { name: '查看详情', exact: true }).click()
    await tab.getByRole('dialog').waitFor()
    await tab.keyboard.press('Escape')
    await tab.getByRole('dialog').waitFor({ state: 'hidden' })
    assert(
      await more.evaluate((element) => element === document.activeElement),
      'Closing menu-opened details must restore trigger focus',
    )
    assert(
      (await tab.locator('button button').count()) === 0,
      'Card and menu controls must not be nested',
    )
    const moreSize = await more.evaluate((element) => {
      const style = getComputedStyle(element)
      return [style.width, style.height, style.right, style.bottom]
    })
    assert(
      moreSize.join(',') === '24px,24px,8px,8px',
      'More button must match image-card dimensions',
    )

    const feedbackStyles = []
    for (const { id, itemSlot, count, emptyMessage } of [
      {
        id: 'skill-card',
        itemSlot: 'skill-card',
        count: 6,
        emptyMessage: '暂无技能',
      },
      {
        id: 'card-list',
        itemSlot: 'card-list-item',
        count: 18,
        emptyMessage: '暂无卡片',
      },
    ]) {
      await tab.goto(`http://localhost:5173/uiux-lab/#/components/${id}`)
      const states = tab.getByRole('group', { name: '列表状态' })
      await states.waitFor()
      assert(
        (await states.getByRole('button').allTextContents()).join(',') ===
          '默认,空状态,列表加载,加载更多,没有更多数据',
        'Both lists must expose the same five states',
      )
      const entries = tab.locator(`[data-slot="${itemSlot}"]`)
      const status = tab.locator('[data-slot="list-status"]').first()
      assert(
        (await status.innerText()) === '加载更多数据',
        'Default footer must match',
      )
      const controlsBox = await states.boundingBox()
      const firstCardBox = await entries.first().boundingBox()
      assert(
        controlsBox.y + controlsBox.height < firstCardBox.y,
        'State controls must precede the list',
      )

      await states
        .getByRole('button', { name: '列表加载', exact: true })
        .click()
      assert(
        (await entries.count()) === 0,
        'Initial loading must show no cards',
      )
      assert(
        (await tab.locator('[data-slot="skill-card-skeleton"]').count()) === 0,
        'Initial loading must not show skeletons',
      )
      assert(
        (await status.innerText()) === '正在加载列表…',
        'Initial loading text must match',
      )
      assert(
        (await status.locator('svg').count()) === 1,
        'Loading spinner is missing',
      )
      feedbackStyles.push(
        await status.evaluate((element) => {
          const style = getComputedStyle(element)
          const icon = getComputedStyle(element.querySelector('svg'))
          return [
            style.display,
            style.gap,
            style.paddingTop,
            style.fontSize,
            style.color,
            icon.width,
            icon.animationName,
          ]
        }),
      )
      await tab.emulateMedia({ reducedMotion: 'reduce' })
      assert(
        (await status
          .locator('svg')
          .evaluate((element) => getComputedStyle(element).animationName)) ===
          'none',
        'Reduced motion must stop the spinner',
      )
      await tab.emulateMedia({ reducedMotion: 'no-preference' })

      await states
        .getByRole('button', { name: '加载更多', exact: true })
        .click()
      assert(
        (await entries.count()) === count,
        'Loading more must retain existing cards',
      )
      assert(
        (await status.innerText()) === '正在加载更多…',
        'Loading more text must match',
      )
      await states
        .getByRole('button', { name: '没有更多数据', exact: true })
        .click()
      assert((await entries.count()) === count, 'End state must retain cards')
      assert(
        (await status.innerText()) === '没有更多数据',
        'End text must match',
      )
      assert(
        (await status.locator('span').count()) === 2,
        'End state must have two separator lines',
      )

      await states.getByRole('button', { name: '空状态', exact: true }).click()
      assert((await entries.count()) === 0, 'Empty state must have no cards')
      await tab.getByText(emptyMessage, { exact: true }).first().waitFor()
      assert(
        (await status.innerText()) === '',
        'Empty state must not also show a loading or end footer',
      )
      await tab
        .getByRole('button', { name: '查看示例卡片', exact: true })
        .first()
        .click()
      assert(
        (await entries.count()) === count,
        'Empty state action must restore the example',
      )
    }
    assert(
      JSON.stringify(feedbackStyles[0]) === JSON.stringify(feedbackStyles[1]),
      'Both lists must share identical loading styles',
    )
    await tab.goto('http://localhost:5173/uiux-lab/#/components/skill-card')
    await cards.first().waitFor()

    const layouts = []
    for (const width of [1920, 1600, 1280, 375]) {
      await tab.setViewportSize({ width, height: 1000 })
      const layout = await tab
        .locator('[data-slot="skill-card-grid"]')
        .evaluate((element) => ({
          columns:
            getComputedStyle(element).gridTemplateColumns.split(' ').length,
          overflow: document.documentElement.scrollWidth > innerWidth,
          gridOverflow: element.scrollWidth > element.clientWidth + 1,
        }))
      assert(
        !layout.overflow && !layout.gridOverflow,
        `Horizontal overflow at ${width}px`,
      )
      layouts.push({ width, ...layout })
      if (width === 1920 || width === 375) {
        await tab.screenshot({
          path: `E:/ai-project/UIUX/.tmp/skill-card-${width}.png`,
        })
      }
    }
    assert(
      layouts.map((layout) => layout.columns).join(',') === '4,3,2,1',
      'Grid must adapt from four columns to one',
    )
    assert(errors.length === 0, `Browser errors: ${errors.join('; ')}`)
    return { passed: true, layouts }
  } finally {
    await tab.close()
  }
}
