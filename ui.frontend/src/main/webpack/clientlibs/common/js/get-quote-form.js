import formSubmitEvent from '../../api-event/form-submit-event';

document.addEventListener('DOMContentLoaded', function () {

  sessionStorage.removeItem('thankyouPopup')

  var getDetailQuotePopupClose = document.querySelector('#get-detail-quote-popup-close');

  var countryName = document.getElementById("countryName");
  var cityName = document.getElementById("cityName");
  var referenceAreaCode = document.getElementById("referenceAreaCode");

  if (countryName) {
    countryName.addEventListener("change", function (e) {
      showCountryOtpForm(this.value);
    })
    showCountryOtpForm(countryName.value);

    function showCountryOtpForm(val) {
      if (cityName) {
        cityName.closest(".aem-GridColumn").style.display = "none"
      }
      if (referenceAreaCode) {
        referenceAreaCode.closest(".aem-GridColumn").style.display = "none"
      }
      if (val.toLowerCase() == "india") {
        if (cityName) {
          cityName.closest(".aem-GridColumn").style.display = "block";
        }
      } else {
        if (referenceAreaCode) {
          referenceAreaCode.closest(".aem-GridColumn").style.display = "block";
        }
      }
    }
  }

  document.querySelectorAll(".form-two-get-quote-submit-thank-you-redirection form").forEach(function (eachEl) {
    formSubmitEvent.lms(eachEl, function () {

    }, "thank-you");
  })
  document.querySelectorAll("#buyersGuideFormSubmit").forEach(function (eachForm) {
    formSubmitEvent.lms(eachForm, function () {
    }, "thank-you")
  })

  // CHF CONTACT TOGGLE FIELDS
  var programmeType = document.getElementById('programme-type')

  // RESIDENTIAL FIELDS
  var riParticipants = document.getElementById('ri-participants')
  var roomsType = document.querySelector('[data-form-option-id=ri-rooms-type]')
  var roomNumbers = document.querySelector('[data-form-option-id=ri-rooms-number]')

  var nriProgramme = document.getElementById('nri-programme')

  if (riParticipants && roomsType && roomNumbers && nriProgramme) {
    var riEle = riParticipants.closest('.form-text-extended')
    var typeEle = roomsType.closest('.form-options-extended')
    var numEle = roomNumbers.closest('.form-options-extended')
    var nriEle = nriProgramme.closest('.form-text-extended')

    riEle.style.display = 'none'
    typeEle.style.display = 'none'
    numEle.style.display = 'none'
    nriEle.style.display = 'none'

    if (programmeType) {
      programmeType.addEventListener('change', function (e) {
        if (programmeType.value === 'residential') {

          riEle.style.display = 'block'
          typeEle.style.display = 'block'
          numEle.style.display = 'block'
          
          nriEle.style.display = 'none'
          nriProgramme.value = ""

        } else if (programmeType.value === 'non-residential') {

          riEle.style.display = 'none'
          riParticipants.value = ""

          typeEle.style.display = 'none'
          typeEle.querySelectorAll('input').forEach(function(input) { input.checked = false })

          numEle.style.display = 'none'
          numEle.querySelector('select').value = 'NA'

          nriEle.style.display = 'block'

        } else {
          riEle.style.display = 'none'
          typeEle.style.display = 'none'
          numEle.style.display = 'none'
          nriEle.style.display = 'none' 
        }
      })
    }
  }
})