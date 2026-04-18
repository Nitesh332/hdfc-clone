document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelectorAll(".rest-team-member").length > 0) {
        var backdrop = document.querySelector('.black-backdrop')
        var popupTargets = document.querySelectorAll(".rest-team-member");
        var profilePopup = document.querySelector('.team-profile-popup')
        var profilePopupContent = document.querySelector('.team-profile-content')
        var closeBtn = document.querySelector("[data-close-popup]");


        var htmlStr = {
            imgPath: null,
            title: null,
            desc: null,
            cta: null,
        }

          profilePopup.addEventListener('click', function(e) {
            if(e.target.closest('.nested-child')) return
            backdrop.classList.add('backdrop-hidden')
            profilePopup.style.display = 'none'
            profilePopupContent.innerHTML = ''
            document.body.style.overflow = 'unset'
          })

        popupTargets.forEach(function (pop) {
            pop.addEventListener('click', function (event) {
                var target = event.target.closest('.rest-team-member')
                if (target.dataset.desc) {
                    var dataObj = {
                        title: target.dataset.name,
                        imgPath: target.dataset.img,
                        desc: target.dataset.desc,
                        ctaBtn: target.dataset.ctatext,
                        ctaBtnLink: target.dataset.ctalink,
                    }

                    htmlStr.imgPath = '<div class="team-member-image"><img src="' + dataObj.imgPath + '" class="cmp-image__image "></div>'
                    htmlStr.title = '<h2>' + dataObj.title + '</h2>'
                    htmlStr.desc = '<div class="member-description">' + dataObj.desc + '</div>'
                    htmlStr.cta = '<a class="red-arrow-btn" title="'+dataObj.ctaBtn+'" href="' + dataObj.ctaBtnLink + '" target="_blank">' + dataObj.ctaBtn + '</a>'

                    var popupContent = (dataObj.imgPath ? htmlStr.imgPath : '') + '<div class="team-profile-description-content">' + htmlStr.title + htmlStr.desc + (dataObj.ctaBtnLink ? htmlStr.cta : '') + '</div>'

                    profilePopupContent.innerHTML = popupContent
                    backdrop.classList.remove('backdrop-hidden')
                    profilePopup.style.display = 'block';
                    document.body.style.overflow = 'hidden'
                }
            })
        })
    }
})