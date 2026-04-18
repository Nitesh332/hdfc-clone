export function showModal(modal, backdrop) {
    modal.style.display = 'block'
    backdrop.classList.remove('backdrop-hidden')
    document.body.style.overflow = 'hidden'
    setTimeout(function () {
        modal.classList.add('modal-open')
    }, 1)
}