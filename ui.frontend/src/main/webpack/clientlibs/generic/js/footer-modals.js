export function hideModal(modal, backdrop) {
  modal.classList.remove('modal-open')
  document.body.style.overflow = 'unset'
  setTimeout(() => {
    modal.style.display = 'none'
    backdrop.classList.add('backdrop-hidden')
  }, 350);
}

export function showModal(modal, backdrop) {
  modal.style.display = 'block'
  document.body.style.overflow = 'hidden'
  setTimeout(function () {
    modal.classList.add('modal-open')
    backdrop.classList.remove('backdrop-hidden')
  }, 1)
}


document.addEventListener('DOMContentLoaded', function() {
  var openRoi = document.getElementById('roi-popup-link')
  var roiModal = document.getElementById('roi-popup') ? document.getElementById('roi-popup').closest('.generic-content-modal') : null
  var closeRoi = document.getElementById('close-roi')
  var rplrPopup = document.querySelector('[title="RPLR"]');
  var roiPopup = document.querySelector('[title="ROI Range"]');
  
  var openPrime = document.getElementById('prime-lending-popup-link')
  var primeModal = document.getElementById('prime-lending-popup') ? document.getElementById('prime-lending-popup').closest('.generic-content-modal') : null
  var closePrime = document.getElementById('close-prime-lending')

  var backdrop = document.querySelector('.black-backdrop')

  if (roiModal) {
    roiModal.addEventListener('click', function(event){
      if (event.target.closest('.generic-content-modal-wrap')) return
      hideModal(roiModal, backdrop)
    })
  }
  if (primeModal) {
    primeModal.addEventListener('click', function(event){
      if (event.target.closest('.generic-content-modal-wrap')) return
      hideModal(primeModal, backdrop)
    })
  }

  if (openRoi) {
    openRoi.addEventListener('click', function(event) {
      event.preventDefault()
      showModal(roiModal, backdrop)
    })
  }
  if (roiPopup) {
    roiPopup.addEventListener('click', function(event) {
      event.preventDefault()
      showModal(roiModal, backdrop)
    })
  }
  if (closeRoi) {
    closeRoi.addEventListener('click', function(event){
      event.preventDefault()
      hideModal(roiModal,backdrop)
    })
  }

  if (openPrime) {
    openPrime.addEventListener('click', function(event) {
      event.preventDefault()
      showModal(primeModal, backdrop)
    })
  }
  if (rplrPopup) {
    rplrPopup.addEventListener('click', function(event){
      event.preventDefault()
      showModal(primeModal, backdrop);
  })
  }
  if (closePrime) {
    closePrime.addEventListener('click', function(event){
      event.preventDefault()
      hideModal(primeModal,backdrop)
    })
  }
})