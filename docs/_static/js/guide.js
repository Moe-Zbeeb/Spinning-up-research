(() => {
  const root = document.documentElement
  const read = key => {
    try {
      return localStorage.getItem('spinup-' + key)
    } catch {
      return null
    }
  }
  const save = (key, value) => {
    try {
      localStorage.setItem('spinup-' + key, value)
    } catch {}
  }

  root.dataset.theme = read('theme') === 'dark' ? 'dark' : 'light'
  root.dataset.view = read('view') === 'grid' ? 'grid' : 'list'

  document.addEventListener('DOMContentLoaded', () => {
    const viewButtons = document.querySelectorAll('.view-options button')
    const themeButtons = document.querySelectorAll('.theme-switch')
    const rail = document.querySelector('.wy-nav-side')
    const content = document.querySelector('.wy-nav-content-wrap')
    const menu = document.querySelector('.open-rail')
    const close = document.querySelector('.close-rail')
    const search = rail.querySelector('input[type="search"]')
    const mobile = matchMedia('(max-width: 860px)')

    function refresh() {
      for (const button of viewButtons) {
        button.setAttribute('aria-pressed', button.dataset.view === root.dataset.view)
      }
      for (const button of themeButtons) {
        const theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
        button.setAttribute('aria-label', 'Switch to ' + theme + ' mode')
      }
    }

    for (const button of themeButtons) {
      button.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
        save('theme', root.dataset.theme)
        refresh()
      })
    }

    for (const button of viewButtons) {
      button.addEventListener('click', () => {
        root.dataset.view = button.dataset.view
        save('view', root.dataset.view)
        refresh()
      })
    }
    refresh()

    function showMenu(open) {
      root.classList.toggle('menu-open', open)
      menu.setAttribute('aria-expanded', open)
      content.inert = open
      rail.inert = mobile.matches && !open
      if (open) {
        close.focus()
        rail.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' })
      }
    }

    showMenu(false)
    mobile.addEventListener('change', () => showMenu(false))
    menu.addEventListener('click', () => showMenu(true))
    close.addEventListener('click', () => {
      showMenu(false)
      menu.focus()
    })
    document.addEventListener('pointerdown', event => {
      if (content.inert && !rail.contains(event.target)) showMenu(false)
    })
    rail.addEventListener('click', event => {
      if (content.inert && event.target.closest('a')) showMenu(false)
    })
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && content.inert) {
        showMenu(false)
        menu.focus()
      }
      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey &&
          !event.target.matches('input, textarea, [contenteditable]')) {
        event.preventDefault()
        if (mobile.matches) showMenu(true)
        search.focus()
      }
    })

    const current = rail.querySelector('a[aria-current="page"]')
    if (current && !mobile.matches) current.scrollIntoView({ block: 'nearest' })
  })
})()
