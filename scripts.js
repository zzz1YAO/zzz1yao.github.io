const root = document.documentElement
const controls = document.querySelector('.controls')
const theme = document.querySelector('#theme')
const language = document.querySelector('#language')
const menu = document.querySelector('#menu')
const navigation = document.querySelector('#navigation')
const links = [...navigation.querySelectorAll('a')]
const sections = links.map(link => document.querySelector(link.hash))
const systemDark = matchMedia('(prefers-color-scheme: dark)')
const narrow = matchMedia('(max-width: 860px)')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

function save(key, value) {
  try { localStorage.setItem(key, value) } catch { /* Preferences still work for this visit. */ }
}

function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light'
  theme.setAttribute('aria-pressed', String(dark))
}

let followSystem = !root.dataset.theme
systemDark.addEventListener('change', event => {
  if (followSystem) setTheme(event.matches)
})
setTheme(root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches)

theme.addEventListener('click', () => {
  followSystem = false
  setTheme(root.dataset.theme !== 'dark')
  save('theme', root.dataset.theme)
})

function localize() {
  const chinese = root.lang === 'zh-CN'
  navigation.setAttribute('aria-label', chinese ? '主导航' : 'Main')
  language.setAttribute('aria-label', chinese ? 'Switch to English' : '切换到中文')
}
language.addEventListener('click', () => {
  root.lang = root.lang === 'en' ? 'zh-CN' : 'en'
  save('language', root.lang)
  localize()
  updateNavigation()
})
localize()

function setMenu(open) {
  navigation.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.addEventListener('click', event => {
  const open = !navigation.classList.contains('open')
  setMenu(open)
  if (open && !event.detail) links[0].focus()
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('.site-header')) setMenu(false)
})
narrow.addEventListener('change', () => setMenu(false))

// Native fragment navigation keeps links shareable and the Back button useful.
function updateNavigation() {
  const marker = Math.max(100, innerHeight * 0.25)
  const nearEnd = scrollY + innerHeight >= root.scrollHeight - 2
  let active = sections[0]
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= marker) active = section
  }
  // Several section links can land at the same scroll position on tall screens.
  if (nearEnd) {
    const target = sections.find(section => section.matches(':target'))
    if (target && target.getBoundingClientRect().top >= 0) active = target
    else if (scrollY > 0) active = sections[sections.length - 1]
  }
  links.forEach(link => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
controls.hidden = false
root.classList.add('enhanced')
for (const event of ['scroll', 'resize', 'hashchange', 'load']) {
  window.addEventListener(event, updateNavigation, { passive: true })
}
updateNavigation()

const copy = document.querySelector('#copy')
const statusText = document.querySelector('.copy-status')
const address = document.querySelector('.address a')
let statusTimer
copy.hidden = !navigator.clipboard?.writeText
copy.addEventListener('click', async () => {
  const chinese = root.lang === 'zh-CN'
  try {
    await navigator.clipboard.writeText(address.textContent)
    statusText.textContent = chinese ? '已复制' : 'Email copied'
  } catch {
    window.getSelection().selectAllChildren(address)
    statusText.textContent = chinese ? '请手动复制' : 'Email selected. Copy manually.'
  }
  clearTimeout(statusTimer)
  statusTimer = setTimeout(() => { statusText.textContent = '' }, 2200)
})

// The wave follows the center of the portrait as the layout changes.
// It settles after the intro or a pointer move. Reduced-motion mode is static.
function drawRibbon(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const portrait = document.querySelector('.portrait')
  const intro = document.querySelector('.intro')
  let width, height, center, scale, fade, color
  let offset = reducedMotion.matches ? 0 : -0.65
  let target = 0
  let frame = 0

  function paint() {
    ctx.clearRect(0, 0, width, height)
    const start = Math.max(0, center - scale * 1.36)
    const end = Math.min(width, center + scale * 1.45)
    const step = Math.max(5, scale / 86)
    ctx.strokeStyle = ctx.fillStyle = color
    const rows = width <= 700 ? 21 : 39
    for (let row = 0; row <= rows; row++) {
      const z = row / rows
      const dots = row % 3 !== 0
      ctx.globalAlpha = dots ? .55 : .32
      ctx.lineWidth = .75
      ctx.beginPath()
      for (let x = start; x <= end + step; x += step) {
        const t = (x - center) / scale
        const a = (t + z * .32) * 4.55 + offset * .45
        const b = t * 3.3 - z * 2.1 + offset * .2
        const y = height * (.57 - .23 * t - .21 * Math.sin(a) + .105 * Math.sin(b)
          + (z - .5) * .48 + .44 * Math.max(0, -t - .2))
        if (dots) {
          const size = .72 + .48 * (1 - z)
          ctx.moveTo(x + size, y)
          ctx.arc(x, y, size, 0, Math.PI * 2)
        } else ctx.lineTo(x, y)
      }
      if (dots) ctx.fill()
      else ctx.stroke()
    }
    ctx.globalCompositeOperation = 'destination-in'
    ctx.globalAlpha = 1
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, width, height)
    ctx.globalCompositeOperation = 'source-over'
  }

  function layout() {
    const rect = canvas.getBoundingClientRect()
    const photo = portrait.getBoundingClientRect()
    const dpr = Math.min(2, devicePixelRatio)
    width = rect.width
    height = rect.height
    center = photo.left - rect.left + photo.width / 2
    scale = Math.min(width * .42, 620)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const dark = root.dataset.theme === 'dark'
    color = ctx.createLinearGradient(center - scale, height, center + scale * .75, 0)
    color.addColorStop(.2, dark ? '#5ad5ff' : '#18a4f8')
    color.addColorStop(.6, dark ? '#9189ff' : '#4941f3')
    color.addColorStop(1, dark ? '#d699ff' : '#975af6')
    fade = ctx.createLinearGradient(center - scale * 1.36, 0, center + scale * 1.45, 0)
    fade.addColorStop(0, 'transparent')
    fade.addColorStop(.18, 'transparent')
    fade.addColorStop(.3, 'rgba(0,0,0,.10)')
    fade.addColorStop(.39, 'black')
    fade.addColorStop(.81, 'black')
    fade.addColorStop(1, 'transparent')
    paint()
  }

  function animate() {
    offset += (target - offset) * .08
    paint()
    frame = Math.abs(target - offset) < .002 ? 0 : requestAnimationFrame(animate)
  }
  function move(value) {
    if (reducedMotion.matches) return
    target = value
    if (!frame) frame = requestAnimationFrame(animate)
  }
  intro.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') {
      move((event.clientX / width - .5) * 1.2 + (event.clientY - canvas.getBoundingClientRect().top) / height - .5)
    }
  })
  intro.addEventListener('pointerleave', () => move(0))
  reducedMotion.addEventListener('change', () => {
    cancelAnimationFrame(frame)
    frame = offset = target = 0
    paint()
  })
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(canvas)
  else window.addEventListener('resize', layout)
  new MutationObserver(layout).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] })
  layout()
  move(0)
}
drawRibbon(document.querySelector('#field'))
