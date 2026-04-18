document.addEventListener('DOMContentLoaded', function () {
  if (document.querySelectorAll(".rest-team-member").length > 0) {
    var backdrop = document.querySelector('.black-backdrop')
    var popupTargets = document.querySelectorAll(".profile-teaser-aboutus .cmp-teaser__image");
    var profilePopup = document.querySelector('.team-profile-popup')
    var profilePopupContent = document.querySelector('.team-profile-content')
    var closeBtn = document.querySelector("[data-close-popup]");

    var htmlStr = {
      imgPath: null,
      name: null,
      desc: null,
      cta: null,
    }

    closeBtn.addEventListener('click', function (e) {
      backdrop.classList.add('backdrop-hidden')
      profilePopup.style.display = 'none'
      profilePopupContent.innerHTML = ''
      document.body.style.overflow = 'unset'
    })

    popupTargets.forEach(function (pop) {
      pop.addEventListener('click', function (event) {
        var target = event.target.closest('.profile-teaser-aboutus')
        if (target.dataset.description) {
          var dataObj = {
            imgPath: target.dataset.imgpath,
            name: target.dataset.title,
            desc: target.dataset.description,
            ctaText: target.dataset.ctabtn,
            ctaLink: target.dataset.ctalink,
          }

          htmlStr.imgPath = '<div class="team-member-image"><img src="' + dataObj.imgPath + '" class="cmp-image__image "></div>'
          htmlStr.name = '<h2>' + dataObj.name + '</h2>'
          htmlStr.desc = '<div class="member-description">' + dataObj.desc + '</div>'
          htmlStr.cta = '<a class="red-arrow-btn" title="'+dataObj.ctaText+'" href="' + dataObj.ctaLink + '" target="_blank">' + dataObj.ctaText + '</a>'

          var popupContent = (dataObj.imgPath ? htmlStr.imgPath : '') + '<div class="team-profile-description-content">' + htmlStr.name + htmlStr.desc + (dataObj.ctaLink ? htmlStr.cta : '') + '</div>'

          profilePopupContent.innerHTML = popupContent

          backdrop.classList.remove('backdrop-hidden')
          profilePopup.style.display = 'block'
          document.body.style.overflow = 'hidden'
        }
      })
    })
  }
})