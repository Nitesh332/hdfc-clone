import { pushData } from "../../adobeDatalayer/js/pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";
import { calculatorDataLayer } from '../../calculators/js/data-layer';
import { initEmiCal, emiResultDataLayer, userObj } from "../../emiCalc/js/emi-calc";

var scrollFlag = false
var multipleTabs;
var chartScript;

document.addEventListener('DOMContentLoaded', function (e) {
  multipleTabs = document.querySelectorAll('.calculator-tabs')
  window.addEventListener('mousemove', function () {
    initDropdown()
  })
  
  window.addEventListener('touchstart', function () {
    initDropdown()
  })
  
  window.addEventListener('scroll', function () {
    initDropdown()
  })

  // setTimeout(function () {
  //   !scrollFlag && document.body.appendChild(scriptEle)
  //   initDropdown()
  // }, 1000);
})


function initDropdown() {
  if (!scrollFlag) {

    multipleTabs.forEach(function (tabComp) {
      var tabs = tabComp.querySelectorAll('.calculator-tabs-wrap .cmp-tabs__tablist .cmp-tabs__tab')
      var panels = tabComp.querySelectorAll('.calculator-tab-panels .cmp-tab__panel')
      var tabList = tabComp.querySelector('.calculator-tabs-wrap .cmp-tabs__tablist')

      if (window.innerWidth > 768 && tabList) {
        var childCount = tabList.children.length
        tabs.forEach(function (tab) {
          tab.style.width = 100 / childCount + '%'
        })
      }

      if (window.innerWidth < 768 && tabList) {
        tabs.forEach(function (tab) {
          if (!tab.classList.contains('tab-active')) {
            tab.style.display = 'none'
          }
        })
      }

      if (tabList) {
        tabs.forEach(function (tab) {
          if (tab.classList.contains('tab-active')) {
            if (window.innerWidth < 768) {
              var mobileTabIcon = tab.children[0].children[0].dataset.mobileImg;
              tab.children[0].children[0].setAttribute('src', mobileTabIcon);
            } else {
              var activeIcon = tab.children[0].children[0].dataset.activeImg;
              tab.children[0].children[0].setAttribute('src', activeIcon);
            }

            var targetPanel = document.getElementById(tab.dataset.target)
            targetPanel.classList.add('panel-active')
            targetPanel.style.display = 'block'

            if (targetPanel && targetPanel.querySelector('.emi-calculator')) {
              initEmiCal (pushData, pageName, pageCategory, pageSubCategory, languageSelect, calculatorDataLayer, emiResultDataLayer, userObj, false)
            }
          }
          if (!tab.classList.contains('tab-active')) {
            if (window.innerWidth < 768) {
              var mobileTabIcon = tab.children[0].children[0].dataset.inactiveImg;
              tab.children[0].children[0].setAttribute('src', mobileTabIcon);
            } else {
              var inctiveIcon = tab.children[0].children[0].dataset.inactiveImg;
              tab.children[0].children[0].setAttribute('src', inctiveIcon);
            }

            var targetPanel = document.getElementById(tab.dataset.target)
            targetPanel.classList.remove('panel-active')
            targetPanel.style.display = 'none'
          }

          tab.addEventListener('click', function (e) {
            var calTab = e.target.closest('.cmp-tabs__tab')

            tabs.forEach(function (tab) {
              tab.classList.remove('tab-active')
              if (window.innerWidth < 768) {
                var mobileTabIcon = tab.children[0].children[0].dataset.inactiveImg;
                tab.children[0].children[0].setAttribute('src', mobileTabIcon);
              } else {
                var calIcon = tab.children[0].children[0].dataset.inactiveImg;
                tab.children[0].children[0].setAttribute('src', calIcon);
              }
            })
            panels.forEach(function (panel) {
              panel.classList.remove('panel-active')
              panel.style.display = 'none'
            })

            calTab.classList.add('tab-active')

            if (calTab.classList.contains('tab-active')) {
              if (window.innerWidth < 768) {
                var mobileTabIcon = tab.children[0].children[0].dataset.mobileImg;
                tab.children[0].children[0].setAttribute('src', mobileTabIcon);
              } else {
                var activeIcon = calTab.children[0].children[0].dataset.activeImg;
                calTab.children[0].children[0].setAttribute('src', activeIcon);
              }

              var targetPanel = document.getElementById(calTab.dataset.target)
              targetPanel.classList.add('panel-active')
              targetPanel.style.display = 'block'

              if (targetPanel && targetPanel.querySelector('.emi-calculator')) {
                initEmiCal (pushData, pageName, pageCategory, pageSubCategory, languageSelect, calculatorDataLayer, emiResultDataLayer, userObj)
              }
            }

            if (window.innerWidth < 768) {
              tabList.classList.toggle('select-active')
              if (tabList.classList.contains('select-active')) {
                tabs.forEach(function (tab) {
                  tab.style.display = 'block'
                })
              } else {
                tabs.forEach(function (tab) {
                  if (!tab.classList.contains('tab-active')) {
                    tab.style.order = 2
                    tab.style.display = 'none'
                  } else {
                    tab.style.order = 1
                  }
                })
              }
            }
          })

        })
      }
    })
    scrollFlag = true
  }

}