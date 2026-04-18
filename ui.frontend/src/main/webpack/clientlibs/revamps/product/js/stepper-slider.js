import { slickSettings } from "./stepper-slick-settings";
import { articlesSettings } from "../../../common/js/merger-slider-home-loan";
document.addEventListener('DOMContentLoaded', function(e) {
  
  $('.stepper-tabs-wrap > .stepper-tab-list').slick(slickSettings);
  var articlesList = document.querySelector('.container.responsivegrid.articles .cmp-container')
  if (articlesList && articlesList.childElementCount > 4 || screen.width < 1081)
    $('.articles-teaser.hidden-articles .container.responsivegrid.articles .cmp-container').slick(articlesSettings);

  var scrollFlag = false
  var moreSectionLink = document.getElementById('more-section-link')
  var moreContainer;
  if (moreSectionLink) {
    moreContainer = document.getElementById(moreSectionLink.dataset.target)
  }

  setTimeout(() => {
    document.addEventListener('scroll', function() {
      if (moreContainer && !scrollFlag) {
        moreContainer.style.display = 'none'
        scrollFlag = true
      }
    })
  }, 1000);

  setTimeout(() => {
    if (moreContainer && !scrollFlag) {
      moreContainer.style.display = 'none'
      scrollFlag = true
    }
  }, 2000);
  
  var slickPrev = document.querySelector('.stepper-tabs-wrap .slick-prev')
  var slickNext = document.querySelector('.stepper-tabs-wrap .slick-next')

  var activeTab = document.querySelector('.stepper-tabs-wrap > .stepper-tab-list .tab-active')

  if (activeTab) {

    if (!activeTab.previousElementSibling) {
      slickPrev.classList.add('slick-disabled')
    } else {
      slickPrev.classList.remove('slick-disabled')
    }
    if (!activeTab.nextElementSibling) {
      slickNext.classList.add('slick-disabled')
    } else {
      slickNext.classList.remove('slick-disabled')
    }
  }
  
  function switchToPrevious() {
    var slickCurrent = document.querySelector('.stepper-tabs-wrap > .stepper-tab-list .tab-active')
  
    if (slickCurrent.previousElementSibling && slickCurrent.previousElementSibling.classList.contains('slick-active')) {
      slickCurrent.classList.remove('tab-active')
      slickCurrent.previousElementSibling.classList.add('tab-active')
      slickPrev.classList.remove('slick-disabled')
    }
  }
  
  function switchToNext() {
    var slickCurrent = document.querySelector('.stepper-tabs-wrap > .stepper-tab-list .tab-active')
  
    if (slickCurrent.nextElementSibling && slickCurrent.nextElementSibling.classList.contains('slick-active')) {
      slickCurrent.classList.remove('tab-active')
      slickCurrent.nextElementSibling.classList.add('tab-active')
      slickNext.classList.remove('slick-disabled')
    }
  }
  
  $('.stepper-tabs-wrap .slick-prev').bind('click', function (event) {
    if (!slickPrev.classList.contains('slick-disabled')) {
      $('.stepper-tabs-wrap > .stepper-tab-list').slick('slickPrev')
    }
    switchToPrevious()
  })
  
  $('.stepper-tabs-wrap .slick-next').bind('click', function (event) {
    if (!slickNext.classList.contains('slick-disabled')) {
      $('.stepper-tabs-wrap > .stepper-tab-list').slick('slickNext')
    }
    switchToNext()
  })
  
  var stepperTabs = document.querySelectorAll('.stepper-slider .stepper-tab')
  var stepperList = document.querySelector(".stepper-tabs-wrap > .stepper-tab-list");
  var stepperPanels = document.querySelectorAll('.stepper-tab-panels .cmp-tab__panel')
  var slickNext = document.querySelector('.stepper-tabs-wrap .slick-next')
  var slickPrev = document.querySelector('.stepper-tabs-wrap .slick-prev')
  
  if (stepperTabs.length > 0) {
  
    stepperTabs.forEach(function(tab) {
  
      tab.addEventListener('click', function(e) {
        e.preventDefault()
  
        stepperTabs.forEach(function(item) {
          item.classList.remove('tab-active')
        })
        stepperPanels.forEach(function(panel) {
          panel.classList.remove('panel-active')
        })
  
        tab.classList.add('tab-active')
  
        if (tab.classList.contains('tab-active')) {
          var targetPanel = document.getElementById(tab.dataset.target)
          targetPanel.classList.add('panel-active')
        }

        if (tab && !e.target.closest('.tab-active').previousElementSibling) {
          slickPrev.classList.add('slick-disabled')
        } else {
          slickPrev.classList.remove('slick-disabled')
        }
        if (tab && !e.target.closest('.tab-active').nextElementSibling) {
          slickNext.classList.add('slick-disabled')
        } else {
          slickNext.classList.remove('slick-disabled')
        }
      })
    })
  }
  
  if (slickNext) {
    slickNext.addEventListener('click', function (event) {
      var activeTab = stepperList.querySelector('.stepper-tab.tab-active')
      stepperPanels.forEach(function(panel) {
        panel.classList.remove('panel-active')
      })
  
      if (activeTab) {
        var targetPanel = document.getElementById(activeTab.dataset.target)
        targetPanel.classList.add('panel-active')
      }

      if (activeTab && !activeTab.previousElementSibling) {
        slickPrev.classList.add('slick-disabled')
      } else {
        slickPrev.classList.remove('slick-disabled')
      }
      if (activeTab && !activeTab.nextElementSibling) {
        slickNext.classList.add('slick-disabled')
      } else {
        slickNext.classList.remove('slick-disabled')
      }
    })
  }
  
  if (slickPrev) {
    slickPrev.addEventListener('click', function (event) {
      var activeTab = stepperList.querySelector('.stepper-tab.tab-active')
      stepperPanels.forEach(function(panel) {
        panel.classList.remove('panel-active')
      })
  
      if (activeTab) {
        var targetPanel = document.getElementById(activeTab.dataset.target)
        targetPanel.classList.add('panel-active')
      }

      if (activeTab && !activeTab.previousElementSibling) {
        slickPrev.classList.add('slick-disabled')
      } else {
        slickPrev.classList.remove('slick-disabled')
      }
      if (activeTab && !activeTab.nextElementSibling) {
        slickNext.classList.add('slick-disabled')
      } else {
        slickNext.classList.remove('slick-disabled')
      }
    })
  }
})