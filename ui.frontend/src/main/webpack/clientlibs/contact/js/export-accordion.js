export function openAccords () {
  var accordBtns = document.querySelectorAll('.vacancy-form .gray-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__header > .cmp-accordion__button')
  if (accordBtns.length > 0) {
    accordBtns.forEach(function (btn) {
      var panelId = btn.getAttribute('aria-controls')
      btn.classList.add('cmp-accordion__active')
      document.querySelector('#' + panelId).style.display = 'block'
    })
  }
}