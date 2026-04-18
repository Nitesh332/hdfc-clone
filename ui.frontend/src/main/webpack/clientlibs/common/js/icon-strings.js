document.addEventListener('DOMContentLoaded', function() {
  var checkboxDesc = document.querySelectorAll('.cmp-form-options__field-description')
  var tableData = document.querySelectorAll('td')

  if (tableData.length > 0) {
    tableData.forEach(function(td) {
      if (td.textContent.includes('<%y%>')) {
        var newInner = td.textContent
        var checkIcon = newInner.replace('<%y%>', '<span class="tick-icon"></span>')
        td.innerHTML = ''
        td.textContent = ''
        td.innerHTML = checkIcon
      }
    })
  }

  if (checkboxDesc.length > 0) {
    checkboxDesc.forEach(function(cb) {
      if (cb.textContent.includes('<%whatsapp%>')) {
        var newInner = cb.textContent
        var whatsappIcon = newInner.replace('<%whatsapp%>', '<span class="inline-whatsapp-icon"></span>')
        cb.innerHTML = ''
        cb.textContent = ''
        cb.innerHTML = whatsappIcon
      }
    })
  }
})