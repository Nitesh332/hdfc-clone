document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelectorAll(".blog-image-teaser").length > 0) {
      var backdrop = document.querySelector('.black-backdrop')
      var popupTargets = document.querySelectorAll(".blog-image-teaser");
      var profilePopup = document.getElementById('image-text-popup')  
      var profilePopupContent = document.getElementById('gallery-text-content')
      var closeBtn = document.querySelector("[data-close-popup]");
  
      var htmlStr = {
        imgPath: null,
        name: null,
        desc: null,
        cta: null,
      }
  
      closeBtn.addEventListener('click', function(e) {
        backdrop.classList.add('backdrop-hidden')
        profilePopup.style.display = 'none'
        profilePopupContent.innerHTML = ''
      })
  
      profilePopup.addEventListener('click', function(e) {
        if(e.target.closest('.nested-child')) return
  
        backdrop.classList.add('backdrop-hidden')
        profilePopup.style.display = 'none'
        profilePopupContent.innerHTML = ''
      })
      
      popupTargets.forEach(function(pop) {
        pop.addEventListener('click', function(event) {
          var target = event.target.closest('.cmp-teaser')
          var dataObj = {
            imgPath: target.dataset.img,
            title: target.dataset.title,
            desc: target.dataset.desc,
            ctaText: target.dataset.ctaText,
            ctaLink: target.dataset.ctaLink,
          }
  
          htmlStr.imgPath = '<div class="image-gallery"><img src="'+ dataObj.imgPath +'" class="cmp-image__image "></div>'
          htmlStr.title = '<h2>'+ dataObj.title +'</h2>'
          htmlStr.desc = '<div class="gallery-description">'+ dataObj.desc +'</div>'
  
          var popupContent = (dataObj.imgPath ? htmlStr.imgPath : '') + '<div class="gallery-description-content">' + htmlStr.title + htmlStr.desc + (dataObj.ctaLink ? htmlStr.cta : '') + '</div>'
  
          profilePopupContent.innerHTML = popupContent
  
          setTimeout(function() {
            backdrop.classList.remove('backdrop-hidden')
            profilePopup.style.display = 'block'
          }, 100);
        })
      })
    }
  })