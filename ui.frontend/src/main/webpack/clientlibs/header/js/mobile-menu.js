document.addEventListener("DOMContentLoaded", function (e) {

  if (window.innerWidth < 992) {
    var openMenuBtn = document.querySelector('.mn-hamburger-btn')
    var openEcMenuBtn = document.querySelector('.mn-ec-menu-open')
    var mnEcMenuBtn = document.querySelector('#mn-ec-link')
    var mobileEcPopup = document.querySelector('.mn.ec-pop-up-div')
    var closeEcMenuBtn = document.querySelector('.mn.close-ec-btn')
    var mnPrimaryLinks = document.querySelectorAll('.mn-primary-menu-link.dd')
    var langDrop = document.querySelector('.region-select #langSelect')
    var langOpts = langDrop && langDrop.querySelectorAll('option')
    var optHtml = ''
    var viaMmenu = false
    var logoDiv = document.querySelector('.image.header-logo > .cmp-image')
    var logoSrc=document.querySelector(".image-text.header-logo > .cmp-image-text a .cmp-image__image_text")?document.querySelector(".image-text.header-logo > .cmp-image-text a .cmp-image__image_text").getAttribute("src"):"";
    var logoPath;
    if (logoDiv && logoDiv.dataset.asset) {
      logoPath = logoDiv.dataset.asset
    }else if(logoSrc)
    {
        logoPath=logoSrc;
    }


    langOpts.forEach(function(opt) {
      optHtml += '<option class="language-option" value="'+opt.value+'">'+opt.innerText+'</option>'
    })

    var menu = new Mmenu("#mn-menu",
      {
        offCanvas: {
          position: "left-front",
        },
        navbar: {
          add: false,
        },
        navbars: [
          {
            position: 'top',
            content: [
              '<div class="mn-menu-header">' +
              '<div class="mn-secondary-navbar">' +
              '<div class="call-us-div">' +
              '<a href="tel:9289200017" class="call-us-text">+91-9289200017 - Give a Missed Call</a>' +
              '</div>' +
              '</div>' +
              '<div class="mn-header-wrap">' +
              '<div class="mn-logo-select-wrap">' +
              '<a href="/content/housingdevelopmentfinancecorp/in/en.html">' +
              '<img class="mn-menu-hdfc-logo" src="'+logoPath+'" alt="HDFC Bank Logo">' +
              '</a>' +
              '<div class="secondary-menu-select-wrap">' +
              '<select name="language-options" id="langSelect">' +
              optHtml+
              '</select>' +
              '</div>' +
              '</div>' +
              '<a class="mn close-hamburger-btn" href="javascript: void(0)">' +
              '<img class="mn close-hamburger-icon" src="/content/dam/housingdevelopmentfinancecorp/hdfc-ltd-merger/header/menu/close.svg" alt="Close Icon">' +
              '</a>' +
              '</div>' +
              '</div>'
            ],
          }
        ],
      },
      {
        classNames: {
          selected: "active"
        },
      });

    var api = menu.API;

    var closeMenuBtn = document.querySelector('.mn.close-hamburger-btn')
    closeMenuBtn.addEventListener("click", function () {
      var currentPanel = document.querySelector('.mm-panel--opened')
      if (currentPanel) {
        api.closePanel(currentPanel)
      }
      api.close();
    });

    openMenuBtn.addEventListener("click", function () {
      api.open();
    });

    openEcMenuBtn.addEventListener('click', function () {
      api.close()
      viaMmenu = true
      mobileEcPopup.style.transitionDelay = '300ms'
      mobileEcPopup.style.transform = 'translateX(0%)'
      document.body.style.overflow = 'hidden'
    })

    mnEcMenuBtn.addEventListener('click', function () {
      viaMmenu = false
      mobileEcPopup.style.transitionDelay = '0ms'
      mobileEcPopup.style.transform = 'translateX(0%)'
      document.body.style.overflow = 'hidden'
    })

    closeEcMenuBtn.addEventListener('click', function () {
      if (viaMmenu) {
        api.open()
        mobileEcPopup.style.transform = 'translateX(-100%)'
      } else {
        mobileEcPopup.style.transform = 'translateX(-100%)'
      }
      document.body.style.overflow = 'unset'
    })

    Array.from(mnPrimaryLinks).forEach(function (link) {
      var subMenuLink = link.nextElementSibling.getAttribute('href')
      link.href = subMenuLink;
    })
  }
});