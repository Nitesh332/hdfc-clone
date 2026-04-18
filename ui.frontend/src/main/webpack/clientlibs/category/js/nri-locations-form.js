import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function() {
  var nriForm = document.getElementById('nri-locations-form')
  var nriSelect = document.getElementById('nri-select-form')
  var formValid = false

  nriSelect && nriSelect.addEventListener('change', function(event) {
    if (event.target.value === 'select') {
      nriSelect.setCustomValidity('Please select an item in the list.')
      formValid = false
    } else {
      formValid = true
      nriSelect.setCustomValidity('')
    }
  })

  nriForm && nriForm.addEventListener('submit', function(event) {
    event.preventDefault()
    if (formValid) { 
    let linkName = $('#residing-submit-btn').text().trim().replace(/ /g,"_").toLowerCase(); 
    let linkType = "button";
    let residinglocation = $("#nri-select-form option:selected").text().trim().replace(/ /g,"_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "residing",
            "linkhref": '',
        },
        "userInfo": {
            "location":  residinglocation
        }
    
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

      nriSelect && nriSelect.setCustomValidity('')
      var nriValue = document.getElementById('nri-select-form').value

      if (nriValue === 'other') {
        window.location.href = window.location.origin + '/content/housingdevelopmentfinancecorp/in/en/nri-locations/other-locations.html'
      } else {
        window.location.href = window.location.origin + '/content/housingdevelopmentfinancecorp/in/en/nri-locations/' + nriValue + '.html'
      }
    } else {
        // nriSelect.setCustomValidity('Please select an item in the list.')
    }
  })
})