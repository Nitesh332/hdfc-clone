

var globalCount;

var userCity;
var userState;
var userCountry;

var map;

var latlng;
var userLat;
var userLng;
let queryParams = JSON.parse(localStorage.getItem("branchDetails"));
let storeCityState = document.querySelector("#branch-list")?.dataset.storeCityState;
let hasQueryParams;
if (queryParams) {
  try {
    hasQueryParams = queryParams[0]?.country || queryParams[0]?.state || queryParams[0]?.city;
  } catch (error) {
    void error;
  }
}
if (hasQueryParams && storeCityState == 'true') {
  try {
    userCountry = queryParams[0]?.country?.toUpperCase();
    userState = queryParams[0]?.state?.toUpperCase();
    userCity = queryParams[0]?.city?.toUpperCase();
    // Default center if geolocation not used
    applyFilters(userCountry, userState, userCity);
  } catch (error) {
    void error;
  }
}
else {
  // navigator.geolocation.getCurrentPosition(function (pos) {
  //   // var crd = pos.coords
  //   // userLat = crd.latitude
  //   // userLng = crd.longitude

  //   // // latlng = new google.maps.LatLng(userLat, userLng);

  //   // // map = new google.maps.Map(document.getElementById('map'), {
  //   // //   center: latlng,
  //   // //   zoom: 12,
  //   // // })
  //   // const lat = userLat;
  //   // const lng = userLng;

  //   // // Make reverse geocoding request to Nominatim
  //   // fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`)
  //   //   .then(response => response.json())
  //   //   .then(data => {
  //   //     const address = data.address || {};

  //   //     const userCountry = (address.country || "").toUpperCase();
  //   //     const userState = (address.state || "").toUpperCase();
  //   //     const userCity = (
  //   //       address.city ||
  //   //       address.town ||
  //   //       address.village ||
  //   //       address.hamlet ||
  //   //       ""
  //   //     ).toUpperCase();

  //   //     const branchCount = document.getElementById('branch_count');

  //   //     const selectCountry = document.getElementById('branch-country');
  //   //     const selectState = document.getElementById('branch-state');
  //   //     const selectCity = document.getElementById('branch-city');

  //   //     if (document.querySelectorAll('.locate-us-cards').length > 0) {
  //   //       const countries = Array.from(document.querySelectorAll('[data-branch-country]'))
  //   //         .map(item => item.dataset.branchCountry)
  //   //         .filter((value, index, self) => self.indexOf(value) === index)
  //   //         .sort();

  //   //       const countryStr = createOptions(countries);
  //   //       selectCountry.innerHTML = countryStr;

  //   //       if (countries.includes(userCountry)) {
  //   //         selectCountry.value = userCountry;
  //   //       }

  //   //       const initialCountry = selectCountry.value;
  //   //       const stateCount = filterStates(initialCountry, selectCountry, selectState, selectCity);

  //   //       document.querySelectorAll('#branch-state option').forEach(opt => {
  //   //         if (opt.value === userState) {
  //   //           selectState.value = userState;
  //   //           filterCities(userState, selectCity, 'state');
  //   //         }
  //   //       });

  //   //       globalCount = stateCount;
  //   //       branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;

  //   //       let cityFound = false;
  //   //       document.querySelectorAll('#branch-city option').forEach((opt, index, arr) => {
  //   //         if (opt.value === userCity) {
  //   //           selectCity.value = userCity;
  //   //           const initCount = filterCards(selectCountry.value, selectState.value, selectCity.value);
  //   //           globalCount = initCount;
  //   //           branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;
  //   //           cityFound = true;
  //   //         } else if (!cityFound && index === arr.length - 1) {
  //   //           selectCity.value = opt.value;
  //   //           const initCount = filterCards(selectCountry.value, selectState.value, selectCity.value);
  //   //           globalCount = initCount;
  //   //           branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;
  //   //         }
  //   //       });

  //   //       // Event listeners
  //   //       selectCountry.addEventListener('change', () => {
  //   //         const currentCountry = selectCountry.value;
  //   //         const countryCount = filterStates(currentCountry, selectCountry, selectState, selectCity);
  //   //         globalCount = countryCount;
  //   //         branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;
  //   //       });

  //   //       selectState.addEventListener('change', () => {
  //   //         const currentState = selectState.value;
  //   //         filterCities(currentState, selectCity, 'state');
  //   //         const stateCount = filterCards(selectCountry.value, selectState.value, selectCity.value);
  //   //         globalCount = stateCount;
  //   //         branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;
  //   //       });

  //   //       selectCity.addEventListener('change', () => {
  //   //         const cityCount = filterCards(selectCountry.value, selectState.value, selectCity.value);
  //   //         globalCount = cityCount;
  //   //         branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;
  //   //       });
  //   //     }
  //   //   })
  //   //   .catch(error => {
  //   //     console.error("Reverse geocoding failed:", error);
  //   //   });
  //   // Default values
  //   callDefault();
  // }, function (err) {
  //   console.warn("Error detected. Falling back to default location.", err);
  //   callDefault()


  // })
  callDefault();
}

function callDefault() {
  // Default values
  const DEFAULT_COUNTRY = 'INDIA';
  const DEFAULT_STATE = 'MAHARASHTRA';
  const DEFAULT_CITY = 'MUMBAI';

  const branchCount = document.getElementById('branch_count');

  const selectCountry = document.getElementById('branch-country');
  const selectState = document.getElementById('branch-state');
  const selectCity = document.getElementById('branch-city');

  if (document.querySelectorAll('.locate-us-cards').length > 0) {
    // Get unique countries
    const countries = Array.from(document.querySelectorAll('[data-branch-country]'))
      .map(item => item.dataset.branchCountry)
      .filter((country, index, arr) => arr.indexOf(country) === index)
      .sort();

    // Populate country dropdown
    const countryStr = createOptions(countries);
    selectCountry.innerHTML = countryStr;

    // Set default country
    selectCountry.value = DEFAULT_COUNTRY;

    // Filter and populate states
    const stateCount = filterStates(DEFAULT_COUNTRY, selectCountry, selectState, selectCity);
    globalCount = stateCount;
    branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;

    // Filter and populate cities based on state
    selectState.value = DEFAULT_STATE;
    filterCities(DEFAULT_STATE, selectCity, 'state');
    selectCity.value = DEFAULT_CITY;

    // Filter cards for the final default selection
    const initCount = filterCards(selectCountry.value, selectState.value, selectCity.value);
    globalCount = initCount;
    branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;

    // Dropdown change listeners
    selectCountry.addEventListener('change', () => {
      const currentCountry = selectCountry.value;
      const countryCount = filterStates(currentCountry, selectCountry, selectState, selectCity);
      globalCount = countryCount;
      branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;
    });

    selectState.addEventListener('change', () => {
      const currentState = selectState.value;
      filterCities(currentState, selectCity, 'state');
      const stateCount = filterCards(selectCountry.value, selectState.value, selectCity.value);
      globalCount = stateCount;
      branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;
    });

    selectCity.addEventListener('change', () => {
      const cityCount = filterCards(selectCountry.value, selectState.value, selectCity.value);
      globalCount = cityCount;
      branchCount.innerHTML = globalCount > 1 ? `${globalCount} Branches found` : `${globalCount} Branch found`;
    });
  }
}

function getLatLng(card) {
  // try {
  //   var link = card.querySelector('.direction-office')
  //   var lat = link.dataset.lat
  //   var lng = link.dataset.lng
  //   return { lat: lat, lng: lng }
  // } catch (error) {

  //   console.warn(card, { lat: lat, lng: lng })
  //   return { lat: lat, lng: lng };
  // }
}

function calculateDistance(latlng, destLatLng) {
  var distance = "";

  // if (destLatLng) {

  //   if (latlng) {
  //     var meterDist = google.maps.geometry.spherical.computeDistanceBetween(latlng, destLatLng)
  //     distance = meterDist && (meterDist / 1000).toFixed(2)
  //   } else {
  //     var defaultLatLng = new google.maps.LatLng(19.2101955, 72.863352)
  //     var meterDist = google.maps.geometry.spherical.computeDistanceBetween(defaultLatLng, destLatLng)
  //     distance = meterDist && (meterDist / 1000).toFixed(2)
  //   }
  // }

  return distance
}

function createOptions(arr) {
  var htmlStr = '';
  arr.forEach(function (item) {
    if (item) {
      var capitalized = item.split(' ').map(function (word) {
        if (word.length > 0) {
          return word[0].toUpperCase() + word.substring(1).toLowerCase()
        }
      }).join(' ');

      htmlStr += '<option value="' + item + '">' + capitalized + '</option>'
    }
  })
  return htmlStr
}

function filterStates(country, countryDropdown, stateDropdown, cityDropdown) {
  if (country == 'INDIA') {
    stateDropdown.closest('.options').style.display = 'block'

    var states = Array.from(document.querySelectorAll('[data-branch-country="INDIA"]')).map(function (item) {
      return item.dataset.branchState
    }).filter(function (state, index, arr) {
      return arr.indexOf(state) == index
    })
    var sortedStates = states.sort()
    var stateStr = createOptions(sortedStates)
    stateDropdown.innerHTML = stateStr

    var initialState = stateDropdown.value

    filterCities(initialState, cityDropdown, 'state')

    var count = filterCards(countryDropdown.value, stateDropdown.value, cityDropdown.value)
    return count
  } else {
    stateDropdown.closest('.options').style.display = 'none'

    filterCities(country, cityDropdown, 'country')
    var count = filterCards(countryDropdown.value, stateDropdown.value, cityDropdown.value)
    return count
  }
}

function filterCities(countryState, cityDropdown, type) {
  if (type == 'country') {
    var cities = Array.from(document.querySelectorAll('[data-branch-country="' + countryState + '"]')).map(function (item) {
      return item.dataset.branchCity
    }).filter(function (city, index, arr) {
      return arr.indexOf(city) == index
    })

    var sortedCities = cities.sort()
    var cityStr = createOptions(sortedCities)
    cityDropdown.innerHTML = cityStr
  }

  if (type == 'state') {
    var cities = Array.from(document.querySelectorAll('[data-branch-state="' + countryState + '"]')).map(function (item) {
      return item.dataset.branchCity
    }).filter(function (city, index, arr) {
      return arr.indexOf(city) == index
    })

    var sortedCities = cities.sort()
    var cityStr = createOptions(sortedCities)
    cityDropdown.innerHTML = cityStr
  }
}

var markers = []

function filterCards(country, state, city, initCount, latlng) {
  var count = 0

  // for (let i = 0; i < markers.length; i++) {
  //   markers[i].setMap(null);
  // }
  document.querySelectorAll('.locate-us-cards').forEach(function (card) {
    if (card.dataset.branchCountry == country) {
      // var latLngObj = getLatLng(card)
      // var destLatLng = new google.maps.LatLng(latLngObj.lat, latLngObj.lng)
      // var distance = calculateDistance(latlng, destLatLng)

      // if (card.querySelector('.kms')) {
      //   card.querySelector('.kms').textContent = distance + ' Kms'
      // }

      // map.setCenter(destLatLng)
      // var marker = new google.maps.Marker({
      //   position: destLatLng,
      //   map,
      //   title: card.dataset.branchTitle,
      // });
      // markers.push(marker)

      card.style.display = 'block'
    } else {
      card.style.display = 'none'
    }
  })

  if (state) {
    // for (let i = 0; i < markers.length; i++) {
    //   markers[i].setMap(null);
    // }
  }
  document.querySelectorAll('.locate-us-cards').forEach(function (card) {
    if (card.dataset.branchState == state) {
      // var latLngObj = getLatLng(card)
      // var destLatLng = new google.maps.LatLng(latLngObj.lat, latLngObj.lng)
      // var distance = calculateDistance(latlng, destLatLng)

      // if (card.querySelector('.kms')) {
      //   card.querySelector('.kms').textContent = distance + ' Kms'
      // }

      // map.setCenter(destLatLng)
      // var marker = new google.maps.Marker({
      //   position: destLatLng,
      //   map,
      //   title: card.dataset.branchTitle,
      // });
      // markers.push(marker)

      card.style.display = 'block'
    } else {
      card.style.display = 'none'
    }
  })

  if (city) {
    // for (let i = 0; i < markers.length; i++) {
    //   markers[i].setMap(null);
    // }
  }
  document.querySelectorAll('.locate-us-cards').forEach(function (card) {
    if (card.dataset.branchCity == city) {
      // var latLngObj = getLatLng(card)
      // var destLatLng = new google.maps.LatLng(latLngObj.lat, latLngObj.lng)
      // var distance = calculateDistance(latlng, destLatLng)

      // if (card.querySelector('.kms')) {
      //   card.querySelector('.kms').textContent = distance + ' Kms'
      // }

      // map.setCenter(destLatLng)
      // var marker = new google.maps.Marker({
      //   position: destLatLng,
      //   map,
      //   title: card.dataset.branchTitle,
      // });
      // markers.push(marker)

      card.style.display = 'block'
      count++
    } else {
      card.style.display = 'none'
    }
  })
  initCount = count
  return initCount
}
document.querySelectorAll(".detail-page").forEach(function (ele) {
  try {
    let anchorLink = ele.querySelector("a");
    if (!anchorLink || anchorLink.href == "" || !anchorLink.href) {
      ele.style.display = "none"
    } else {
      ele.style.display = "inline-block";
    }
  } catch (error) {

  }
})

function applyFilters(country, state, city) {
  try {
    const branchCount = document.getElementById('branch_count');
    const selectCountry = document.getElementById('branch-country');
    const selectState = document.getElementById('branch-state');
    const selectCity = document.getElementById('branch-city');

    // Populate country dropdown
    const countries = Array.from(document.querySelectorAll('[data-branch-country]'))
      .map(item => item.dataset.branchCountry)
      .filter((c, i, a) => a.indexOf(c) === i);
    selectCountry.innerHTML = createOptions(countries.sort());
    if (country) selectCountry.value = country;

    // Populate state dropdown
    const stateCount = filterStates(country, selectCountry, selectState, selectCity);
    if (state) {
      selectState.value = state;
      filterCities(state, selectCity, 'state');
    }

    // Populate city dropdown and filter cards
    if (city) {
      selectCity.value = city;
      globalCount = filterCards(country, state, city);
    } else {
      globalCount = stateCount;
    }

    branchCount.innerHTML = globalCount > 1 ? globalCount + ' Branches found' : globalCount + ' Branch found';

    selectCountry.addEventListener('change', function (e) {
      var currentCountry = selectCountry.value
      var countryCount = filterStates(currentCountry, selectCountry, selectState, selectCity)
      globalCount = countryCount
      branchCount.innerHTML = globalCount > 1 ? globalCount + ' Branches found' : globalCount + ' Branch found'
    })

    selectState.addEventListener('change', function (e) {
      var currentState = selectState.value
      filterCities(currentState, selectCity, 'state')
      var stateCount = filterCards(selectCountry.value, selectState.value, selectCity.value)
      globalCount = stateCount
      branchCount.innerHTML = globalCount > 1 ? globalCount + ' Branches found' : globalCount + ' Branch found'
    })

    selectCity.addEventListener('change', function (e) {
      var cityCount = filterCards(selectCountry.value, selectState.value, selectCity.value)
      globalCount = cityCount
      branchCount.innerHTML = globalCount > 1 ? globalCount + ' Branches found' : globalCount + ' Branch found'
    })

  } catch (error) {
    void error;
  }
}
