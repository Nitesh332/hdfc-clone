
import formSubmitEvent from '../../api-event/form-submit-event';
import { emiStickyCard } from '../../calculators/js/data-layer';
sessionStorage.setItem("lmsApiFn", "start");
var modal = document.querySelector('.form-one-insta-call')
var backdrop = document.querySelector('.loan-modal-backdrop')

export function showModal(modal, backdrop) {
    modal.style.display = 'block'
    backdrop.classList.remove('backdrop-hidden')
    document.body.style.overflow = 'hidden'
    setTimeout(function () {
        modal.classList.add('modal-open')
    }, 1)
}
document.addEventListener("DOMContentLoaded", function () {

    var showPopupOnload = document.getElementById('isShowPopup');
    var isGenericPopup = document.getElementById('isGenericPopup');
    var blackBackdrop = document.querySelector('.black-backdrop');
    var stockModal = document.getElementById('stock-modal')
    var closeStock = document.getElementById('close-stock-modal')

    if (showPopupOnload || window.location.hash == '#getPopup') {
        setTimeout(() => {
            showModal(modal, backdrop)
        }, 2000);
    }

    if (isGenericPopup && blackBackdrop && stockModal) {
        setTimeout(() => {
            showModal(stockModal, blackBackdrop)
        }, 1000);

        if (closeStock) {
          closeStock.addEventListener('click', function(e) {
            stockModal.classList.remove('modal-open')
            stockModal.body.style.overflow = 'unset'
            setTimeout(() => {
              stockModal.style.display = 'none'
              blackBackdrop.classList.add('backdrop-hidden')
            }, 350);
          })
        }
    }

    var modalGetQuote = document.querySelector('.form-two-get-quote')

    function hideModal(modal, backdrop) {
        modal.classList.remove('modal-open')
        document.body.style.overflow = 'unset'
        setTimeout(() => {
            modal.style.display = 'none'
            backdrop.classList.add('backdrop-hidden')
        }, 300);
        try {
            $("form").not("#developer-portal-form").trigger("reset");
            $('form [name=referenceAreaCode]').closest('.form-text-extended').css('display','none');
            $('form [name=employeeID]').closest('.form-text-extended').css('display','none');
            $("form").find(".valid").removeClass("valid");
            $('.error-txt').removeClass('d-block');
            $('.error-txt').text('');
        } catch (error) {
            console.warn(error);
        }
    }

    if (modal) {
        modal.addEventListener('click', function (event) {
            if (event.target.closest('.loan-modal')) return
            hideModal(modal, backdrop)
        })

        modal.querySelectorAll("form").forEach(function (eachForm) {
            formSubmitEvent.lms(eachForm, function (status, resp) {
                if (!status) {
                    hideModal(modal)
                    return
                }
                sessionStorage.setItem("lmsApiFn", "");
                hideModal(modal, backdrop)
                showModal(thankyoupopup, blackBackdrop)
            })
        });
    } else {
        console.warn("styleSheet form-one-insta-call not found");
    }

    if (document.getElementById('close-insta-call')) {
        document.getElementById('close-insta-call').addEventListener('click', function (e) {
            hideModal(modal, backdrop)
            localStorage.removeItem('formInfo')
        })
    }

    if (document.getElementById('close-get-quote-call')) {
        document.getElementById('close-get-quote-call').addEventListener('click', function (e) {
            hideModal(modalGetQuote, backdrop)
            localStorage.removeItem('formInfo')
        })
    }

    var apiTypesEl = document.querySelectorAll('#request-call-bacl')
    if (apiTypesEl) {
        apiTypesEl.forEach(function (eachEL) {
            eachEL.addEventListener("click", function (e) {
                showModal(modal, backdrop)
            })
        })
    }
    // document.querySelectorAll(".form-one-insta-call-click").forEach(function (eachElem) {
    document.querySelectorAll(".form-one-insta-call-click .cmp-teaser__action-link,.form-one-insta-call-wrap-click, .homepage-instant-call-back, #need-quote-btn, .revamped-banner.instant-call-back .cmp-teaser__action-link:first-child, #nri-quote-btn, .calculator-page-container .emi-calculator .calc-apply-online, .home-loan-tax-calculator .calc-apply-online,.home-loanPro .teaser .cmp-teaser__action-link:last-child").forEach(function (eachEl) {
        eachEl.addEventListener("click", function (e) {
            e.preventDefault();
            showModal(modal, backdrop)
        })
    })

    document.querySelectorAll(".emi-starting-card-teaser .cmp-teaser__action-link").forEach(function (eachEl) {
        var eachElText = eachEl.innerText.toLowerCase();
        eachEl.addEventListener("click", function (e) {
            if (eachElText.includes('call')) {
                e.preventDefault();
                showModal(modal, backdrop)
            }
            emiStickyCard(eachEl)
        })
    })

    var cancelButtons = document.querySelectorAll('#thankyou-close-btn');
    var blackBackdrop = document.querySelector('.black-backdrop');
    var thankyoupopup = document.querySelector('.thankyou-popup');

    cancelButtons.forEach(function (cancelButton) {
        cancelButton.addEventListener('click', function () {
            hideModal(thankyoupopup, blackBackdrop)
            hideModal(thankyoupopup, backdrop)
            try {
                hideModal(document.querySelector('.something-went-wrong-popup'), backdrop)
            } catch (error) {
                console.warn(error);
            }
            localStorage.removeItem('formInfo');
        })
    })

    if (blackBackdrop) {
        blackBackdrop.addEventListener('click', function () {
            hideModal(thankyoupopup, blackBackdrop)
            localStorage.removeItem('formInfo');
        })
    }

    document.querySelectorAll('#thankyou-btn').forEach(function (el) {
        el.addEventListener('click', function () {
            hideModal(thankyoupopup, blackBackdrop)
            hideModal(thankyoupopup, backdrop)
            try {
                hideModal(document.querySelector('.something-went-wrong-popup'), backdrop)
            } catch (error) {
                console.warn(error);
            }
            localStorage.removeItem('formInfo');
        })
    })

    // Misscall popup
    var missedCall = document.getElementById('missed-call');
    var missedCallPopup = document.getElementById('callPopup');
    var btnClose = document.getElementById('btn-close');
    var btnCancel = document.querySelector('#btn-close.btn-cancel')

    if (btnCancel) {
        btnCancel.addEventListener('click', function () {
            hideModal(missedCallPopup, blackBackdrop)
        })
    }

    if (btnClose) {
        btnClose.addEventListener('click', function () {
            hideModal(missedCallPopup, blackBackdrop)
        })
    }

    if (blackBackdrop) {
        blackBackdrop && blackBackdrop.addEventListener('click', function () {
            hideModal(missedCallPopup, blackBackdrop)
        })
    }

    if (window.innerWidth > 768) {
        if (missedCall) {

            missedCall.addEventListener('click', function (e) {
                e.preventDefault()
                showModal(missedCallPopup, blackBackdrop);
            })
        }
    }

    // Looking for home loan call popup
    var callPopup = document.querySelector('.call-popup-loan .cmp-teaser__content .cmp-teaser__action-container');

    if (window.innerWidth > 768) {

        if (callPopup) {

            callPopup.addEventListener('click', function (e) {
                e.preventDefault()
                showModal(missedCallPopup, blackBackdrop);
            })
        }
    }
})