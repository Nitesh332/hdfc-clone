document.addEventListener('DOMContentLoaded', function () {
    var accordBtns = document.querySelectorAll('.campaign-faq-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__header > .cmp-accordion__button')
    var accordPanels = document.querySelectorAll('.campaign-faq-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__panel')
  
    if (accordPanels.length > 0) {
      accordPanels.forEach(function (panel) {
        panel.style.display = 'none'
      })
    }
  
    if (accordBtns.length > 0) {
      accordBtns.forEach(function (btn) {
        btn.addEventListener('click', function (event) {
          event.preventDefault()
          
          var panelId = btn.getAttribute('aria-controls')
  
          if (!btn.classList.contains('cmp-accordion__active')) {
  
            accordBtns.forEach(function (btn) {
              btn.classList.remove('cmp-accordion__active')
            })
            accordPanels.forEach(function (panel) {
              $(panel).slideUp()
            })
  
            $('#' + panelId).slideDown()
            btn.classList.add('cmp-accordion__active')
  
          } else {
            $('#' + panelId).slideUp()
            btn.classList.remove('cmp-accordion__active')
          }
        })
      })
    }
  })