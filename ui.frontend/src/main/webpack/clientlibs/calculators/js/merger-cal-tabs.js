document.addEventListener('DOMContentLoaded', function (e) {
    var tabs = document.querySelectorAll('.calculator-tabs-wrap .cmp-tabs__tablist .cmp-tabs__tab')
    var panels = document.querySelectorAll('.calculator-tab-panels .cmp-tab__panel')
    var tabList = document.querySelector('.calculator-tabs-wrap .cmp-tabs__tablist')
  
    if (window.innerWidth > 768 && tabList) {
      var childCount = tabList.children.length
      tabs.forEach(function (tab) {
        tab.style.width = 100 / childCount + '%'
      })
    }
  
    if (tabList) {
      tabs.forEach(function (tab) {
        if (tab.classList.contains('tab-active')) {
          var targetPanel = document.getElementById(tab.dataset.target)
          targetPanel.classList.add('panel-active')
        }
  
        tab.addEventListener('click', function (e) {
          var calTab = e.target.closest('.cmp-tabs__tab')
  
          tabs.forEach(function (tab) {
            tab.classList.remove('tab-active')
          })
          panels.forEach(function (panel) {
            panel.classList.remove('panel-active')
          })
  
          calTab.classList.add('tab-active')
  
          if (calTab.classList.contains('tab-active')) {
            var targetPanel = document.getElementById(calTab.dataset.target)
            targetPanel.classList.add('panel-active')
          }
        })
  
      })
    }
  })