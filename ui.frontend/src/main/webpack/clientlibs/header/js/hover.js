document.addEventListener('DOMContentLoaded', function () {

  var pmLinks = document.querySelectorAll('.primary-menu-link.dd')

  var headerBackdrop = document.querySelector('.header-backdrop')
  var hoverLinks = Array.from(pmLinks).map(function (item) {
    return item.getAttribute('id')
  })

  var activeFlag = false

  var hoverInterval;
  var timerSec = 0

  function addHover(link, panel, backdrop) {
    backdrop && backdrop.classList.remove('backdrop-hidden')
    link.classList.add('pm-hover')
    panel.classList.remove('hidden')
  }
  
  function removeHover(link, panel, backdrop) {
    backdrop && backdrop.classList.add('backdrop-hidden')
    link.classList.remove('pm-hover')
    panel.classList.add('hidden')
  }

  document.addEventListener('click', function(e) {
    if (activeFlag && !e.target.closest('.primary-menu-link.dd') && !e.target.closest('.adjust-wrap')) {
      activeFlag = false
      hoverLinks.forEach(function(ele) {
        var link = document.getElementById(ele)
        var panel = document.getElementById(ele + '-panel')
        removeHover(link, panel, headerBackdrop)
      })
    }
  })

  hoverLinks.forEach(function (link) {
    var linkEle = document.getElementById(link)
    var panelEle = document.getElementById(link + '-panel')

    linkEle.addEventListener('mouseover', function () {
      timerSec = 0
      hoverInterval = setInterval(() => {
        if (timerSec >= 50) addHover(linkEle, panelEle, headerBackdrop)
        else timerSec++
      }, 1);
    })

    linkEle.addEventListener('mouseout', function () {
      var filterCheck = hoverLinks.filter(function(link) { 
        var linkEle = document.getElementById(link)
        return linkEle.classList.contains('pm-hover') 
      })
      if (activeFlag && filterCheck.length <= 1) return
      clearInterval(hoverInterval)
      timerSec = 0
      removeHover(linkEle, panelEle, headerBackdrop)
    })

    panelEle.querySelector('.adjust-wrap').addEventListener('mouseover', function () {
      addHover(linkEle, panelEle, headerBackdrop)
    })

    panelEle.querySelector('.adjust-wrap').addEventListener('mouseout', function () {
      var filterCheck = hoverLinks.filter(function(link) { 
        var linkEle = document.getElementById(link)
        return linkEle.classList.contains('pm-hover') 
      })
      if (activeFlag && filterCheck.length <= 1) return
      removeHover(linkEle, panelEle, headerBackdrop)
    })
  })


  var header = document.querySelector('.navbar-sticky-top')
  var navHeight = document.querySelector('.secondary-navbar').offsetHeight
  var primaryNavHeight = document.querySelector('.primary-navbar').offsetHeight

  var contactUsImg = document.querySelector('.container.responsivegrid:not(.form-page-wrap) > .cmp-container > .container.responsivegrid.img-container')
  document.addEventListener('scroll', function (e) {
    if (window.innerWidth > 991) {
      if (window.scrollY > 180) {
        header.style.top = -navHeight + 'px'
        if (contactUsImg) contactUsImg.style.top = primaryNavHeight + 'px'
        header.style.boxShadow = '0 3px 9px 0 rgb(0 0 0 / 16%)'
      } else {
        header.style.top = '0px'
        if (contactUsImg) contactUsImg.style.top = 'unset'
        header.style.boxShadow = 'none'
      }
    }
  })

  var ecLink = document.getElementById('ec-link')
  var ecMenu = document.getElementById('ec-menu')
  var ecMenuVisible = false

  ecLink.addEventListener('mouseover', function () {
    timerSec = 0
    hoverInterval = setInterval(() => {
      if (timerSec >= 50) {
        ecLink.classList.add('active')
        ecMenu.style.display = 'block'
        headerBackdrop && headerBackdrop.classList.remove('backdrop-hidden')
      } else timerSec++
    }, 1);
  })
  ecMenu.addEventListener('mouseover', function () {
    ecLink.classList.add('active')
    ecMenu.style.display = 'block'
    headerBackdrop && headerBackdrop.classList.remove('backdrop-hidden')
  })
  ecLink.addEventListener('mouseout', function () {
    if (!ecMenuVisible) {
      ecLink.classList.remove('active')
      ecMenu.style.display = 'none'
      headerBackdrop && headerBackdrop.classList.add('backdrop-hidden')

      clearInterval(hoverInterval)
      timerSec = 0
    }
  })
  ecMenu.addEventListener('mouseout', function () {
    if (!ecMenuVisible) {
      ecLink.classList.remove('active')
      ecMenu.style.display = 'none'
      headerBackdrop && headerBackdrop.classList.add('backdrop-hidden')
    }
  })
})