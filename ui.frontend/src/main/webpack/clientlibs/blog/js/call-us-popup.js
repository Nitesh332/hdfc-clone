// call us popup
function hideModal(modal, backdrop) {
    modal.classList.remove('modal-open')

    setTimeout(() => {
      modal.style.display = 'none'
      backdrop.classList.add('backdrop-hidden')
    }, 350);
  }
  
  function showModal(modal, backdrop) {
    modal.style.display = 'block'

    setTimeout(function () {
      modal.classList.add('modal-open')
      backdrop.classList.remove('backdrop-hidden')
    }, 1)
  }

document.addEventListener('DOMContentLoaded', function () {
  var openCallUs = document.getElementById('call-us-link')
  var callUsModal = document.getElementById('callUs-popup') ? document.getElementById('callUs-popup').closest('.call-us-popup') : null
  var closeCallUs = document.getElementById('close-popup')

  var backdrop = document.querySelector('.black-backdrop');

  if (callUsModal) {
    callUsModal.addEventListener('click', function(e){
      if (e.target.closest('.generic-content-modal-wrap')) return
      hideModal(callUsModal, backdrop);
    })
  }

  if (openCallUs) {
    openCallUs.addEventListener('click', function(e) {
      e.preventDefault()
      showModal(callUsModal, backdrop)
    })
  }
  if (closeCallUs) {
    closeCallUs.addEventListener('click', function(e){
      e.preventDefault()
      hideModal(callUsModal,backdrop)
    })
  }
})