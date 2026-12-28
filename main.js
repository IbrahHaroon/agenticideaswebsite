import {draw} from './artwork.js'

const canvas = document.querySelector('canvas')
const label = document.querySelector('.design select')
const options = document.querySelectorAll('.picker button')
const preview = document.querySelector('.preview')
const zoom = document.querySelector('#zoom')
const menu = document.querySelector('.menu')
const storageKey = 'agentic-ideas-design'
const render = () => draw(canvas, label.value)

function chooseDesign(name) {
  label.value = name
  document.documentElement.dataset.design = name
  options.forEach(button => button.setAttribute('aria-pressed', button.title === name))
  preview.querySelector('img').src = 'assets/' + name.toLowerCase() + '.png'
  render()
  try { localStorage.setItem(storageKey, name) } catch { /* Storage is optional. */ }
}

options.forEach(option => {
  const name = option.getAttribute('aria-label')
  label.add(new Option(name, name))
  option.title = name
  option.onclick = () => chooseDesign(name)
})
label.onchange = () => chooseDesign(label.value)
try {
  const saved = localStorage.getItem(storageKey)
  if ([...options].some(option => option.title === saved)) label.value = saved
} catch { /* Use the first design when storage is unavailable. */ }
chooseDesign(label.value)

let timer, lastSize = canvas.clientWidth + "x" + canvas.clientHeight
new ResizeObserver(([entry]) => {
  const size = entry.contentRect.width + "x" + entry.contentRect.height
  if(size === lastSize) return
  lastSize = size
  clearTimeout(timer)
  timer = setTimeout(render,80)
}).observe(canvas)


menu.onclick = () => menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click',event => {
  if(!menu.contains(event.target)) menu.setAttribute('aria-expanded',false)
})
document.addEventListener('keydown',event => {
  if(event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded',false)
    menu.focus()
  }
})
const download = document.querySelector('#download')
const installer = download.querySelector('[download]')

async function showDownload() {
  download.showModal()
  installer.style.display = 'none'
  try {
    const response = await fetch(installer.href, {method: 'HEAD'})
    if (response.ok && !response.headers.get('content-type')?.includes('text/html')) {
      installer.style.display = ''
      return
    }
  } catch { /* Static hosting may not include the local installer. */ }
  download.querySelector('p').textContent =
    'The Mac installer is unavailable here. You can still run the current version from source.'
  installer.href = 'https://github.com/IbrahHaroon/agenticideas#run-it-from-source'
  installer.removeAttribute('download')
  installer.textContent = 'View setup instructions'
  installer.style.display = ''
}

document.querySelectorAll('[data-download]').forEach(button => {
  button.onclick = () => installer.hasAttribute('download') ? showDownload() : download.showModal()
})
preview.onclick = () => {
  zoom.querySelector('img').src = preview.querySelector('img').src
  zoom.showModal()
  zoom.scrollLeft = (zoom.scrollWidth-zoom.clientWidth)/2
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = event => {
    const bounds = dialog.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close()
  }
})
