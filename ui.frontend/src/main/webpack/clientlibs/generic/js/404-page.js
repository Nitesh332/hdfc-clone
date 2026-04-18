document.addEventListener('DOMContentLoaded', function() {
  var pageContainer = document.querySelector('.page-not-found-container')
  var searchForm = pageContainer && pageContainer.querySelector('.cmp-form')
  var searchInp = pageContainer && pageContainer.querySelector('.cmp-form-text__text')

  if (searchForm) {
    searchForm.addEventListener('submit', function(event) {
      event.preventDefault()

      if (searchInp.value) { 
        location.href = '/content/housingdevelopmentfinancecorp/in/en/search.html?searchedFor='+searchInp.value
      }
    })
  } 
})