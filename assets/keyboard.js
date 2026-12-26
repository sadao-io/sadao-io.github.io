// The keyboard on KBEasyReach's page. Nothing typed on it is kept or sent.
const demo = document.querySelector('.demo')
const board = demo.querySelector('.board')
const keys = demo.querySelector('.keys')
const typed = demo.querySelector('.typed span')
const buttons = [...demo.querySelectorAll('[data-to]')]
const letters = [...demo.querySelectorAll('[data-key]')]
let shifted = false

demo.querySelectorAll('[hidden]').forEach(part => part.hidden = false)

function move(layout) {
  demo.dataset.layout = layout
  buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.to === layout))
}
buttons.forEach(button => button.addEventListener('click', () => move(button.dataset.to)))

function shift(on) {
  shifted = on
  demo.classList.toggle('shifted', on)
  for (const letter of letters) {
    const text = on ? letter.dataset.shifted : letter.dataset.key
    const mark = 'mark-' + text.codePointAt(0).toString(16)
    if (document.getElementById(mark)) letter.innerHTML = `<svg viewBox="0 0 30 30"><use href="#${mark}"/></svg>`
    else letter.textContent = text
  }
}

function press(key) {
  if (key.dataset.do === 'shift') return shift(!shifted)
  if (key.dataset.do === 'globe') {
    shift(false)
    demo.dataset.language = demo.dataset.language === 'th' ? 'en' : 'th'
    return
  }
  let text = [...typed.textContent]
  if (key.dataset.do === 'delete') text.pop()
  else text.push(key.dataset.do === 'space' ? ' ' : shifted ? key.dataset.shifted : key.dataset.key)
  typed.textContent = text.slice(-80).join('')
  if (shifted && key.dataset.key) shift(false)
}

// A press types; once it travels, it's a swipe that carries the keys along.
let touch
board.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button) return
  const key = event.target.closest('[data-key], [data-do]')
  touch = { x: event.clientX, key, swiping: false }
  board.setPointerCapture(event.pointerId)
  key?.classList.add('down')
})
board.addEventListener('pointermove', event => {
  if (!touch) return
  const distance = event.clientX - touch.x
  if (!touch.swiping && Math.abs(distance) < 12) return
  touch.swiping = true
  touch.key?.classList.remove('down')
  keys.style.transition = 'none'
  keys.style.transform = `translateX(${60 * Math.tanh(distance / 120)}px)`
})
function end(event) {
  if (!touch) return
  const { x, key, swiping } = touch
  touch = null
  key?.classList.remove('down')
  keys.style.transition = keys.style.transform = ''
  if (event.type === 'pointercancel') return
  if (!swiping) { if (key) press(key); return }
  const distance = event.clientX - x
  if (Math.abs(distance) < 36) return
  const from = demo.dataset.layout, right = distance > 0
  move(right ? (from === 'left' ? 'full' : 'right') : (from === 'right' ? 'full' : 'left'))
}
board.addEventListener('pointerup', end)
board.addEventListener('pointercancel', end)
