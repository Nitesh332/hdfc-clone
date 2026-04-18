import { openAccords } from './export-accordion';

document.addEventListener('DOMContentLoaded', function () {
  openAccords()
  
  var labelCbs = document.querySelectorAll('.label-checkbox .cmp-form-options__field-label')
  if (labelCbs.length > 0) {
    labelCbs.forEach(function(cb) {
      cb.addEventListener('click', function(event) {
        cb.querySelector('input').checked ? cb.classList.add('checked') : cb.classList.remove('checked')
      })
    })
  }
})