var accordBtns = document.querySelectorAll('.buyers-guide-accordion .cmp-accordion__button')
var accordPanels = document.querySelectorAll('.buyers-guide-accordion .cmp-accordion__panel')

accordPanels.forEach(function (panel) {
    panel.style.display = 'none'
})

accordBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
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