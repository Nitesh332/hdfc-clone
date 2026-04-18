document.addEventListener('DOMContentLoaded', function () {

    var modal = document.querySelector('.loan-modal')
    var backdrop = document.querySelector('.loan-modal-backdrop')
    var quoteInp = document.getElementById('loan-amt-quote')

    function hideModal(modal, backdrop) {
        modal.classList.remove('modal-open')
        document.body.style.overflow = 'unset'
        setTimeout(() => {
            modal.style.display = 'none'
            backdrop.classList.add('backdrop-hidden')
        }, 300);
    }

    function showModal(modal, backdrop) {
        modal.style.display = 'block'
        backdrop.classList.remove('backdrop-hidden')
        document.body.style.overflow = 'hidden'
        setTimeout(function () {
            modal.classList.add('modal-open')
        }, 1)
    }

    if (backdrop) {
        backdrop && backdrop.addEventListener('click', function () {
            hideModal(modal, backdrop)
        })
    }

    var maxValue = quoteInp ? quoteInp.getAttribute('max') : 0
    if (quoteInp) {
        quoteInp.addEventListener('change', function () {
            var valInNumber = (quoteInp.value).replaceAll(',', '')
            var quoteValInc = Number(valInNumber)
            if (quoteValInc == '') {
                quoteInp.value = ''
            } else {
                quoteInp.value = quoteValInc.toLocaleString('en-in')
            }
        })

        quoteInp.addEventListener('input', function (e) {
            if (/[^0-9\,]/.test(e.target.value) || /\,/.test(e.data)) {
                quoteInp.value = 0
            } else {
                var quoteValInc = (quoteInp.value).replaceAll(',', '')
                quoteValInc = Number(quoteValInc)
                if (quoteValInc > maxValue) {
                    quoteInp.value = maxValue
                }
            }
        })
    }
})