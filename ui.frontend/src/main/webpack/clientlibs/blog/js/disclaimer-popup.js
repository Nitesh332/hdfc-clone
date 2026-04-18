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
  var callUsModal = document.getElementById('disc-popup') ? document.getElementById('disc-popup').closest('.disclaimer-popup') : null
  var closeCallUs = document.getElementById('close-disclaimer')

  var backdrop = document.querySelector('.black-backdrop');

  if (!domUtils.getCookie ('disclaimer')){
    showModal(callUsModal, backdrop);
  }

  if (callUsModal) {
    callUsModal.addEventListener('click', function(e){
      if (e.target.closest('.diclaimer-modal-body')) return
      hideModal(callUsModal, backdrop);
    })
  }

  if (closeCallUs) {
    closeCallUs.addEventListener('click', function(e){
      e.preventDefault()
      hideModal(callUsModal, backdrop);
      domUtils.setCookie ('disclaimer', 'true', 1000 * 60 * 60  *24)
    })
  }
})
