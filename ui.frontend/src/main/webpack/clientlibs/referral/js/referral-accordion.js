document.addEventListener('DOMContentLoaded', function() {

  var viewMore = document.getElementById('more-faq-referral')
  var viewLess = document.getElementById('less-faq-referral')
  var accords = document.querySelectorAll('.gray-accordion .cmp-accordion .cmp-accordion__item')
  
  if (viewMore) {

    if (accords.length > 4) {
      accords.forEach(function(item, index) {
        if (index > 4) {
          item.style.display = 'none'
        }
      })
    }
    viewMore.style.display = 'block'
    viewLess.style.display = 'none'

    viewMore.addEventListener('click', function(e) {
      e.preventDefault()
      accords.forEach(function(acc) {
        acc.style.display = 'block'
      })
      viewMore.style.display = 'none'
      viewLess.style.display = 'block'
    })
  }

  if (viewLess) {
    viewLess.addEventListener('click', function(e) {
      e.preventDefault()
      accords.forEach(function(acc, index) {
        if (index > 4) {
          acc.style.display = 'none'
        }
      })
      viewMore.style.display = 'block'
      viewLess.style.display = 'none'
    })
  }
})