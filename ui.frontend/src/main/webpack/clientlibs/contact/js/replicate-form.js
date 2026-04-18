import { addValidations } from "../../validation/js/exports.js"
import { validationobj } from "../../validation/js/validation.js"

document.addEventListener('DOMContentLoaded', function () {
  var careerForm = document.getElementById('apply_now_form')

  function addCurrentWork () {

    var currentWorking = document.querySelectorAll('[data-form-option-id=current-working] input')
    var allToMonth = document.querySelectorAll('[data-form-option-id="to-month"] select')
    var allToYear = document.querySelectorAll('[data-form-option-id="to-year"] select')

    currentWorking.forEach(function(check) {
      check.addEventListener('change', function (e) {

        var target = e.target 

        currentWorking.forEach(function(item) {
          if (item != target) item.checked = false
        })

        allToMonth.forEach(function(month) {
          month.removeAttribute('disabled')
          month.value = 'NA'
        })

        allToYear.forEach(function(year) {
          year.removeAttribute('disabled')
          year.value = 'NA'
        })

        var currentContainer = target.closest('.replication-items')

        var currentToMonth = currentContainer.querySelector('[data-form-option-id="to-month"] select')
        var currentToYear = currentContainer.querySelector('[data-form-option-id="to-year"] select')

        if (target.checked) {

          if (currentToMonth && currentToYear) {
            currentToMonth.setAttribute('disabled', 'disabled')
            currentToYear.setAttribute('disabled', 'disabled')

            currentToMonth.value = 'NA'
            currentToYear.value = 'NA'
          }
        } else {
            currentToMonth.removeAttribute('disabled')
            currentToYear.removeAttribute('disabled')
        }
      })
    })
  }

  function incrementIds(repContainer) {
    var innerReps = repContainer.querySelectorAll('.replication-items')
    innerReps.forEach(function (rep, index) {
      for (let i = 0; i < 21; i++) {
        if (rep.classList.contains('replicated-' + i)) {
          rep.classList.remove('replicated-' + i)
          break;
        }
      }

      rep.classList.add('replicated-' + index)
      var labels = rep.querySelectorAll('label[for]')
      var inputs = rep.querySelectorAll('.cmp-input__field[id]')
      var names = rep.querySelectorAll('.cmp-input__field[name]')

      labels.forEach(function (label) {
        var labelFor = label.getAttribute('for').replace(/-item-./g, '')
        label.setAttribute('for', labelFor + '-item-' + index)
      })
      inputs.forEach(function (input) {
        var inputId = input.getAttribute('id').replace(/-item-./g, '')
        input.setAttribute('id', inputId + '-item-' + index)
        input.classList.add('post-input-event')
      })
      names.forEach(function (input) {
        var inputName = input.getAttribute('name').replace(/-item-./g, '')
        input.setAttribute('name', inputName + '-item-' + index)
        input.setAttribute('data-index', index+1)
      })
    })
  }
  
  function replicateForm (repContainer, repInp, replicateItem, indexed) {
    if (repContainer.children.length >= 20) return
    if (repContainer.children.length + Number(repInp.value) >= 20) return

    var numFields = repInp.value

    for (var i = 1; i <= numFields; i++) {
      var replicated = replicateItem.cloneNode(true)
      replicated.insertAdjacentHTML('afterBegin', replicateSeparator)
      replicated.insertAdjacentHTML('beforeEnd', addFieldBtns)
      
      if (indexed) {
        var currItem = indexed.closest('.replication-items')
        currItem.after(replicated)
      } else {
        repContainer.appendChild(replicated)
      }

      replicated.querySelector('.remove-field-btn').addEventListener('click', function (e) {
        e.preventDefault()
        e.target.closest('.replication-items').remove()
        incrementIds(repContainer)
        addCurrentWork()
      })

      replicated.querySelector('.add-field-btn').addEventListener('click', function (e) {
        e.preventDefault()
        replicateForm(repContainer, repInp, replicateItem, this)
      })
    }

    incrementIds(repContainer)
    addCurrentWork()

    $(repContainer).find('.post-input-event').each(function(index, el) {
      if (!$(el).hasClass('event-added')) {
        addValidations.currentForm(validationobj, el)
        $(el).addClass('event-added')
      }
    })
  }

  function toTitleCase(str) {
    return str.replace(
      /\w\S*/g,
      function(txt) {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
      }
    );
  }

  function renderSelectData(countryVal, stateVal, cityVal, stateEl, cityEl, respData) {
    var stateHtml = '<option value="NA">Select State</option>'
    var cityHtml = '<option value="NA">Select City</option>'

    if (stateVal == 'NA' || cityVal == 'NA' || stateVal == 'na' || cityVal == 'na') return

    Object.keys(respData[countryVal]).forEach(function (eachState) {
      var data = {
        value: eachState,
        text: eachState,
      }
      if (eachState == stateVal) {
        data.selected = "selected"
      }
      if (data.value == 'master' || data.value == 'MASTER') {
        return
      } else {
        stateHtml += getOptionTag(data)
      }
    })
    stateEl.innerHTML = stateHtml;

    (respData[countryVal][stateVal]).forEach(function (eachCity) {
      var data = {
        value: eachCity.city,
        text: eachCity.city,
      }
      if (cityVal == eachCity.city) {
        data.selected = "selected"
      }
      if (data.value == 'master' || data.value == 'MASTER') {
        return
      } else {
        cityHtml += getOptionTag(data)
      }
    })
    cityEl.innerHTML = cityHtml;

  }

  function getOptionTag(data) {
    var text = data.text.toUpperCase().replace(/-/g, " ").replace(/_/g, ' ');
    return '<option value="' + data.value + '" ' + (data.selected ? data.selected : '') + '> ' + toTitleCase(text) + '</option>'
  }

  var masterCityApiSelect = {};
  masterCityApiSelect["ourbranchs"] = {
    path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/our-branch",
    api: false,
  };

  var ourBranchRespData = {};

  document.querySelectorAll('[data-dropdown-apitype=ourbranchs]').forEach(function (eachEl) {
      var apitype = eachEl.dataset.dropdownApitype;

      if (!masterCityApiSelect[apitype].api) {
        masterCityApiSelect[apitype].api = true;
        var request = {
          path: masterCityApiSelect[apitype].path,
        };
        var formEl = eachEl.closest("form");

        switch (apitype) {
          case "ourbranchs":
            apiUtility
              .countriesDataApiFn(request, apitype)
              .then(function (resp) {
                resp = JSON.parse(resp);
                ourBranchRespData = resp.responseJson;

                document.querySelectorAll('[data-dropdown-apitype="' + apitype + '"]').forEach(function (eachElem) {
                  var dataCityNameVal = eachElem.getAttribute('data-city-name');
                  var stateEl = eachElem.querySelector('select')
                  var cityEl = formEl.querySelector('select[name="' + dataCityNameVal + '"]');

                  var countryVal = "INDIA"
                  var stateVal = "ANDHRA PRADESH"
                  var cityVal = "ANANTAPUR"
                  renderSelectData(countryVal, stateVal, cityVal, stateEl, cityEl, ourBranchRespData);
                  stateEl.value = 'NA'
                  cityEl.value = 'NA'

                  stateEl.addEventListener("change", function (e) {
                    stateVal = e.target.value;
                    renderSelectData(countryVal, stateVal, cityVal, stateEl, cityEl, ourBranchRespData);

                  })
                  cityEl.addEventListener("change", function (e) {
                    cityVal = e.target.value;
                    renderSelectData(countryVal, stateVal, cityVal, stateEl, cityEl, ourBranchRespData);
                  })
                })
              })
              .catch(function (err) {
                console.error(err);
              });
            break;
          default:
            break;
        }
      }
  });

  if (document.getElementById('reset-vacancy')) {
    document.getElementById('reset-vacancy').addEventListener('click', function (e) {
      e.preventDefault()

      location.reload()
    })
  }

  var mainMobile = document.getElementById('mobile-num')
  var altMobile = document.getElementById('alt-mobile-num')
  
  document.querySelectorAll("[type=tel]").forEach(function (tel) {
    var iti = window.intlTelInput(tel, {
      nationalMode: true,
      initialCountry: 'in',
      utilsScript: "/ui.apps/src/main/content/jcr_root/apps/housingdevelopmentfinancecorp/clientlibs/clientlib-intlTel/js/utils.js"
    });

    window[tel.getAttribute('id')] = iti

    var telWrap = tel.closest('.cmp-form-text')
    var errorSpan = telWrap.querySelector(".error-txt")
    var errorMsg = tel.dataset.errorMsg?.split(',') || ['This field is required.','Please enter valid mobile number.','Mobile No and Alternate Mobile No should not be the same.']

    var reset = function () {
      errorSpan.classList.remove('d-block');
      errorSpan.innerHTML = "";
    };

    // on blur: validate
    $(tel).on('input', function () {
      reset();
      if (tel.value.trim()) {
        
        if (iti.isValidNumber()) {
          reset()
          telWrap.classList.add('valid')

          if (tel == altMobile && altMobile.value.trim() == mainMobile.value.trim()) {
            errorSpan.classList.add('d-block');
            errorSpan.innerHTML = errorMsg[2];
            telWrap.classList.remove('valid')
          } else {
            reset()
            telWrap.classList.add('valid')
          }
        } else {
          errorSpan.classList.add('d-block');
          errorSpan.innerHTML = errorMsg[1];
          telWrap.classList.remove('valid')
        }
      } else if (telWrap.querySelector('.field-required')) {
        errorSpan.classList.add('d-block');
        errorSpan.innerHTML = errorMsg[0];
        telWrap.classList.remove('valid')
      }
    });

  })

  var fieldBtns = document.querySelectorAll('[data-replicate]')

  var replicateSeparator = '<div class="replicate-separator"></div>'
  var addFieldBtns = '<div class="anchor-btn-wrap anchor-btn-row"><a href="#" class="anchor-btn-link add-field-btn"><i class="fa-solid fa-circle-plus"></i></a><a href="#" class="anchor-btn-link remove-field-btn"><i class="fa-solid fa-circle-minus"></i></a></div>'

  fieldBtns.forEach(function (btn) {
    var repContainer = btn.closest('.cmp-accordion__panel').querySelector('.replication-container > .cmp-container')
    var repItem = repContainer.querySelector('.replication-items')
    var replicateItem = repItem.cloneNode(true)
    var repInp = btn.closest('.cmp-accordion__panel').querySelector('.dynamic-number')

    btn.addEventListener('click', function (event) {
      event.preventDefault()
      replicateForm(repContainer, repInp, replicateItem)
    })

    repInp.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault()

        replicateForm(repContainer, repInp, replicateItem)
      }
    })
  })

  var permaAddressCheck = document.querySelector('[data-form-option-id=same-as-present] input')
  var permaState = document.getElementById('perma-state')
  var permaCity = document.getElementById('perma-city')

  var presentState = document.getElementById('present-state')
  var presentCity = document.getElementById('present-city')

  if (permaAddressCheck) {
    permaAddressCheck.addEventListener('change', function (e) {
      if (permaAddressCheck.checked) {
        if (permaState && permaCity) {
          permaState.setAttribute('disabled', 'disabled')
          permaCity.setAttribute('disabled', 'disabled')

          permaState.value = presentState.value
          $(permaState).trigger('change')
          renderSelectData('INDIA', permaState.value, presentCity.value, permaState, permaCity, ourBranchRespData);
          permaCity.value = presentCity.value
          $(permaCity).trigger('change')

          presentState.addEventListener('change', function(e) {
            if (permaAddressCheck.checked) {
              permaState.value = presentState.value
              $(permaState).trigger('change')
              renderSelectData('INDIA', permaState.value, presentCity.value, permaState, permaCity, ourBranchRespData);
              permaCity.value = presentCity.value
              $(permaCity).trigger('change')
            }
          })

          presentCity.addEventListener('change', function() {
            if (permaAddressCheck.checked) {
              permaState.value = presentState.value
              $(permaState).trigger('change')
              renderSelectData('INDIA', permaState.value, presentCity.value, permaState, permaCity, ourBranchRespData);
              permaCity.value = presentCity.value
              $(permaCity).trigger('change')
            }
          })
        }
      } else {
        if (permaState && permaCity) {
          permaState.removeAttribute('disabled')
          permaCity.removeAttribute('disabled')

          permaState.value = 'NA'
          permaCity.value = 'NA'
        }
      }
    })
  }

  var relativeCheck = document.querySelectorAll('[data-form-option-id=relative-check] input')
  var relativeName = document.getElementById('relative-name')
  var relativeRelation = document.getElementById('relative-relation')
  var relativeLocation = document.getElementById('relative-location')

  if (relativeCheck.length > 0) {
    relativeCheck.forEach(function (rad) {
      rad.addEventListener('click', function (e) {

        if (rad.checked && rad.value == 'no') {
          if (relativeName && relativeRelation && relativeLocation) {
            relativeName.setAttribute('disabled', 'disabled')
            relativeName.value = '' 
            relativeRelation.setAttribute('disabled', 'disabled')
            relativeRelation.value = 'NA' 
            relativeLocation.setAttribute('disabled', 'disabled')
            relativeLocation.value = 'NA' 
          }
        } else {
          if (relativeName && relativeRelation && relativeLocation) {
            relativeName.removeAttribute('disabled')
            relativeRelation.removeAttribute('disabled')
            relativeLocation.removeAttribute('disabled')
          }
        }
      })
    })
  }

  var interviewCheck = document.querySelectorAll('[data-form-option-id=interview-check] input')
  var interviewProfile = document.getElementById('interview-profile')
  var interviewLocation = document.getElementById('interview-location')

  addCurrentWork()

  if (interviewCheck.length > 0) {
    interviewCheck.forEach(function (rad) {
      rad.addEventListener('click', function (e) {

        if (rad.checked && rad.value == 'no') {
          if (interviewProfile && interviewLocation) {
            interviewProfile.setAttribute('disabled', 'disabled')
            interviewProfile.value = 'NA'
            interviewLocation.setAttribute('disabled', 'disabled')
            interviewLocation.value = 'NA'
          }
        } else {
          if (interviewProfile && interviewLocation) {
            interviewProfile.removeAttribute('disabled')
            interviewLocation.removeAttribute('disabled')
          }
        }
      })
    })
  }

  if (document.querySelector('[type=file]')) {
    document.querySelector('[type=file]').addEventListener('change', function (e) {
      fileValidation()
    })
  }

  var inpWrapper = document.querySelector('.cmp-file-upload .cmp-input-wrapper')
  var fileWrapper = document.querySelector('.cmp-file-upload .uploaded-file-wrap')
  var removeFile = document.querySelector('.remove-file-btn')

  function fileValidation() {
    var fileInput = document.querySelector('[type=file]');

    var filePath = fileInput.value;
    var fileSize;

    if (fileInput.files.length > 0) {
      fileSize = fileInput.files[0].size
    }

    // pdf, doc, docx, odt
    var allowedExtensions = /(\.pdf)$/i;
    var newFile = filePath.split('\\')
    var fileName = newFile[newFile.length - 1]

    if (!allowedExtensions.exec(filePath) || fileName.split('.').length > 2 || fileSize > 5242880) {
      document.querySelector('.cmp-file-upload .error-txt').textContent = 'The selected ' + fileName + ' cannot be uploaded. Only PDF files are allowed with size less than 5MB.'
      fileInput.value = '';

      return false;
    } else {
      document.querySelector('.cmp-file-upload .error-txt').textContent = ''

      if (fileWrapper) {
        fileWrapper.style.display = 'block'
      }

      if (inpWrapper) {
        inpWrapper.style.display = 'none'
      }

      var fileNameSpan = document.querySelector('.cmp-file-upload .uploaded-file-name')

      if (fileNameSpan) {
        fileNameSpan.textContent = fileName
      }

      if (removeFile) {
        removeFile.addEventListener('click', function (e) {
          e.preventDefault()

          fileInput.value = ''
          fileNameSpan.textContent = ''
          inpWrapper.style.display = 'block'
          fileWrapper.style.display = 'none'
        })
      }
    }
  }
})