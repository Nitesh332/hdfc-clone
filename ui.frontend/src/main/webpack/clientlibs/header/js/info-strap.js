document.addEventListener('DOMContentLoaded', function () {
    var infoStrip = document.getElementById('info-strip')
    var closeStrip = document.querySelector('#info-strip a')
    var stripKey = sessionStorage.getItem('strip')
    var stripFlag = false

    closeStrip && closeStrip.addEventListener('click', function (e) {
        e.preventDefault()
        infoStrip && infoStrip.closest('.info-strip').classList.remove('active')
        sessionStorage.setItem('strip','true')
    })

    document.addEventListener('scroll', function() {
      if (scrollY > 200 && !stripFlag) {
        !stripKey && infoStrip && infoStrip.closest('.info-strip').classList.add('active')
        stripFlag = true
      }
    })
})