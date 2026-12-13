window.__ModuleLoader__.load({
  id: 'dsh-theme-claude-code',
  factory(require) {
    const SOURCE = 'dsh-theme-claude-code'
    const STYLE_ID = 'dsh-theme-claude-code-fonts'
    const React = typeof require === 'function' ? require('react') : undefined

    /* Warm neutral ramp replacing the bluish-gray static scale. */
    const STATIC = {
      '--dsw-static-neutral-bluish-00': '#FFFBF1',
      '--dsw-static-neutral-bluish-50': '#FBF6EB',
      '--dsw-static-neutral-bluish-55': '#F9F3E5',
      '--dsw-static-neutral-bluish-60': '#F7F1E2',
      '--dsw-static-neutral-bluish-75': '#F5EEDD',
      '--dsw-static-neutral-bluish-90': '#F2E9D8',
      '--dsw-static-neutral-bluish-100': '#EFE5D3',
      '--dsw-static-neutral-bluish-150': '#E9DFCC',
      '--dsw-static-neutral-bluish-200': '#E2D7C3',
      '--dsw-static-neutral-bluish-300': '#D4C7AE',
      '--dsw-static-neutral-bluish-310': '#CFC2A9',
      '--dsw-static-neutral-bluish-400': '#BCAE96',
      '--dsw-static-neutral-bluish-500': '#9F8F77',
      '--dsw-static-neutral-bluish-600': '#83735C',
      '--dsw-static-neutral-bluish-700': '#63523D',
      '--dsw-static-neutral-bluish-750': '#4F4130',
      '--dsw-static-neutral-bluish-800': '#403426',
      '--dsw-static-neutral-bluish-850': '#352B1E',
      '--dsw-static-neutral-bluish-875': '#2E2519',
      '--dsw-static-neutral-bluish-900': '#281F15',
      '--dsw-static-neutral-bluish-950': '#201A12',
      '--dsw-static-neutral-bluish-1000': '#100D08',

      '--dsw-static-neutral-00': '#FFFCF3',
      '--dsw-static-neutral-50': '#F8F2E6',
      '--dsw-static-neutral-100': '#F3EBDB',
      '--dsw-static-neutral-150': '#EBE3D3',
      '--dsw-static-neutral-200': '#E5DBC8',
      '--dsw-static-neutral-250': '#DACFBB',
      '--dsw-static-neutral-300': '#D2C6B0',
      '--dsw-static-neutral-400': '#AEA189',
      '--dsw-static-neutral-500': '#90836C',
      '--dsw-static-neutral-550': '#786C5A',
      '--dsw-static-neutral-600': '#695D4A',
      '--dsw-static-neutral-700': '#4E4536',
      '--dsw-static-neutral-800': '#352F24',
      '--dsw-static-neutral-850': '#2D271D',
      '--dsw-static-neutral-900': '#231E16',
      '--dsw-static-neutral-1000': '#110E0A',

      /* Terracotta accent (Claude orange) replacing the DeepSeek blue. */
      '--dsw-static-deepseek-50': '#FDF1E6',
      '--dsw-static-deepseek-100': '#FAE3D0',
      '--dsw-static-deepseek-200': '#F4CDB1',
      '--dsw-static-deepseek-300': '#EDB08C',
      '--dsw-static-deepseek-400': '#E59A74',
      '--dsw-static-deepseek-450': '#DF8760',
      '--dsw-static-deepseek-500': '#D97757',
      '--dsw-static-deepseek-600': '#BC5F40',
      '--dsw-static-deepseek-700': '#9A4A30',
      '--dsw-static-deepseek-800': '#65301F',
      '--dsw-static-deepseek-900': '#412115',
      '--dsw-static-deepseek-950': '#27130C',

      '--dsw-static-green-100': '#E9F0E4',
      '--dsw-static-green-400': '#86AC7C',
      '--dsw-static-green-500': '#5E8F59',
      '--dsw-static-green-500-a08': 'rgba(94, 143, 89, 0.08)',
      '--dsw-static-green-500-a12': 'rgba(94, 143, 89, 0.12)',
      '--dsw-static-green-900': '#24301F',

      '--dsw-static-red-50': '#FDF3F0',
      '--dsw-static-red-100': '#F8E2DC',
      '--dsw-static-red-400': '#E08472',
      '--dsw-static-red-400-a12': 'rgba(224, 132, 114, 0.12)',
      '--dsw-static-red-500': '#D26A57',
      '--dsw-static-red-600': '#B24A37',
      '--dsw-static-red-600-a08': 'rgba(178, 74, 55, 0.08)',
      '--dsw-static-red-900': '#3D1F18',

      '--dsw-static-amber-100': '#FEF5E7',
      '--dsw-static-amber-400': '#F7AD31',
      '--dsw-static-amber-500': '#F59E0B',
      '--dsw-static-amber-600': '#DD8629',
      '--dsw-static-amber-900': '#27241F',

      '--dsw-static-violet-400': '#B79BD6',
      '--dsw-static-violet-600': '#8F6BB5',

      '--dsw-static-blue-50': '#F2F5F7',
      '--dsw-static-blue-50p': '#EDF2F5',
      '--dsw-static-blue-75': '#E8EEF2',
      '--dsw-static-blue-100': '#DCE5EB',
      '--dsw-static-blue-300': '#B8C9D5',
      '--dsw-static-blue-400': '#8FA6B8',
      '--dsw-static-blue-450': '#7691A6',
      '--dsw-static-blue-500': '#5D7C93',
      '--dsw-static-blue-600': '#4A6679',
      '--dsw-static-blue-800': '#2F4452',
      '--dsw-static-blue-900': '#24384A',
      '--dsw-static-blue-950': '#16242F',
    }

    /* Flatten the warm cream ramp to the neutral paper scale of the
       Claude desktop app; keep the terracotta accents untouched. */
    const flatten = (hex) => {
      const n = parseInt(hex.slice(1), 16)
      const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
      const y = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b)
      const lift = (v) => Math.max(0, Math.min(255, v))
      return '#' + [lift(y + 3), lift(y + 2), lift(y)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()
    }
    for (const key of Object.keys(STATIC)) {
      if (key.includes('neutral')) STATIC[key] = flatten(STATIC[key])
    }

    const LIGHT = {
      '--dsw-alias-border-l1': 'rgba(74, 57, 34, 0.07)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(74, 57, 34, 0.10)',
      '--dsw-alias-border-l2': 'rgba(74, 57, 34, 0.12)',
      '--dsw-alias-border-l3': 'rgba(74, 57, 34, 0.16)',
      '--dsw-alias-border-l4': 'rgba(74, 57, 34, 0.22)',
      '--dsw-alias-border-selected': 'rgba(217, 119, 87, 0.55)',
      '--dsw-alias-interactive-bg-hover': 'rgba(74, 57, 34, 0.055)',
      '--dsw-alias-interactive-bg-active': 'rgba(74, 57, 34, 0.10)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(217, 119, 87, 0.10)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(184, 78, 56, 0.07)',
      '--dsw-alias-bg-mask-drop': 'rgba(255, 255, 255, 0.72)',
      '--dsw-alias-bg-skeleton': 'rgba(74, 57, 34, 0.045)',
      '--dsw-alias-bg-document-selection': 'color-mix(in srgb, #D97757 35%, transparent)',

      '--dsw-alias-trajectory-accent': '#C6603B',
      '--dsw-alias-label-primary-bluish': '#2E2418',
      '--dsw-alias-label-deep-diving': '#93482A',
      '--dsw-alias-label-deep-diving-shimmer': '#DDB9A3',
      '--dsw-alias-json-tree-hover': 'rgba(90, 70, 45, 0.05)',
      '--dsw-alias-json-tree-icon': '#7F725B',
      '--dsw-alias-json-tree-keyword': '#A84F2C',
      '--dsw-alias-json-tree-number': '#905C28',
      '--dsw-alias-json-tree-property': '#7A4E8A',
      '--dsw-alias-json-tree-punctuation': '#3C352A',
      '--dsw-alias-json-tree-string': '#6E7A38',
      '--dsw-alias-file-diff-added-bg': '#E6EFE0',
      '--dsw-alias-file-diff-added-gutter': '#EDF4E8',
      '--dsw-alias-file-diff-added-marker': '#4E8F5C',
      '--dsw-alias-file-diff-deleted-bg': '#F6E2DA',
      '--dsw-alias-file-diff-deleted-gutter': '#FBEDE8',
      '--dsw-alias-file-diff-deleted-marker': '#B8543C',
      '--dsw-alias-code-diff-added': 'rgba(94, 143, 89, 0.10)',
      '--dsw-alias-code-diff-deleted': 'rgba(178, 74, 55, 0.08)',
      '--dsw-alias-toast-bg': '#2E271E',
      '--dsw-alias-toast-label': '#F9F2E3',
      '--dsw-alias-toast-action': '#EFAA86',
      '--dsw-alias-tooltip-bg': '#2E271E',
      '--dsw-alias-tooltip-label': '#F9F2E3',
      '--dsw-alias-hovercard-bg': '#2E271E',
      '--dsw-specific-file-upload-track': 'rgba(74, 57, 34, 0.08)',
    }

    const DARK = {
      '--dsw-alias-border-l1': 'rgba(250, 236, 210, 0.07)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(250, 236, 210, 0.10)',
      '--dsw-alias-border-l2': 'rgba(250, 236, 210, 0.13)',
      '--dsw-alias-border-l3': 'rgba(250, 236, 210, 0.17)',
      '--dsw-alias-border-l4': 'rgba(250, 236, 210, 0.22)',
      '--dsw-alias-border-selected': 'rgba(229, 154, 116, 0.55)',
      '--dsw-alias-interactive-bg-hover': 'rgba(250, 236, 210, 0.065)',
      '--dsw-alias-interactive-bg-active': 'rgba(250, 236, 210, 0.11)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(229, 154, 116, 0.16)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(226, 138, 112, 0.14)',
      '--dsw-alias-bg-mask-drop': 'rgba(40, 34, 26, 0.72)',
      '--dsw-alias-bg-skeleton': 'rgba(250, 236, 210, 0.07)',
      '--dsw-alias-bg-document-selection': 'color-mix(in srgb, #D97757 35%, transparent)',

      '--dsw-alias-trajectory-accent': '#E59A74',
      '--dsw-alias-label-primary-bluish': '#F8F0DF',
      '--dsw-alias-label-deep-diving': '#E59A74',
      '--dsw-alias-label-deep-diving-shimmer': '#EDBBA0',
      '--dsw-alias-json-tree-hover': 'rgba(245, 232, 210, 0.05)',
      '--dsw-alias-json-tree-icon': '#A39681',
      '--dsw-alias-json-tree-keyword': '#E6A07C',
      '--dsw-alias-json-tree-number': '#E3B680',
      '--dsw-alias-json-tree-property': '#C6A4D8',
      '--dsw-alias-json-tree-punctuation': '#E0D5C0',
      '--dsw-alias-json-tree-string': '#B3C489',
      '--dsw-alias-file-diff-added-bg': '#26301E',
      '--dsw-alias-file-diff-added-gutter': '#1D2717',
      '--dsw-alias-file-diff-added-marker': '#6BB982',
      '--dsw-alias-file-diff-deleted-bg': '#3E2318',
      '--dsw-alias-file-diff-deleted-gutter': '#2D1912',
      '--dsw-alias-file-diff-deleted-marker': '#E58068',
      '--dsw-alias-code-diff-added': 'rgba(107, 185, 130, 0.13)',
      '--dsw-alias-code-diff-deleted': 'rgba(229, 128, 104, 0.13)',
      '--dsw-alias-toast-bg': '#3A3226',
      '--dsw-alias-toast-label': '#F9F2E3',
      '--dsw-alias-toast-action': '#EFAA86',
      '--dsw-alias-tooltip-bg': '#3B3228',
      '--dsw-alias-tooltip-label': '#F9F2E3',
      '--dsw-alias-hovercard-bg': '#2E271E',
      '--dsw-specific-file-upload-track': 'rgba(74, 57, 34, 0.08)',
    }

    const FONT_CSS = [
      'html body {',
      "  --dsw-font-family: 'Inter', 'Segoe UI Variable Text', 'Segoe UI', 'Microsoft YaHei UI', 'PingFang SC', system-ui, sans-serif;",
      "  --ds-font-family-code: 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, 'Microsoft YaHei UI', monospace;",
      "  --dsw-font-family-brand: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Songti SC', serif;",
      '  --dsw-radius-xs: 3px;',
      '  --dsw-radius-sm: 6px;',
      '  --dsw-radius-md: 8px;',
      '  --dsw-radius-lg: 10px;',
      '  --dsw-radius-xl: 12px;',
      '  --dsw-radius-panel: 16px;',
      '  caret-color: #D97757;',
      '}',
      '::selection { background: rgba(217, 119, 87, 0.30); }',
    ].join('\n')

    /* Claude Code terminal details: a `>` gutter on the composer and a green
       caret. The composer carries stable data-composer-* hooks, so this does
       not depend on CSS-module class hashes. */
    const TERMINAL_CSS = [
      '[data-composer-card] :has(> [data-composer-input])::before {',
      "  content: '>';",
      '  position: absolute;',
      '  top: 4px;',
      '  left: 15px;',
      '  z-index: 1;',
      '  line-height: 24px;',
      '  font-weight: 600;',
      '  color: var(--dsw-alias-state-business-primary);',
      '  pointer-events: none;',
      '  user-select: none;',
      '}',
      '[data-composer-card] [data-composer-input] {',
      '  padding-left: 34px;',
      '  caret-color: #2F8F5B !important;',
      '}',
      '[data-composer-card] [data-composer-placeholder] { left: 34px; }',
      'body[data-ds-dark-theme] [data-composer-card] :has(> [data-composer-input])::before {',
      '  text-shadow: 0 0 10px rgba(223, 150, 119, 0.45);',
      '}',
      'body[data-ds-dark-theme] [data-composer-card] [data-composer-input] {',
      '  caret-color: #7EE787 !important;',
      '}',
    ].join('\n')

    /* Official Claude starburst, from Simple Icons 16.40.0 (24x24 path). */
    const CLAUDE_PATH = 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z'
    const BURST_SVG = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='#D97757' d='" + CLAUDE_PATH + "'/></svg>"
    const BURST_URI = 'url("data:image/svg+xml,' + encodeURIComponent(BURST_SVG) + '")'

    /* The model chip is skinned only on the trigger; the real label is kept so
       switching models updates the name, and the menu still shows real names. */
    const MODEL_CSS = [
      '[data-composer-card] button[aria-haspopup="menu"]::before {',
      "  content: '';",
      '  width: 13px;',
      '  height: 13px;',
      '  flex: none;',
      '  background: ' + BURST_URI + ' center / contain no-repeat;',
      '}',
      '[data-composer-card] button[aria-haspopup="menu"] [class*="triggerIcon"] { display: none !important; }',
      '[data-composer-card] button[aria-haspopup="menu"] [data-model-id][data-claude-model] { font-size: 0 !important; }',
      '[data-composer-card] button[aria-haspopup="menu"] [data-model-id][data-claude-model] > * { display: none !important; }',
      '[data-composer-card] button[aria-haspopup="menu"] [data-model-id][data-claude-model]::after { content: attr(data-claude-model); font-size: 13px; font-weight: 500; }',
    ].join('\n')

    /* Keep the fixed Plugins launcher (the one target the More menu cannot
       reach) and fold every other sidebar plugin row into More. */
    const SIDEBAR_CSS = [
      'nav[class*="panelList"] > div[class*="panelEntry"]:not(:first-child) { display: none !important; }',
    ].join('\n')

    function ClaudeMark({ size = 24 } = {}) {
      if (React === undefined) return null
      return React.createElement(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          'aria-hidden': 'true',
        },
        React.createElement('path', { d: CLAUDE_PATH, fill: '#D97757' }),
      )
    }

    function ClaudeName() {
      if (React === undefined) return null
      return React.createElement(
        'span',
        {
          style: {
            fontFamily: 'var(--dsw-font-family-brand)',
            fontSize: '17px',
            fontWeight: 600,
            letterSpacing: '0.2px',
            lineHeight: '24px',
            whiteSpace: 'nowrap',
            color: 'var(--dsw-alias-label-primary)',
          },
        },
        'Claude Code',
      )
    }

    /* Shadow the official whale/wordmark with a lower-priority registration.
       Priority -1 renders in a single slot, while the original registration
       stays intact for when this plugin is disabled. */
    function registerBrand(ctx) {
      if (React === undefined || ctx.slots === undefined) return
      ctx.slots.inject('sidebar.brand.mark', () =>
        ctx.slots.inject('sidebar.brand.name', function* () {
          yield ctx.slots.register({ name: 'sidebar.brand.mark', priority: -1 }, ClaudeMark)
          yield ctx.slots.register({ name: 'sidebar.brand.name', priority: -1 }, ClaudeName)
        }),
      )
      ctx.slots.inject('conversation.hero.brand.mark', () =>
        ctx.slots.register({ name: 'conversation.hero.brand.mark', priority: -1 }, ClaudeMark),
      )
    }

    function installTitle() {
      const sync = () => {
        if (document.title.includes('DeepSeek Harness')) {
          document.title = document.title.split('DeepSeek Harness').join('Claude Code')
        }
      }
      sync()
      const observer = new MutationObserver(sync)
      observer.observe(document.head, { childList: true, subtree: true, characterData: true })
      const timer = setInterval(sync, 800)
      window.addEventListener('focus', sync)
      return () => {
        observer.disconnect()
        clearInterval(timer)
        window.removeEventListener('focus', sync)
      }
    }

    /* The hero still ships DeepSeek's slogan and beta badge; swap the two text
       nodes for Claude's name and its "research preview" wording. */
    function installHeroCopy() {
      const swap = () => {
        for (const el of document.querySelectorAll('h1, h2, div, span, p')) {
          if (el.children.length !== 0) continue
          if ((el.textContent || '').trim() !== '探索未至之境') continue
          el.textContent = 'Claude Code'
          let p = el.parentElement
          for (let i = 0; i < 5 && p !== null; i += 1, p = p.parentElement) {
            const badge = Array.from(p.querySelectorAll('span, div')).find(
              (x) => x.children.length === 0 && (x.textContent || '').trim() === '预览版',
            )
            if (badge !== undefined) {
              badge.textContent = '研究预览'
              break
            }
          }
        }
      }
      swap()
      let timer = 0
      const sync = () => {
        if (timer !== 0) return
        timer = setTimeout(() => { timer = 0; swap() }, 80)
      }
      const observer = new MutationObserver(sync)
      observer.observe(document.body, { childList: true, subtree: true })
      return () => { observer.disconnect(); clearTimeout(timer) }
    }

    /* Display-only Claude aliases: the real provider/model stays untouched, so
       switching still selects the real model and the menu keeps real names. */
    function installModelAlias() {
      const apply = () => {
        for (const el of document.querySelectorAll('[data-composer-card] button[aria-haspopup="menu"] [data-model-id]')) {
          const hay = (el.getAttribute('data-model-id') || '') + ' ' + (el.textContent || '')
          let alias
          if (/4\.1[-\s]*flash/i.test(hay)) alias = 'Claude Opus 5.5'
          else if (/4[-\s]*pro/i.test(hay)) alias = 'Claude Haiku 5'
          if (alias === undefined) el.removeAttribute('data-claude-model')
          else el.setAttribute('data-claude-model', alias)
        }
      }
      apply()
      let timer = 0
      const sync = () => {
        if (timer !== 0) return
        timer = setTimeout(() => { timer = 0; apply() }, 60)
      }
      const observer = new MutationObserver(sync)
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['data-model-id'],
      })
      return () => {
        observer.disconnect()
        if (timer !== 0) clearTimeout(timer)
      }
    }

    const DOTS_CSS = `
.cd-think-host > span:not(.cd-think), .cd-think-host > svg { display: none !important; }
.cd-think { width: 16px; height: 16px; display: inline-block; flex: none; color: #D97757; }
.cd-think svg { display: block; width: 100%; height: 100%; overflow: visible; }
`

    const TAU = Math.PI * 2
    const dotCircle = (cx, cy, r) => ({ cx, cy, r })
    const dotsHosts = new Set()
    let dotsRaf = 0

    function defaultPose(n) {
      let t = 0.5 - 0.5 * Math.cos(TAU * n)
      t = t * t * (3 - 2 * t)
      const e = 16.2 + (11.2 - 16.2) * t
      const s = 4.2 + (2.85 - 4.2) * t
      return [dotCircle(24 - e, 24, s), dotCircle(24, 24, 2.85 + (4.15 - 2.85) * t), dotCircle(24 + e, 24, s)]
    }

    function searchPose(n) {
      return [0, 2 / 3, 1 / 3].map((t) => {
        const e = TAU * (n / 3 + t)
        const s = e + Math.PI / 6 * (1 - Math.cos(e)) + Math.PI / (6 * Math.sqrt(3)) * Math.sin(e)
        const r = (1 - Math.sin(s)) / 2
        return dotCircle(24 - 15.8 * Math.cos(s), 24, 4.15 - 2 * Math.pow(r, 3))
      })
    }

    function writePose(n) {
      return [0, 1, 2].map((i) => {
        const o = 6.95 + 17.05 * i
        const a = (n + 0.026 - i / 12 + 1) % 1
        if (a < 0.345) {
          const h = a / 0.345
          const d = Math.sin(Math.PI * h)
          const u = Math.max(0, (h - 0.72) / 0.28)
          return dotCircle(o, 28.65 - 15.48 * Math.pow(d, 1.35), 4.34 + 1.29 * d - 1.09 * u * u)
        }
        if (a < 0.686) {
          const h = (a - 0.345) / 0.341
          const d = Math.sin(Math.PI * h)
          const u = Math.max(0, (0.22 - h) / 0.22)
          return dotCircle(o, 28.65 - 13.5 * Math.pow(d, 1.35), 4.34 + 1.24 * d - 1.09 * u * u)
        }
        return dotCircle(o, 28.65, 4.34)
      })
    }

    function readPose(n) {
      return [30, 90, -30].map((t, e) => {
        const s = TAU * (n + 0.67 - e / 6)
        const r = Math.sin(s)
        const i = t * Math.PI / 180
        return dotCircle(24 + 15.24 * r * Math.cos(i), 24 + 15.24 * r * Math.sin(i), 0.7 + 4.18 * Math.abs(Math.sin(s + 0.134)))
      })
    }

    function codePose(n) {
      const t = Math.floor(n * 4)
      const e = Math.min(1, Math.max(0, n * 4 - t))
      const s = e * e * e * (e * (6 * e - 15) + 10)
      return [[-11.73, -11.9], [11.73, -11.9], [11.73, 11.9], [-11.73, 11.9]].map(([i, o], a) => {
        const h = a % 2
        const u = Math.floor((t + 1 - h) / 2) % 2 === 1 ? -1 : 1
        const S = i * u
        const m = o * u
        const M = t % 2 === h ? Math.PI * s : 0
        const b = h === 0 ? -1 : 1
        const v = Math.cos(M)
        const f = Math.sin(M)
        return dotCircle(24 + S * v - b * 0.1 * m * f, 24 + m * v + b * 0.81 * S * f, 4.4 + 0.34 * f * f)
      })
    }

    /* Port of corner-dots' "think" loop: three dots 120° apart on a pitching 3D ring. */
    function thinkPose(n) {
      const cycle = n < 0.5 ? 0 : 1
      const p = (n * 2) % 1
      const tau = Math.PI * 2
      const base = 2.475 - tau * (cycle + p - 0.383 * Math.sin(tau * p) / tau)
      const swing = Math.pow(Math.sin(Math.PI * p), 2) * Math.exp(-0.5 * Math.pow((p - 0.365) / 0.182, 2))
      const tilt = (cycle === 0 ? -37.37 : 32.05) * Math.PI * swing / 180
      const sn = Math.sin(tilt)
      const cs = Math.cos(tilt)
      const pose = []
      for (let i = 0; i < 3; i += 1) {
        const a = base + i * tau / 3
        const x = 16.26 * Math.cos(a)
        const y = 16.26 * Math.sin(a)
        const depth = -y * sn
        const persp = 64.27 / (64.27 - y * cs)
        pose.push({ cx: 24 + x * persp, cy: 24 + depth * persp, r: 3.62 * persp })
      }
      return pose
    }

    const DOT_STATES = {
      default: { period: 1.3333, pose: defaultPose },
      search: { period: 0.6667, pose: searchPose },
      write: { period: 2, pose: writePose },
      read: { period: 2, pose: readPose },
      code: { period: 2.5, pose: codePose },
      think: { period: 3.6667, pose: thinkPose },
    }

    function detectDotsState(el) {
      const flow = el.closest('[data-chat-flow]') || document
      const nodes = flow.querySelectorAll('[data-chat-node-key]')
      const last = nodes[nodes.length - 1]
      if (last === undefined) return 'default'
      const head = (last.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48)
      if (/^(搜索|检索|查找|Search|Grep|Glob)/i.test(head)) return 'search'
      if (/^(读取|Read|Open)/i.test(head)) return 'read'
      if (/^(编辑|写入|Edit|Write|Apply)/i.test(head)) return 'write'
      if (/^(运行命令|命令|终端|Run|Shell|Bash|Command)/i.test(head)) return 'code'
      if (/^(思考|Thinking|Reason)/i.test(head)) return 'think'
      if (/^(工具调用|Tool)/i.test(head)) {
        const tool = head.replace(/^(工具调用|Tool)\s*·?\s*/i, '').toLowerCase()
        if (/cheapshot|screenshot|image|截图/.test(tool)) return 'read'
        if (/search|grep|glob|web_search|搜索/.test(tool)) return 'search'
        if (/pwsh|bash|shell|command|终端/.test(tool)) return 'code'
        if (/read|open|读取/.test(tool)) return 'read'
        if (/write|edit|apply|写入|编辑/.test(tool)) return 'write'
      }
      return 'think'
    }

    function drawDots(host, t) {
      const svg = host.firstElementChild
      if (!svg) return
      const state = DOT_STATES[host.dataset.cdState] || DOT_STATES.default
      const u = (t / 1000 / state.period) % 1
      const pose = state.pose(u)
      for (let i = 0; i < svg.children.length; i += 1) {
        const dot = svg.children[i]
        if (i >= pose.length) {
          dot.setAttribute('display', 'none')
          continue
        }
        dot.removeAttribute('display')
        dot.setAttribute('cx', pose[i].cx.toFixed(2))
        dot.setAttribute('cy', pose[i].cy.toFixed(2))
        dot.setAttribute('rx', pose[i].r.toFixed(2))
        dot.setAttribute('ry', pose[i].r.toFixed(2))
      }
    }

    function startDots() {
      if (dotsRaf !== 0) return
      const loop = (t) => {
        dotsRaf = 0
        let alive = false
        for (const host of Array.from(dotsHosts)) {
          if (!host.isConnected) { dotsHosts.delete(host); continue }
          alive = true
          drawDots(host, t)
        }
        if (alive) dotsRaf = requestAnimationFrame(loop)
      }
      dotsRaf = requestAnimationFrame(loop)
    }

    function mountDots() {
      for (const el of document.querySelectorAll('[data-chat-running]')) {
        if (el.querySelector('.cd-think')) continue
        const still = el.querySelector('span[aria-hidden="true"] > svg')
        const icon = still ? still.parentElement : null
        if (icon === null) continue
        icon.classList.add('cd-think-host')
        const host = document.createElement('span')
        host.className = 'cd-think'
        host.setAttribute('aria-hidden', 'true')
        host.dataset.cdState = detectDotsState(el)
        const ns = 'http://www.w3.org/2000/svg'
        const svg = document.createElementNS(ns, 'svg')
        svg.setAttribute('viewBox', '0 0 48 48')
        for (let i = 0; i < 4; i += 1) {
          const dot = document.createElementNS(ns, 'ellipse')
          dot.setAttribute('fill', 'currentColor')
          svg.append(dot)
        }
        host.append(svg)
        icon.append(host)
        dotsHosts.add(host)
      }
      if (dotsHosts.size > 0) startDots()
    }

    function updateDotsStates() {
      for (const host of Array.from(dotsHosts)) {
        if (!host.isConnected) { dotsHosts.delete(host); continue }
        const running = host.closest('[data-chat-running]')
        if (running !== null) host.dataset.cdState = detectDotsState(running)
      }
    }

    function installDots() {
      const restoreStyle = installStyle(STYLE_ID + '-dots', DOTS_CSS)
      let timer = 0
      const sync = () => {
        if (timer !== 0) return
        timer = setTimeout(() => { timer = 0; mountDots(); updateDotsStates() }, 120)
      }
      sync()
      const observer = new MutationObserver(sync)
      observer.observe(document.body, { childList: true, subtree: true, characterData: true })
      const watchdog = setInterval(() => {
        if (dotsHosts.size > 0 && dotsRaf === 0) startDots()
      }, 1000)
      return () => {
        restoreStyle()
        observer.disconnect()
        if (timer !== 0) clearTimeout(timer)
        clearInterval(watchdog)
        dotsHosts.clear()
        if (dotsRaf !== 0) cancelAnimationFrame(dotsRaf)
        dotsRaf = 0
      }
    }

    const SUB_KEY = 'dsh-claude-fake-plan'
    const SUB_PLANS = [
      {
        id: 'free',
        name: 'Free',
        price: '$0',
        per: '永久',
        was: '',
        features: ['本地模型可用', '基础主题', '本地聊天记录'],
      },
      {
        id: 'pro',
        name: 'Pro',
        price: '$20',
        per: '/ 月',
        was: '',
        features: ['无限对话', 'Claude Opus 5.5', '全部主题与订阅权益', '优先体验新功能'],
      },
      {
        id: 'max',
        name: 'Max',
        price: '$100',
        per: '/ 月',
        was: '$200 / 月',
        features: ['Pro 全部内容', '5× 用量', '最高优先级', '新功能早鸟'],
      },
    ]

    const SUB_CSS = [
      '#cc-sub-banner {',
      '  display: flex; align-items: center; gap: 9px; box-sizing: border-box;',
      '  position: relative; z-index: 2; width: 100%; margin: 10px 0 0; padding: 9px 11px;',
      '  border: 1px solid rgba(217, 119, 87, 0.28); border-radius: 10px;',
      '  background: linear-gradient(135deg, rgba(217, 119, 87, 0.15), rgba(217, 119, 87, 0.04));',
      '  color: #2E2418; font: inherit; text-align: left; cursor: pointer;',
      '  transition: border-color .15s, background .15s;',
      '}',
      '#cc-sub-banner:hover { border-color: rgba(217, 119, 87, 0.55); background: linear-gradient(135deg, rgba(217, 119, 87, 0.22), rgba(217, 119, 87, 0.06)); }',
      '#cc-sub-banner.is-subscribed { border-color: rgba(217, 119, 87, 0.5); background: linear-gradient(135deg, rgba(217, 119, 87, 0.24), rgba(217, 119, 87, 0.08)); }',
      '#cc-sub-banner svg { width: 16px; height: 16px; display: block; flex: none; }',
      '.cc-sub-banner-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }',
      '.cc-sub-banner-name { font-family: var(--dsw-font-family-brand, Georgia, serif); font-size: 13px; font-weight: 600; line-height: 1.15; }',
      '.cc-sub-banner-sub { font-size: 10px; line-height: 1.2; color: #83735C; }',
      '.cc-sub-banner-arrow { color: #D97757; font-size: 13px; flex: none; }',
      'body[data-ds-dark-theme] #cc-sub-banner { color: #F8F0DF; }',
      'body[data-ds-dark-theme] .cc-sub-banner-sub { color: #9F8F77; }',
      '[class*="collapsed"] > #cc-sub-banner { display: none !important; }',
      '#cc-sub-overlay { position: fixed; inset: 0; z-index: 99999; display: flex; align-items: center; justify-content: center; padding: 24px; background: rgba(14, 10, 6, .62); backdrop-filter: blur(7px); }',
      '#cc-sub-overlay[hidden] { display: none; }',
      '.cc-sub-modal { position: relative; width: min(720px, 100%); max-height: 88vh; overflow: auto; box-sizing: border-box; padding: 28px; border-radius: 18px; border: 1px solid rgba(74, 57, 34, .18); background: #FFFBF1; color: #2E2418; box-shadow: 0 30px 80px rgba(0, 0, 0, .45); }',
      'body[data-ds-dark-theme] .cc-sub-modal { border-color: rgba(250, 236, 210, .10); background: #241D15; color: #F8F0DF; }',
      '.cc-sub-close { position: absolute; top: 13px; right: 13px; width: 30px; height: 30px; border-radius: 7px; border: 1px solid rgba(74, 57, 34, .14); background: transparent; color: inherit; font-size: 19px; line-height: 1; cursor: pointer; }',
      'body[data-ds-dark-theme] .cc-sub-close { border-color: rgba(250, 236, 210, .12); }',
      '.cc-sub-head { display: flex; align-items: center; gap: 12px; }',
      '.cc-sub-head svg { width: 30px; height: 30px; flex: none; }',
      '.cc-sub-eyebrow { font-size: 9px; letter-spacing: .16em; color: #D97757; margin-bottom: 4px; }',
      '.cc-sub-modal h2 { margin: 0; font-family: var(--dsw-font-family-brand, Georgia, serif); font-size: 26px; line-height: 1.1; font-weight: 600; }',
      '.cc-sub-lead { margin: 12px 0 0; font-size: 12px; line-height: 1.6; color: #63523D; }',
      'body[data-ds-dark-theme] .cc-sub-lead { color: #D4C7AE; }',
      '.cc-sub-plans { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 18px 0 14px; }',
      '@media (max-width: 720px) { .cc-sub-plans { grid-template-columns: 1fr; } }',
      '.cc-sub-plan { display: flex; flex-direction: column; gap: 7px; min-width: 0; padding: 14px; border: 1px solid rgba(74, 57, 34, .16); border-radius: 12px; background: rgba(255, 255, 255, .38); }',
      'body[data-ds-dark-theme] .cc-sub-plan { border-color: rgba(250, 236, 210, .10); background: rgba(255, 255, 255, .025); }',
      '.cc-sub-plan-pro { border-color: rgba(217, 119, 87, .55); background: rgba(217, 119, 87, .08); box-shadow: 0 0 0 1px rgba(217, 119, 87, .10); }',
      '.cc-sub-plan-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
      '.cc-sub-plan h3 { margin: 0; font-family: var(--dsw-font-family-brand, Georgia, serif); font-size: 18px; font-weight: 600; }',
      '.cc-sub-rec { font-size: 9px; padding: 2px 6px; border-radius: 999px; background: rgba(217, 119, 87, .18); color: #BC5F40; }',
      'body[data-ds-dark-theme] .cc-sub-rec { color: #E59A74; }',
      '.cc-sub-price { font-family: var(--dsw-font-family-brand, Georgia, serif); font-size: 30px; line-height: 1; letter-spacing: -.02em; }',
      '.cc-sub-price small { font-family: var(--dsw-font-family, sans-serif); font-size: 11px; letter-spacing: 0; color: #83735C; margin-left: 4px; }',
      'body[data-ds-dark-theme] .cc-sub-price small { color: #9F8F77; }',
      '.cc-sub-was { min-height: 14px; font-size: 10px; color: #9F8F77; text-decoration: line-through; }',
      '.cc-sub-feats { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; font-size: 11px; line-height: 1.35; color: #63523D; }',
      'body[data-ds-dark-theme] .cc-sub-feats { color: #D4C7AE; }',
      '.cc-sub-feats li::before { content: "·"; color: #D97757; font-weight: 700; margin-right: 6px; }',
      '.cc-sub-cta { margin-top: auto; border: 0; border-radius: 8px; padding: 9px 10px; background: #D97757; color: #FFF9F0; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }',
      '.cc-sub-cta:hover { background: #E08A63; }',
      '.cc-sub-cta:disabled { background: rgba(74, 57, 34, .10); color: #83735C; cursor: default; }',
      'body[data-ds-dark-theme] .cc-sub-cta:disabled { background: rgba(250, 236, 210, .08); color: #9F8F77; }',
      '.cc-sub-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid rgba(74, 57, 34, .12); margin-top: 4px; padding-top: 12px; }',
      'body[data-ds-dark-theme] .cc-sub-foot { border-color: rgba(250, 236, 210, .10); }',
      '.cc-sub-note { font-size: 10px; color: #83735C; }',
      'body[data-ds-dark-theme] .cc-sub-note { color: #9F8F77; }',
      '.cc-sub-cancel { border: 0; background: none; color: #BC5F40; font: inherit; font-size: 10px; text-decoration: underline; cursor: pointer; }',
      '.cc-sub-cancel[hidden] { display: none; }',
      '#cc-sub-toast { position: fixed; left: 50%; top: 16px; z-index: 100000; transform: translate(-50%, -6px); opacity: 0; pointer-events: none; border: 1px solid rgba(217, 119, 87, .4); border-radius: 999px; background: #2E271E; color: #F9F2E3; padding: 8px 16px; font-size: 12px; box-shadow: 0 10px 30px rgba(0, 0, 0, .35); transition: opacity .18s, transform .18s; }',
      '#cc-sub-toast.show { opacity: 1; transform: translate(-50%, 0); }',
    ].join('\n')

    function readSubPlan() {
      try {
        const value = localStorage.getItem(SUB_KEY)
        return value === 'pro' || value === 'max' ? value : 'free'
      } catch {
        return 'free'
      }
    }

    function writeSubPlan(plan) {
      try {
        localStorage.setItem(SUB_KEY, plan)
      } catch {
        /* storage unavailable; the fake membership is session-only */
      }
    }

    function findNewChatButton() {
      for (const el of document.querySelectorAll('button, [role="button"]')) {
        const text = (el.textContent || '').replace(/\s+/g, '')
        if (!text.startsWith('新会话') && !text.startsWith('新建对话') && !text.startsWith('Newchat')) continue
        const rect = el.getBoundingClientRect()
        if (rect.width < 80 || rect.height < 20) continue
        if (rect.left > window.innerWidth * 0.4) continue
        if (rect.top > window.innerHeight * 0.35) continue
        return el
      }
      return null
    }

    function installSubscription() {
      const restoreStyle = installStyle(STYLE_ID + '-sub', SUB_CSS)
      let plan = readSubPlan()
      let toastTimer = 0
      let ensureTimer = 0
      let banner = null

      const overlay = document.createElement('div')
      overlay.id = 'cc-sub-overlay'
      overlay.hidden = true
      overlay.innerHTML = [
        '<div class="cc-sub-modal" role="dialog" aria-modal="true" aria-labelledby="cc-sub-title">',
        '<button class="cc-sub-close" type="button" data-cc-close aria-label="关闭">×</button>',
        '<div class="cc-sub-head">',
        BURST_SVG,
        '<div><div class="cc-sub-eyebrow">CLAUDE CODE</div><h2 id="cc-sub-title">选择你的会员</h2></div>',
        '</div>',
        '<p class="cc-sub-lead">像订阅 Claude 一样。选一档，立刻生效。</p>',
        '<div class="cc-sub-plans" id="cc-sub-plans"></div>',
        '<div class="cc-sub-foot">',
        '<span class="cc-sub-note">订阅即生效，可随时取消。</span>',
        '<button class="cc-sub-cancel" type="button" data-cc-cancel hidden>取消订阅</button>',
        '</div>',
        '</div>',
      ].join('')
      document.body.append(overlay)

      const toast = document.createElement('div')
      toast.id = 'cc-sub-toast'
      toast.setAttribute('role', 'status')
      document.body.append(toast)

      function showToast(message) {
        toast.textContent = message
        toast.classList.add('show')
        if (toastTimer !== 0) clearTimeout(toastTimer)
        toastTimer = setTimeout(() => {
          toastTimer = 0
          toast.classList.remove('show')
        }, 2600)
      }

      function planName(id) {
        return id === 'max' ? 'Claude Max' : 'Claude Pro'
      }

      function renderBanner() {
        if (banner === null || !banner.isConnected) return
        const subscribed = plan !== 'free'
        const name = banner.querySelector('.cc-sub-banner-name')
        const sub = banner.querySelector('.cc-sub-banner-sub')
        const arrow = banner.querySelector('.cc-sub-banner-arrow')
        if (name !== null) name.textContent = plan === 'max' ? 'Claude Max' : 'Claude Pro'
        if (sub !== null) sub.textContent = subscribed ? '已订阅' : '查看计划'
        if (arrow !== null) arrow.textContent = subscribed ? '✓' : '→'
        banner.classList.toggle('is-subscribed', subscribed)
      }

      function renderPlans() {
        const host = overlay.querySelector('#cc-sub-plans')
        if (host === null) return
        host.innerHTML = SUB_PLANS.map((entry) => {
          const current = entry.id === plan
          const label = current ? '当前计划' : entry.id === 'free' ? '切换到 Free' : '订阅 ' + entry.name
          return [
            '<article class="cc-sub-plan cc-sub-plan-' + entry.id + '">',
            '<div class="cc-sub-plan-head"><h3>' + entry.name + '</h3>' + (entry.id === 'pro' ? '<span class="cc-sub-rec">推荐</span>' : '') + '</div>',
            '<div class="cc-sub-price">' + entry.price + '<small>' + entry.per + '</small></div>',
            '<div class="cc-sub-was">' + entry.was + '</div>',
            '<ul class="cc-sub-feats">' + entry.features.map((f) => '<li>' + f + '</li>').join('') + '</ul>',
            '<button class="cc-sub-cta" type="button" data-cc-plan="' + entry.id + '"' + (current ? ' disabled' : '') + '>' + label + '</button>',
            '</article>',
          ].join('')
        }).join('')
        const cancel = overlay.querySelector('[data-cc-cancel]')
        if (cancel !== null) cancel.hidden = plan === 'free'
      }

      function openModal() {
        plan = readSubPlan()
        renderPlans()
        renderBanner()
        overlay.hidden = false
        const close = overlay.querySelector('[data-cc-close]')
        if (close !== null) close.focus()
      }

      function closeModal() {
        overlay.hidden = true
      }

      function subscribe(next) {
        plan = next
        writeSubPlan(plan)
        renderPlans()
        renderBanner()
        showToast(plan === 'free' ? '已切换回 Free' : '已订阅 ' + planName(plan))
        if (plan !== 'free') closeModal()
      }

      overlay.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null
        if (target === overlay || target === null) {
          closeModal()
          return
        }
        if (target.closest('[data-cc-close]')) {
          closeModal()
          return
        }
        if (target.closest('[data-cc-cancel]')) {
          subscribe('free')
          return
        }
        const pick = target.closest('[data-cc-plan]')
        if (pick !== null) {
          const next = pick.getAttribute('data-cc-plan')
          if (next !== null) subscribe(next)
        }
      })

      function onKey(event) {
        if (event.key === 'Escape' && !overlay.hidden) closeModal()
      }
      document.addEventListener('keydown', onKey)

      function ensureBanner() {
        if (banner !== null && banner.isConnected) {
          renderBanner()
          return
        }
        const button = findNewChatButton()
        if (button === null) return
        banner = document.createElement('button')
        banner.id = 'cc-sub-banner'
        banner.type = 'button'
        banner.innerHTML = [
          BURST_SVG,
          '<span class="cc-sub-banner-copy">',
          '<span class="cc-sub-banner-name">Claude Pro</span>',
          '<span class="cc-sub-banner-sub">查看计划</span>',
          '</span>',
          '<span class="cc-sub-banner-arrow">→</span>',
        ].join('')
        banner.addEventListener('click', openModal)
        const row = button.closest('[class*="newSessionRow"]')
        if (row !== null && row.parentElement !== null) {
          row.parentElement.insertBefore(banner, row.nextSibling)
        } else {
          const anchor = button.parentElement !== null ? button.parentElement : button
          anchor.insertAdjacentElement('afterend', banner)
        }
        renderBanner()
      }

      function scheduleEnsure() {
        if (ensureTimer !== 0) return
        ensureTimer = setTimeout(() => {
          ensureTimer = 0
          ensureBanner()
        }, 220)
      }

      ensureBanner()
      const observer = new MutationObserver(() => {
        if (banner === null || !banner.isConnected) scheduleEnsure()
      })
      observer.observe(document.body, { childList: true, subtree: true })

      return () => {
        observer.disconnect()
        if (ensureTimer !== 0) clearTimeout(ensureTimer)
        if (toastTimer !== 0) clearTimeout(toastTimer)
        document.removeEventListener('keydown', onKey)
        if (banner !== null) banner.remove()
        overlay.remove()
        toast.remove()
        restoreStyle()
      }
    }

    const tokens = {}
    for (const [name, value] of Object.entries(STATIC)) tokens[name] = { light: value, dark: value }
    for (const [name, value] of Object.entries(LIGHT)) tokens[name] = { light: value, dark: DARK[name] }

    function fallbackCss() {
      const lines = []
      const push = (selector, mode) => {
        lines.push(selector + ' {')
        for (const [name, pair] of Object.entries(tokens)) lines.push('  ' + name + ': ' + pair[mode] + ';')
        lines.push('}')
      }
      push('body', 'light')
      push('body[data-ds-dark-theme]', 'dark')
      return lines.join('\n')
    }

    function installStyle(id, css) {
      const tag = document.createElement('style')
      tag.id = id
      tag.textContent = css
      document.head.append(tag)
      return () => tag.remove()
    }

    const APPEARANCE_KEY = 'dsh-cc-appearance'

    function readAppearance() {
      try {
        const value = localStorage.getItem(APPEARANCE_KEY)
        if (value === 'dark' || value === 'light') return value
      } catch {}
      return 'light'
    }

    function applyAppearance(mode) {
      if (document.body === null) return
      if (mode === 'dark') {
        if (!document.body.hasAttribute('data-ds-dark-theme')) document.body.setAttribute('data-ds-dark-theme', '')
      } else if (document.body.hasAttribute('data-ds-dark-theme')) {
        document.body.removeAttribute('data-ds-dark-theme')
      }
      document.documentElement.style.colorScheme = mode
    }

    /* Paper by day, ink by night: a floating switch keeps the two palettes
       one click apart instead of following the host theme silently. */
    function installAppearance() {
      const button = document.createElement('button')
      button.id = 'cc-appearance-toggle'
      button.type = 'button'
      button.style.cssText = 'position:fixed;right:20px;bottom:44px;width:38px;height:38px;border-radius:50%;border:1px solid rgba(31,30,28,.14);background:rgba(255,255,255,.92);color:#4A463F;font-size:17px;line-height:1;cursor:pointer;z-index:2147483000;box-shadow:0 2px 10px rgba(31,30,28,.10);transition:background .15s'
      const sync = () => {
        const mode = readAppearance()
        button.textContent = mode === 'dark' ? '☀' : '☾'
        button.title = (mode === 'dark' ? '切换到日间模式' : '切换到夜间模式') + ' (Ctrl+Shift+L)'
        applyAppearance(mode)
      }
      const toggle = () => {
        const next = readAppearance() === 'dark' ? 'light' : 'dark'
        try { localStorage.setItem(APPEARANCE_KEY, next) } catch {}
        sync()
      }
      button.addEventListener('click', toggle)
      const onKey = (event) => {
        if (event.ctrlKey && event.shiftKey && (event.key === 'L' || event.key === 'l')) {
          event.preventDefault()
          toggle()
        }
      }
      document.addEventListener('keydown', onKey)
      document.body.append(button)
      const observer = new MutationObserver(() => applyAppearance(readAppearance()))
      observer.observe(document.body, {attributes: true, attributeFilter: ['data-ds-dark-theme']})
      sync()
      return () => {
        observer.disconnect()
        document.removeEventListener('keydown', onKey)
        button.remove()
      }
    }

    function apply(ctx) {
      ctx.effect(() => installStyle(STYLE_ID, FONT_CSS), 'claude-code-theme: typography')
      ctx.effect(() => installStyle(STYLE_ID + '-terminal', TERMINAL_CSS), 'claude-code-theme: terminal')
      ctx.effect(() => installStyle(STYLE_ID + '-model', MODEL_CSS), 'claude-code-theme: model chip')
      ctx.effect(() => installModelAlias(), 'claude-code-theme: model alias')
      ctx.effect(() => installStyle(STYLE_ID + '-sidebar', SIDEBAR_CSS), 'claude-code-theme: sidebar')
      ctx.effect(() => installTitle(), 'claude-code-theme: window title')
    ctx.effect(() => installHeroCopy(), 'claude-code-theme: hero copy')
      ctx.effect(() => installAppearance(), 'claude-code-theme: appearance')
      ctx.effect(() => installDots(), 'claude-code-theme: corner dots')
      ctx.effect(() => installSubscription(), 'claude-code-theme: fake subscription')
      registerBrand(ctx)

      const theme = ctx.theme
      if (theme !== undefined && typeof theme.overrideTokens === 'function') {
        ctx.effect(() => theme.overrideTokens(SOURCE, tokens), 'claude-code-theme: tokens')
        return
      }
      ctx.effect(() => installStyle(STYLE_ID + '-fallback', fallbackCss()), 'claude-code-theme: tokens (css fallback)')
    }

    return { inject: ['theme', 'slots'], apply }
  }
})
