// Run as a function in the browser on /#/demos/project-management (use an isolated test tab).
async function checkProjectDemo() {
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  const assert = (condition, message) => {
    if (!condition) throw new Error(message)
  }
  const waitFor = async (predicate, message) => {
    const deadline = Date.now() + 4000
    while (!predicate() && Date.now() < deadline) await sleep(30)
    assert(predicate(), message)
  }
  const click = (text) => {
    const button = [...document.querySelectorAll('button')].find(
      (item) => item.textContent.trim() === text,
    )
    assert(button && !button.disabled, `Missing enabled button: ${text}`)
    button.click()
  }
  const fill = async (selector, value) => {
    const input = document.querySelector(selector)
    assert(input, `Missing input: ${selector}`)
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    ).set.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await sleep(40)
  }
  const rowCount = () =>
    document.querySelectorAll(
      '[data-slot="table-body"] [data-slot="table-row"]',
    ).length
  const name = `验收项目 ${Date.now()}`
  const originalCount = rowCount()
  click('创建项目')
  await waitFor(
    () => document.querySelector('input[name="name"]'),
    'Dialog did not open',
  )
  await fill('input[name="name"]', '   ')
  await fill('input[name="owner"]', '验收负责人')
  click('确认创建')
  await waitFor(
    () =>
      document.querySelector('[role="alert"]')?.textContent.includes('空格'),
    'Whitespace validation missing',
  )
  await fill('input[name="name"]', name)
  click('确认创建')
  await waitFor(
    () => document.querySelector('form[aria-busy="true"]'),
    'Pending state missing',
  )
  assert(
    [...document.querySelectorAll('[role="dialog"] button')].every(
      (button) => button.disabled,
    ),
    'Pending allows duplicate submission',
  )
  await waitFor(
    () => !document.querySelector('[role="dialog"]'),
    'Success did not close dialog',
  )
  assert(
    rowCount() === originalCount + 1,
    'Successful create did not update table',
  )
  await fill('input:not([name])', '没有这个项目 xyz')
  await waitFor(
    () => document.body.textContent.includes('没有匹配的项目'),
    'Empty state missing',
  )
  click('清空筛选')
  await waitFor(() => rowCount() === originalCount + 1, 'Clear filter failed')
  click('更新日期')
  await waitFor(
    () => document.querySelector('[aria-sort="ascending"]'),
    'Sort state missing',
  )
  const dates = [
    ...document.querySelectorAll('[data-slot="table-body"] tr'),
  ].map((row) => row.lastElementChild.textContent)
  assert(
    dates.every((date, index) => !index || dates[index - 1] <= date),
    'Rows not sorted',
  )
  click('创建项目')
  await waitFor(
    () => document.querySelector('input[name="name"]'),
    'Second dialog did not open',
  )
  await fill('input[name="name"]', name)
  await fill('input[name="owner"]', '另一位负责人')
  click('确认创建')
  await waitFor(
    () =>
      document.querySelector('[role="alert"]')?.textContent.includes('同名'),
    'Duplicate did not report an error',
  )
  assert(
    document.querySelector('input[name="name"]').value === name,
    'Failed submission lost input',
  )
  click('取消')
  await waitFor(
    () => !document.querySelector('[role="dialog"]'),
    'Cancel failed',
  )
  await sleep(100)
  assert(
    document.activeElement?.textContent.includes('创建项目'),
    'Focus did not return to trigger',
  )
  assert(
    document.documentElement.scrollWidth <= innerWidth + 1,
    'Page has horizontal overflow',
  )
  return {
    passed: [
      'whitespace',
      'pending',
      'create',
      'empty',
      'clear-filter',
      'sort',
      'duplicate',
      'retain-input',
      'cancel',
      'focus',
      'viewport',
    ],
    viewport: innerWidth,
  }
}
