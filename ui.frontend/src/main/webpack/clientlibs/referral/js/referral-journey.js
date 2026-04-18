import { pushData } from '../../adobeDatalayer/js/pushData';
 import { pageName, pageCategory, pageSubCategory, languageSelect, pgloadtime } from "../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function() {

  // Journeys
  var mainJourney = document.querySelector('.referral-main-journey')
  var endJourney = document.querySelector('.referral-end-journey')

  var journeyOne = document.querySelector('.referral-journey-one')
  var journeyTwo = document.querySelector('.referral-journey-two')
  var journeyThree = document.querySelector('.referral-journey-three')

  var referMore = document.getElementById('refer-more')
  var processEnds = document.getElementById('process-ends')

  // Forms
  var accountForm = document.getElementById('account-details-form')
  var otpForm = document.getElementById('otp-form')
  var refereeForm = document.getElementById('referee-details-form')

  var referMoreForm = document.getElementById('refer-more-options')
  var referRadios = referMoreForm.querySelectorAll('.cmp-form-options__field--radio')

  // Other
  var processImg = document.getElementById('process-image')
  if (processImg) {
    var assetOne = processImg.getAttribute('data-asset')
    var assetTwo = processImg.getAttribute('data-asset-two')
    var assetThree = processImg.getAttribute('data-asset-three')
  }

  var processText = document.getElementById('process-text')
  var refereeText = document.getElementById('referee-text')
  var refereeTextContent 
  if (refereeText) {
    refereeTextContent = document.getElementById('referee-text').textContent
  }

  // Dropdown Toggles
  var refereeCountrySelect = document.getElementById('referee-country-select')
  var middleEastOffices = document.getElementById('middle-east-value')
  var indiaValue = document.getElementById('india-value')
  var otherValue = document.getElementById('other-value')

  var refCounter = 1

  if (refereeCountrySelect) {
    if (refereeCountrySelect.value === 'middle-east') {
      middleEastOffices.closest('.form-options-extended').style.display = 'block'
        otherValue.closest('.container.responsivegrid').style.display = 'block'
        indiaValue.closest('.container.responsivegrid').style.display = 'none'
      } else if (refereeCountrySelect.value === 'india') {
        middleEastOffices.closest('.form-options-extended').style.display = 'none'
        otherValue.closest('.container.responsivegrid').style.display = 'none'
        indiaValue.closest('.container.responsivegrid').style.display = 'block'
      } else {
        middleEastOffices.closest('.form-options-extended').style.display = 'none'
        otherValue.closest('.container.responsivegrid').style.display = 'block'
        indiaValue.closest('.container.responsivegrid').style.display = 'none'
      }

    refereeCountrySelect.addEventListener('change', function(e) { 
      if (refereeCountrySelect.value === 'middle-east') {
        middleEastOffices.closest('.form-options-extended').style.display = 'block'
        otherValue.closest('.container.responsivegrid').style.display = 'block'
        indiaValue.closest('.container.responsivegrid').style.display = 'none'
      } else if (refereeCountrySelect.value === 'india') {
        middleEastOffices.closest('.form-options-extended').style.display = 'none'
        otherValue.closest('.container.responsivegrid').style.display = 'none'
        indiaValue.closest('.container.responsivegrid').style.display = 'block'
      } else {
        middleEastOffices.closest('.form-options-extended').style.display = 'none'
        otherValue.closest('.container.responsivegrid').style.display = 'block'
        indiaValue.closest('.container.responsivegrid').style.display = 'none'
      }
    })
  }

  if (accountForm) { 
    accountForm.addEventListener('submit', function(e) {
      e.preventDefault()
      
      journeyOne.style.display = 'none'
      journeyTwo.style.display = 'block'

      if (processImg) processImg.querySelector('img').setAttribute('src', assetTwo)
    })
  }

  if (otpForm) {
    otpForm.addEventListener('submit', function(e) {
      e.preventDefault()
      var linkName = $(this).children('.button').children('#resend-otp-submit-btn').text().trim().replace(/ /g,"_").toLowerCase(); 
      var linkType = "button";
      var linkPosition = "otp:home_loan_referral_programme";
      var linkHref = "";
  
      var eventObjData = {
          "linkInfo": {
              "linkName": linkName,
              "linkType": linkType,
              "linkPosition": linkPosition,
              "linkhref": linkHref
          }
      };
      pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

      journeyTwo.style.display = 'none'
      journeyThree.style.display = 'block'
    })
  }

  if (refereeForm) {
    refereeForm.addEventListener('submit', function(e) {
      e.preventDefault()
      var titletext=$('#referee-text p').text().trim().replace(/ /g,"_").toLowerCase();
      var text=titletext.split('_')
      var linkPos;
  
      var linkName = $(this).children('.button').children('.cmp-form-button').text().trim().replace(/ /g,"_").toLowerCase(); 
      var linkType = "button";
      var linkHref = "";
      var mobileNumber=$('#phoneNumber').val();
      var emailId=$(this).children('.form-text-extended').find('#emailId').val();
      var location=$('#referee-country-select').val();
      var propertyLocation=$('#Property-Location').val();
      var productName=$('#reffered-product').val();

      if (Number(text[text.length - 1])){
        linkPos = text[text.length - 2] + text[text.length - 1];
      } else{
        linkPos = text[text.length - 1];
      }
  
      var eventObjData = {
          "linkInfo": {
              "linkName": linkName,
              "linkType": linkType,
              "linkPosition": linkPos+"_details",
              "linkhref": linkHref
          },
          "userInfo": {
            "mobileNumber":shaFunc.encr(mobileNumber),
            "emailId": shaFunc.encr(emailId),
            "location":location,
            "propertyLocation": propertyLocation,
            "productName": productName,
        }
    
      };
      pushData("click", pageName, pageCategory, linkPos+"_details", languageSelect, eventObjData);

      mainJourney.style.display = 'none'
      endJourney.style.display = 'block'
      referMore.style.display = 'block'

      if (processImg) processImg.querySelector('img').setAttribute('src', assetThree)
    })
  }
  
  if (referRadios.length > 0) {
    referRadios.forEach(function(radio) {
      radio.addEventListener('click', function(e) {
        var val = e.target.value

        if (val === 'yes') {
          refCounter++
          endJourney.style.display = 'none'
          mainJourney.style.display = 'block'
          processText.querySelector('h2').textContent = 'The more the merrier'
          if (processImg) processImg.querySelector('img').setAttribute('src', assetTwo)
          refereeText.querySelector('p').textContent = refereeTextContent.trim() +  ' ' + String(refCounter).padStart(2, '0')
        } else {
          referMore.style.display = 'none'
          processEnds.style.display = 'block'
          if (processImg) processImg.querySelector('img').setAttribute('src', assetThree)
        }
      })
    })
  }
})