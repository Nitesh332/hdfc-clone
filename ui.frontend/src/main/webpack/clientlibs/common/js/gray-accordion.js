import { accordionDataLayer } from "../../products/js/accordion-datalayer"

document.addEventListener('DOMContentLoaded', function () {
  var accordBtns = document.querySelectorAll('.gray-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__header > .cmp-accordion__button')
  var accordPanels = document.querySelectorAll('.gray-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__panel')
  var accordionChilds = document.querySelectorAll(".open-accordion > .cmp-accordion > .cmp-accordion__item");
  var accordionAllChilds = document.querySelectorAll(".open-accordion-all > .cmp-accordion > .cmp-accordion__item");
  if (accordPanels.length > 0) {
    accordPanels.forEach(function (panel) {
      panel.style.display = 'none'
    })
  }

  if (accordionChilds && accordionChilds.length > 0) {
    var firstChild = accordionChilds[0];
    firstChild.querySelector(".cmp-accordion__panel").style.display = 'block';
    firstChild.querySelector(".cmp-accordion__header > .cmp-accordion__button").classList.add('cmp-accordion__active')

  }
  if (accordionAllChilds && accordionAllChilds.length > 0) {
    accordionAllChilds.forEach(function (child) {
      child.querySelector(".cmp-accordion__panel").style.display = 'block';
      child.querySelector(".cmp-accordion__header > .cmp-accordion__button").classList.add('cmp-accordion__active')
    })

  }
  if (accordBtns.length > 0) {
    accordBtns.forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault()

        var panelId = btn.getAttribute('aria-controls')
        let sectionName = ""
        let linkName = $(this).find(".cmp-accordion__title").text().trim().replace(/ /g, "_").toLowerCase();
        sectionName = $(this).parents('.gray-accordion').closest('.container.responsivegrid.boxContainer').siblings('.datalayer-container').find('.investors-title').find('.cmp-title__text').text();
        if (sectionName) {
          sectionName = sectionName.replace(/ /g, "_").toLowerCase();
        }

        accordionDataLayer(linkName, sectionName)

        if (!btn.classList.contains('cmp-accordion__active')) {

          accordBtns.forEach(function (btn) {
            btn.classList.remove('cmp-accordion__active')
          })
          accordPanels.forEach(function (panel) {
            $(panel).slideUp()
          })

          $('#' + panelId).slideDown()
          btn.classList.add('cmp-accordion__active')
        }
        else {
          $('#' + panelId).slideUp()
          btn.classList.remove('cmp-accordion__active')
        }
      })
    })
  }

  // for all the accordion visible
  var accordions = document.querySelectorAll(".all-visible-accordion");
  accordions.forEach(function(accordion)
  {
      var accordPanels = accordion.querySelectorAll('.cmp-accordion > .cmp-accordion__item > .cmp-accordion__panel')
      if(accordPanels.length > 0)
      {
        accordPanels.forEach(function (panel) {
          panel.style.display = 'block';
          panel.closest(".cmp-accordion__item").querySelector(".cmp-accordion__button").classList.add("cmp-accordion__active")
        })
      }
  })
})
