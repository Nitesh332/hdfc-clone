export function hideModal(modal) {
    modal.classList.remove('modal-open')
    document.body.style.overflow = 'unset'
    modal.style.display = 'none'
    // backdrop.classList.add('backdrop-hidden')
  }
   
  export function showModal(modal) {
    modal.style.display = 'block'
    document.body.style.overflow = 'hidden'
    modal.classList.add('modal-open')
    // backdrop.classList.remove('backdrop-hidden')
  }
  export function showModalNew(modal) {
    modal.style.display = 'flex'
    document.body.style.overflow = 'hidden'
    modal.classList.add('modal-open')
    // backdrop.classList.remove('backdrop-hidden')
  }