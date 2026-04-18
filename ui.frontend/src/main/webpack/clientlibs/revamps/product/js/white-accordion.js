import { accordionNewDataLayer } from "./datalayer"

var accordBtns = document.querySelectorAll('.white-box-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__header > .cmp-accordion__button, .simple-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__header > .cmp-accordion__button')
var accordPanels = document.querySelectorAll('.white-box-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__panel, .simple-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__panel')
var accordionChilds = document.querySelectorAll(".open-accordion > .cmp-accordion > .cmp-accordion__item");
accordPanels.forEach(function (panel) {
  panel.style.display = 'none'
})
if(accordionChilds && accordionChilds.length>0)
{
  var firstChild = accordionChilds[0];
  firstChild.querySelector(".cmp-accordion__panel").style.display='block';
  firstChild.querySelector(".cmp-accordion__header > .cmp-accordion__button").classList.add('cmp-accordion__active')

}
accordBtns.forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    var panelId = btn.getAttribute('aria-controls');
    let sectionName = ""
    let linkName = $(this).find(".cmp-accordion__title").text().trim().replace(/ /g, "_").toLowerCase();
    sectionName = $(this).parents('.accordion').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();

    accordionNewDataLayer(linkName, sectionName);

    if (!btn.classList.contains('cmp-accordion__active')) {

      accordBtns.forEach(function (btn) {
        btn.classList.remove('cmp-accordion__active')
      })
      accordPanels.forEach(function (panel) {
        $(panel).slideUp()
      })

      $('#' + panelId).slideDown()
      btn.classList.add('cmp-accordion__active')

    } else {
      $('#' + panelId).slideUp()
      btn.classList.remove('cmp-accordion__active')
    }
  })
})