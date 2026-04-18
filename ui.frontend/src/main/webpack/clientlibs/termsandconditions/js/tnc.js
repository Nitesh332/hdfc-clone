document.addEventListener('DOMContentLoaded', function () {
    var hash = location.hash
    if (location.hash) {
        document.querySelectorAll('.cmp-tabs__tab').forEach(function(tab) {
            tab.style.transition = 'unset'
        })
        if (hash === '#other') {
            document.querySelector('.cmp-tabs__tab:not(.cmp-tabs__tab--active)').click()
            document.querySelectorAll('.cmp-tabs__tab').forEach(function(tab) {
                tab.style.transition = 'all .5s linear'
            })
        }
    }
})