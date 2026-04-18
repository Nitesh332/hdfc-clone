document.addEventListener('DOMContentLoaded', function() {
  var headerLogo = document.querySelector('.image.header-logo .cmp-image__link')

  if (headerLogo) {
    headerLogo.setAttribute('href', headerLogo.getAttribute('href') + '/')
  }
})