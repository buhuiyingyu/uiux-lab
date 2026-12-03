import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { format, resolveConfig } from 'prettier'
import {
  presets,
  presetConfig,
} from '../src/design-system/foundations/presets.ts'
import {
  cssVariables,
  definitions,
  resolvedValue,
} from '../src/design-system/foundations/config.ts'

// One template and the workbench's actual tokens produce three offline documents.
const output = new URL('../public/visual-previews/', import.meta.url)
const check = process.argv.includes('--check')
const formatting = await resolveConfig(
  fileURLToPath(new URL('../package.json', import.meta.url)),
)
const sharedStyles = (
  await Promise.all(
    [
      'foundations/common.css',
      'components/button/styles.css',
      'components/input/styles.css',
    ].map((path) =>
      readFile(
        new URL(`../src/design-system/${path}`, import.meta.url),
        'utf8',
      ),
    ),
  )
).join('\n')
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  )
const descriptions = {
  muse: [
    '清晰 · 专注 · 一致',
    '以蓝紫色建立明确的操作层级，搭配干净的白色背景，适合日常产品与业务工作台。',
  ],
  forest: [
    '自然 · 柔和 · 有序',
    '以深青绿搭配带有自然色调的文字与边界，让信息密集的界面保持安静、清晰。',
  ],
  mono: [
    '克制 · 简洁 · 专注',
    '以黑白灰阶组织内容，通过明度与字重建立层级，让产品内容成为视觉中心。',
  ],
}

function document(scheme) {
  const config = presetConfig(scheme.id)
  const variables = cssVariables(config)
  const value = (id) => escape(resolvedValue(config, id))
  const unitValue = (id) =>
    `${value(id)}${definitions.find((item) => item.id === id).unit ?? ''}`
  const swatches = (ids) =>
    ids
      .map((id) => {
        const token = definitions.find((item) => item.id === id)
        return `<div class="swatch" data-token="${id}">
      <div class="swatch-color" style="background:var(--${id})" aria-hidden="true"></div>
      <div class="swatch-copy"><strong>${escape(token.label)}</strong><code data-token-value="${id}">${value(id).toUpperCase()}</code><small>--${id}</small></div>
    </div>`
      })
      .join('')
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${scheme.label}的配色、字体、尺寸规范与组件静态视觉示例。">
  <title>${scheme.label} · UIUX 视觉规范</title>
  <style>
    :root { ${Object.entries(variables)
      .map(([key, val]) => `${key}:${val};`)
      .join('\n')} }
    * { box-sizing: border-box; }
    html { color-scheme: light; scroll-padding-top: 85px; }
    body { margin:0; color:var(--foreground); background:var(--background); font:var(--text-body)/1.7 var(--font-sans); }
    h1,h2,h3,p { margin:0; }
    h1 { font-size:clamp(28px,5vw,42px); line-height:1.25; letter-spacing:-.04em; }
    h2 { font-size:var(--text-heading-2); line-height:1.4; font-weight:600; }
    h3 { font-size:16px; font-weight:600; }
    a { color:inherit; text-decoration:none; }
    a:hover { color:var(--primary); }
    code,.mono { font-family:ui-monospace,SFMono-Regular,Consolas,monospace; }
    code { overflow-wrap:anywhere; }
    small { font-size:12px; }
    .muted { color:var(--muted-foreground); }
    .shell { width:min(1120px,100%); margin:auto; padding-inline:32px; }
    .topbar { position:sticky; top:0; z-index:2; border-bottom:1px solid var(--border); background:var(--background); }
    .topbar-inner { min-height:64px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; padding-block:12px; }
    .wordmark { display:flex; align-items:center; gap:10px; font-weight:600; }
    .mark { width:24px; height:24px; border-radius:var(--radius); background:var(--primary); }
    nav { display:flex; gap:18px; font-size:14px; color:var(--muted-foreground); }
    nav a { padding-block:8px; }
    .hero { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:28px; align-items:center; padding-block:40px; border-bottom:1px solid var(--border); }
    .eyebrow { color:var(--primary); font-size:12px; letter-spacing:.12em; margin-bottom:12px; }
    .hero p { max-width:620px; margin-top:14px; color:var(--muted-foreground); }
    .hero-color { width:140px; height:140px; border-radius:var(--radius); background:var(--primary); color:var(--primary-foreground); padding:16px; display:flex; flex-direction:column; justify-content:space-between; }
    section { padding-block:32px; border-bottom:1px solid var(--border); }
    .section-head { display:flex; align-items:baseline; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:20px; }
    .section-head p { font-size:13px; color:var(--muted-foreground); }
    .brand-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin-bottom:12px; }
    .swatch-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; }
    .swatch { min-width:0; overflow:hidden; border:1px solid var(--border); border-radius:var(--radius); }
    .swatch-color { height:52px; border-bottom:1px solid var(--border); }
    .brand-grid .swatch-color { height:76px; }
    .swatch-copy { padding:12px; display:grid; gap:3px; }
    .swatch-copy strong { font-size:13px; font-weight:500; }
    .swatch-copy code { font-size:13px; }
    .swatch-copy small { color:var(--muted-foreground); overflow-wrap:anywhere; }
    .type-grid { display:grid; grid-template-columns:minmax(0,1.3fr) minmax(0,1fr); gap:24px; }
    .specimen { border:1px solid var(--border); border-radius:var(--radius); padding:24px; }
    .specimen-title { font-size:var(--text-heading-2); line-height:1.5; margin:12px 0; }
    .specimen-body { font-size:var(--text-body); line-height:var(--leading-body); }
    .specimen-ui { margin-top:20px; font-size:var(--text-ui); font-weight:var(--font-weight-medium); }
    .specimen-caption { margin-top:14px; font-size:var(--text-caption); line-height:1.5; }
    .specimen-small { margin-top:10px; font-size:var(--text-small); line-height:1.5; }
    .font-stack { display:block; margin-top:18px; font-size:12px; color:var(--muted-foreground); }
    dl { margin:0; }
    .spec-row { display:flex; justify-content:space-between; gap:12px; padding:12px 0; border-bottom:1px solid var(--border); font-size:14px; }
    dt { color:var(--muted-foreground); }
    dd { margin:0; text-align:right; }
    .metrics { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; }
    .metric { border:1px solid var(--border); border-radius:var(--radius); padding:16px; }
    .metric strong { display:block; font-size:24px; font-weight:500; color:var(--primary); }
    .metric span { font-size:13px; color:var(--muted-foreground); }
    .demo { border:1px solid var(--border); border-radius:var(--radius); overflow:hidden; }
    .demo-bar { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px; background:var(--accent); }
    .demo-body { padding:var(--space-6); display:grid; grid-template-columns:minmax(0,1.4fr) minmax(0,1fr); gap:24px; }
    .status { display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--foreground); }
    .status::before { content:''; width:7px; height:7px; border-radius:50%; background:var(--success); }
    .status.pending::before { background:var(--warning); }
    .status.review::before { background:var(--primary); }
    .table-wrap { overflow-x:auto; }
    table { border-collapse:collapse; width:100%; text-align:left; font-size:13px; }
    th,td { padding:12px 8px; border-bottom:1px solid var(--border); white-space:nowrap; }
    th { color:var(--muted-foreground); font-weight:500; }
    .field { display:grid; gap:6px; margin-top:14px; font-size:13px; }
    [data-slot=input] { width:100%; min-width:0; border:1px solid; font-family:inherit; }
    .buttons { display:flex; flex-wrap:wrap; gap:var(--space-2); margin-top:16px; }
    [data-slot=button] { display:inline-flex; align-items:center; justify-content:center; border:1px solid transparent; font-family:inherit; line-height:1; cursor:pointer; }
    .button-state { display:grid; gap:8px; text-align:center; }
    .button-state small { color:var(--muted-foreground); }
    .note { margin-top:16px; color:var(--muted-foreground); font-size:12px; }
    footer { padding-block:24px; color:var(--muted-foreground); font-size:12px; }
    ${sharedStyles}
    @media(max-width:720px) {
      .shell { padding-inline:20px; }
      .hero { padding-block:28px; gap:16px; }
      .hero-color { width:100px; height:110px; padding:12px; font-size:12px; }
      .swatch-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
      .type-grid,.demo-body { grid-template-columns:minmax(0,1fr); }
      .metrics { grid-template-columns:repeat(2,minmax(0,1fr)); }
    }
    @media(max-width:420px) {
      .shell { padding-inline:16px; }
      .hero { grid-template-columns:minmax(0,1fr); }
      .hero-color { width:100%; height:64px; flex-direction:row; align-items:center; }
      .brand-grid { grid-template-columns:minmax(0,1fr); }
      .brand-grid .swatch { display:grid; grid-template-columns:80px minmax(0,1fr); }
      .brand-grid .swatch-color { height:100%; border-bottom:0; }
      .topbar-inner { gap:4px; }
      nav { gap:16px; }
    }
    @media(prefers-reduced-motion:reduce) { *,*::before,*::after { transition:none!important; } }
  </style>
</head>
<body class="uiux-theme" data-preset="${scheme.id}">
  <header class="topbar">
    <div class="shell topbar-inner">
      <div class="wordmark"><span class="mark" aria-hidden="true"></span>UIUX <span class="muted">/ ${scheme.label}</span></div>
      <nav aria-label="视觉规范目录"><a href="#palette">配色</a><a href="#typography">字体</a><a href="#dimensions">尺寸</a><a href="#components">组件</a></nav>
    </div>
  </header>
  <main class="shell">
    <div class="hero">
      <div><div class="eyebrow">${descriptions[scheme.id][0]}</div><h1>${scheme.label}</h1><p>${descriptions[scheme.id][1]}</p></div>
      <div class="hero-color"><span>品牌主色</span><code data-token-value="primary">${value('primary').toUpperCase()}</code></div>
    </div>
    <section id="palette" aria-labelledby="palette-title">
      <div class="section-head"><h2 id="palette-title">配色体系</h2><p>品牌色定义操作，语义色表达状态。</p></div>
      <div class="brand-grid">${swatches(['brand-600', 'brand-700', 'brand-800'])}</div>
      <div class="swatch-grid">${swatches(['background', 'card', 'foreground', 'muted-foreground', 'border', 'input', 'primary-foreground', 'success', 'warning', 'destructive'])}</div>
    </section>
    <section id="typography" aria-labelledby="typography-title">
      <div class="section-head"><h2 id="typography-title">字体与排版</h2><p>三套方案共用字体与排版参数</p></div>
      <div class="type-grid">
        <div class="specimen"><span class="muted" data-token-value="font-sans">系统无衬线</span><p class="specimen-title">让信息清晰，让界面有序。</p><p class="specimen-body">好的设计，始于一致的细节。<br>Design with clarity. Build with consistency.</p><p class="specimen-ui">Aa Bb Cc · 0123456789 · 保存方案</p><p class="specimen-caption">辅助说明 · Caption · <span data-token-value="text-caption">${unitValue('text-caption')}</span></p><p class="specimen-small">次要标注 · Small text · <span data-token-value="text-small">${unitValue('text-small')}</span></p><code class="font-stack">${escape(variables['--font-sans'])}</code></div>
        <div><dl>${['text-heading-2', 'text-body', 'leading-body', 'text-ui', 'text-caption', 'text-small', 'font-weight-medium'].map((id) => `<div class="spec-row"><dt>${escape(definitions.find((item) => item.id === id).label)}</dt><dd data-token-value="${id}">${unitValue(id)}</dd></div>`).join('')}</dl><p class="note">字体文件未嵌入；中文与英文按字体栈使用本机可用字体。实际字形可能因设备不同而变化。</p></div>
      </div>
    </section>
    <section id="dimensions" aria-labelledby="dimensions-title">
      <div class="section-head"><h2 id="dimensions-title">空间与尺寸</h2><p>统一圆角与节奏，保持紧凑、易读。</p></div>
      <div class="metrics">${['radius', 'control-default', 'space-2', 'space-6'].map((id) => `<div class="metric"><strong data-token-value="${id}">${unitValue(id)}</strong><span>${escape(definitions.find((item) => item.id === id).label)}</span></div>`).join('')}</div>
    </section>
    <section id="components" aria-labelledby="components-title">
      <div class="section-head"><h2 id="components-title">组件视觉示例</h2><p>同一组内容，直观比较三套配色。</p></div>
      <div class="demo">
        <div class="demo-bar"><h3>项目工作台</h3><span class="status">运行正常</span></div>
        <div class="demo-body">
          <div><h3>近期项目</h3><div class="table-wrap"><table><thead><tr><th scope="col">项目名称</th><th scope="col">状态</th><th scope="col">负责人</th></tr></thead><tbody><tr><td>设计系统升级</td><td><span class="status review">进行中</span></td><td>林晓</td></tr><tr><td>产品首页设计</td><td><span class="status pending">待评审</span></td><td>陈雨</td></tr><tr><td>组件规范整理</td><td><span class="status">已完成</span></td><td>周宁</td></tr></tbody></table></div></div>
          <div><h3>表单样式</h3><label class="field" for="project-name">项目名称<input data-slot="input" id="project-name" value="设计系统升级" readonly></label><label class="field" for="project-note">项目备注<input data-slot="input" id="project-note" value="不可编辑的字段" disabled></label><p class="note">静态展示，不提交业务数据。</p></div>
        </div>
      </div>
      <div class="buttons" aria-label="按钮状态样例">
        <div class="button-state"><button type="button" data-slot="button" data-variant="default">主要按钮</button><small>默认</small></div>
        <div class="button-state"><button type="button" data-slot="button" data-variant="default" data-preview-state="hover">主要按钮</button><small>悬停</small></div>
        <div class="button-state"><button type="button" data-slot="button" data-variant="default" data-preview-state="active">主要按钮</button><small>按下</small></div>
        <div class="button-state"><button type="button" data-slot="button" data-variant="outline">次要按钮</button><small>描边</small></div>
        <div class="button-state"><button type="button" data-slot="button" data-variant="default" disabled>不可用</button><small>禁用</small></div>
      </div>
      <p class="note">这里展示组件外观与状态；完整组件交互请在 UIUX 工作台中体验。</p>
    </section>
  </main>
  <footer class="shell">UIUX Studio · ${scheme.label}内置方案基线 · 可离线打开 · 不包含工作台中的自定义调整</footer>
</body>
</html>`
}

if (!check) await mkdir(output, { recursive: true })
for (const scheme of presets) {
  const target = new URL(`${scheme.id}.html`, output)
  const html = await format(document(scheme), {
    ...formatting,
    filepath: fileURLToPath(target),
  })
  if (check) {
    const existing = await readFile(target, 'utf8').catch((error) => {
      if (error.code === 'ENOENT') return ''
      throw error
    })
    if (existing.replace(/\r\n/g, '\n') !== html) {
      throw new Error(
        `${scheme.id}.html 与内置方案不一致，请运行 pnpm previews:build。`,
      )
    }
  } else {
    await writeFile(target, html)
  }
}
console.log(
  `${check ? 'Verified' : 'Generated'} ${presets.length} visual preview HTML files.`,
)
