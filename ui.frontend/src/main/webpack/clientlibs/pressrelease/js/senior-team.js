document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelectorAll(".senior-team-card").length > 0) {
      var backdrop = document.querySelector('.black-backdrop')
      var popupTargets = document.querySelectorAll(".senior-team-card");
      var profilePopup = document.getElementById('senior-team-popup')
      var profilePopupContent = document.getElementById('senior-team-popup-content')
      var closeBtn = document.querySelector(".button-close");
    
      closeBtn.addEventListener('click', function(e) {
        backdrop.classList.add('backdrop-hidden')
        profilePopup.style.display = 'none'
        profilePopupContent.innerHTML = ''
        document.body.style.overflow = 'unset'
      })
      profilePopup.addEventListener('click', function(e) {
        if(e.target.closest('.nested-child')) return
        backdrop.classList.add('backdrop-hidden')
        profilePopup.style.display = 'none'
        profilePopupContent.innerHTML = ''
        document.body.style.overflow = 'unset'
      })
      popupTargets.forEach(function(pop) {
        pop.addEventListener('click', function(event) {
          var target = event.target.closest('.senior-team-card')
          var dataObj = {
            title: target.dataset.title,
            imgPath: target.dataset.imgpath,
            desc: target.dataset.description,
            ctaBtn: target.dataset.ctabtn,
            ctaBtnLink: target.dataset.ctalink,
          }
          var popupContent = '<div class="team-member-image  ${child.managementTeamMemberImage ? "" : "d-none"}">'
                            +'  <img src="'+dataObj.imgPath+'" class="cmp-image__image " alt="">'
                            +'</div>'
                            +'<div class="team-profile-description-content">'
                            +'  <h2>'+dataObj.title+'</h2>'
                            +'  <div>'+dataObj.desc+'</div>'
                            +'  <a class="red-arrow-btn" title="'+dataObj.ctaBtn+'" target="_blank" href="'+dataObj.ctaBtnLink+'">'+dataObj.ctaBtn+'</a>'
                            +'</div>'
          profilePopupContent.innerHTML = popupContent
          backdrop.classList.remove('backdrop-hidden')
          profilePopup.style.display = 'block'
          document.body.style.overflow = 'hidden'
        })
      })
    }
  })