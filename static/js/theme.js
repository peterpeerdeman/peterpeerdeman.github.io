// Theme (system / light / dark, like next-themes) and mobile menu. No dependencies.
(function () {
  var root = document.documentElement
  function apply() {
    var t = localStorage.getItem('theme')
    var dark = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
    root.classList.toggle('dark', dark)
    root.style.colorScheme = dark ? 'dark' : 'light'
  }
  apply()
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', apply)
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle')
    if (btn) btn.addEventListener('click', function () {
      localStorage.setItem('theme', root.classList.contains('dark') ? 'light' : 'dark')
      apply()
    })
    var menu = document.getElementById('mobile-menu')
    var open = document.getElementById('menu-toggle')
    var close = document.getElementById('menu-close')
    if (menu && open) open.addEventListener('click', function () { menu.hidden = false })
    if (menu && close) close.addEventListener('click', function () { menu.hidden = true })
  })
})()
