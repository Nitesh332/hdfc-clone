document.addEventListener('DOMContentLoaded', function (e) {
  var cityFilter = document.getElementById('helpline-centers')

  if (cityFilter) {
    cityFilter.addEventListener('change', function (e) {
      if (e.target.value === 'all') {
        var allCities = document.querySelectorAll('.helpline-data')
        allCities.forEach(function (city) {
          if (window.innerWidth < 991) {
            city.style.display = 'inline-block'
          }
          else {
            city.style.display = 'flex'
          }
        })
        return
      }
      Array.from(cityFilter.children).forEach(function (opt) {
        var state = document.querySelectorAll('.' + opt.value)
        state.forEach(function (city) {
          city.style.display = 'none'
        })
      })
      var filteredCities = document.querySelectorAll('.helpline-data.' + e.target.value)
      filteredCities.forEach(function (city) {
        if (window.innerWidth < 991) {
          city.style.display = 'inline-block'
        }
        else {
          city.style.display = 'flex'
        }
      })
    })
  }
})