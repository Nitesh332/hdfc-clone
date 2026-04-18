document.addEventListener('DOMContentLoaded', function(event) {
  var confirmForm = document.getElementById('qip-confirm-form-2018') 
  var confirmModalOne = document.getElementById('qip-confirm-popup-one-2018') ? document.getElementById('qip-confirm-popup-one-2018').closest('.generic-content-modal') : null
  var confirmModalTwo = document.getElementById('qip-confirm-popup-two-2018') ? document.getElementById('qip-confirm-popup-two-2018').closest('.generic-content-modal') : null
  var closeConfirmModalOne = document.getElementById('close-qip-confirm-popup-one-2018')
  var closeConfirmModalTwo = document.getElementById('close-qip-confirm-popup-two-2018')
  
  var termsForm = document.getElementById('qip-terms-form-2018')
  var termsValid = false
  var termsModal = document.getElementById('qip-terms-popup-2018') ? document.getElementById('qip-terms-popup-2018').closest('.generic-content-modal') : null
  var closeTermsModal = document.getElementById('close-qip-terms-popup-2018')

  var backdrop = document.querySelector('.black-backdrop')

  function hideModal(modal, backdrop) {
    modal.classList.remove('modal-open')
    document.body.style.overflow = 'unset'
    setTimeout(() => {
      modal.style.display = 'none'
      backdrop.classList.add('backdrop-hidden')
    }, 350);
  }

  function showModal(modal, backdrop) {
    modal.style.display = 'block'
    document.body.style.overflow = 'hidden'
    setTimeout(function () {
      modal.classList.add('modal-open')
      backdrop.classList.remove('backdrop-hidden')
    }, 1)
  }

  if (confirmForm) {
    closeConfirmModalOne.addEventListener('click', function(event) {
      hideModal(confirmModalOne, backdrop)
    })
    closeConfirmModalTwo.addEventListener('click', function(event) {
      hideModal(confirmModalTwo, backdrop)
    })

    confirmModalOne.addEventListener('click', function(event) {
      if (event.target.closest('.generic-content-modal-wrap')) return
      hideModal(confirmModalOne, backdrop)
    })
    confirmModalTwo.addEventListener('click', function(event) {
      if (event.target.closest('.generic-content-modal-wrap')) return
      hideModal(confirmModalTwo, backdrop)
    })

    confirmForm.addEventListener('submit', function(event) {
      event.preventDefault()
  
      var trueVal = []
      var confirmCbs = confirmForm.querySelectorAll('.cmp-form-options__field--checkbox')
      confirmCbs.forEach(function(cb) {
        if (cb.checked) {
          trueVal.push('true')
        } else {
          trueVal.push('false')
        }
      })
  
      if (trueVal.every(function(item) { return item === 'false' })) {
        showModal(confirmModalTwo, backdrop)
      } else if (trueVal[0] === 'false') {
        showModal(confirmModalOne, backdrop)
      } else if (trueVal[1] === 'false'){
        showModal(confirmModalTwo, backdrop)
      } else {
        location.href = '/content/housingdevelopmentfinancecorp/in/en/qip-tnc.html'
      }
    })
  }

  if (termsForm) {
    closeTermsModal.addEventListener('click', function(event) {
      hideModal(termsModal, backdrop)
    })

    termsModal.addEventListener('click', function(event) {
      if (event.target.closest('.generic-content-modal-wrap')) return
      hideModal(termsModal, backdrop)
    })
  
    termsForm.addEventListener('submit', function(event) {
      event.preventDefault()
  
      var confirmRadios = termsForm.querySelectorAll('.cmp-form-options__field--radio')
  
      confirmRadios.forEach(function(radio) {
        if (radio.checked && radio.value === 'yes') {
          termsValid = true
        }
      })
  
      if (termsValid) {
        termsValid = false
        window.open(location.origin + '/content/dam/housingdevelopmentfinancecorp/pdf/investors/services/qualified-institutions-placement/qualified-instiutions-placement-2018/project_tragopan_Final_Placement_Document_March_5_2018_0.pdf', '_blank')
      } else {
        showModal(termsModal, backdrop)
      }
    })
  }
})