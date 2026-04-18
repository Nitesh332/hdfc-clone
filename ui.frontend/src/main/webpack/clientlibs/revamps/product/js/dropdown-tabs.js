document.addEventListener('DOMContentLoaded', function (e) {
  var multipleTabs = document.querySelectorAll('.dropdown-tabs')
  var scrollFlag = false

  // var eligibilityBtn = document.getElementById('check-eligibility')
  // var eligiCalTab = document.querySelector('[data-target=eligibility-calculator]')
  // var eligiCal = document.getElementById('eligibility-calculator')
  // var elTabs, elPanels;

  // if (eligiCalTab) {
  //   elTabs = eligiCalTab.closest('.dropdown-tabs').querySelectorAll('.cmp-tabs__tab')
  //   elPanels = eligiCalTab.closest('.dropdown-tabs').querySelectorAll('.cmp-tab__panel')
  // }

  // if (eligibilityBtn) {

  //   eligibilityBtn.addEventListener('click', function (e) {
  //     e.preventDefault()
  //     eligibilityButtonBanner(eligibilityBtn)

  //     elTabs.forEach(function (tab) {
  //       tab.classList.remove('tab-active')
  //     })
  //     elPanels.forEach(function (panel) {
  //       panel.classList.remove('panel-active')
  //       panel.style.display = 'none'
  //     })
  //     eligiCalTab.classList.add('tab-active')

  //     if (window.innerWidth > 768) {

  //       eligiCal.classList.add('panel-active')
  //       eligiCal.style.display = 'block'
  //     } else {
  //       elTabs.forEach(function (tab) {
  //         if (!tab.classList.contains('tab-active')) {
  //           tab.style.order = 2
  //           tab.style.display = 'none'
  //         } else {
  //           tab.style.order = 1
  //           tab.style.display = 'block'
  //         }
  //       })
  //       eligiCal.classList.add('panel-active')
  //       eligiCal.style.display = 'block'
  //     }

  //     $('html, body').animate({
  //       scrollTop: $(eligiCalTab).offset().top - 200
  //     }, 200);
  //   })
  // }

  function initDropdown() {
    if (!scrollFlag) {

      multipleTabs.forEach(function (tabComp) {
        var tabs = tabComp.querySelectorAll('.dropdown-tabs-wrap .cmp-tabs__tablist .cmp-tabs__tab')
        var panels = tabComp.querySelectorAll('.dropdown-tab-panels .cmp-tab__panel')
        var tabList = tabComp.querySelector('.dropdown-tabs-wrap .cmp-tabs__tablist');
        var tabParent;
        tabParent = document.querySelector(".dropdown-tabs-wrap").closest(".developer-tabs") ? document.querySelector(".dropdown-tabs-wrap").closest(".developer-tabs") :"" ;
  
        panels.forEach(function (panel) {
          if (!panel.classList.contains('panel-active'))
            panel.style.display = 'none'
        })

        if (window.innerWidth > 768 && tabList && !tabParent) {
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
              var targetPanel = document.getElementById(tab.dataset.target)
              targetPanel.classList.add('panel-active')
              targetPanel.style.display = 'block'
            }

            tab.addEventListener('click', function (e) {
              var calTab = e.target.closest('.cmp-tabs__tab')

              tabs.forEach(function (tab) {
                tab.classList.remove('tab-active')
              })
              panels.forEach(function (panel) {
                panel.classList.remove('panel-active')
                panel.style.display = 'none'
              })

              calTab.classList.add('tab-active')

              if (calTab.classList.contains('tab-active')) {
                var targetPanel = document.getElementById(calTab.dataset.target)
                targetPanel.classList.add('panel-active')
                targetPanel.style.display = 'block'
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

  document.addEventListener('mousemove', function () {
    initDropdown()
  })

  document.addEventListener('touchstart', function () {
    initDropdown()
  })

  document.addEventListener('scroll', function () {
    initDropdown()
  })
})