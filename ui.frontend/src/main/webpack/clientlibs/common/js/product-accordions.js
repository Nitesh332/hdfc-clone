import { accordionDataLayer } from '../../products/js/accordion-datalayer';

var accordBtns = document.querySelectorAll('.product-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__header > .cmp-accordion__button')
var accordPanels = document.querySelectorAll('.product-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__panel')
var accordionChilds = document.querySelectorAll(".open-accordion > .cmp-accordion > .cmp-accordion__item");
var openAccordionPanel=document.querySelectorAll(".open-accordion-batch > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__panel");

var accordionAllChilds = document.querySelectorAll(".open-accordion-all > .cmp-accordion > .cmp-accordion__item");
accordPanels.forEach(function (panel) {
  panel.style.display = 'none'
})
if(accordionChilds && accordionChilds.length>0)
{
  var firstChild = accordionChilds[0];
  firstChild.querySelector(".cmp-accordion__panel").style.display='block';
  firstChild.querySelector(".cmp-accordion__header > .cmp-accordion__button").classList.add('cmp-accordion__active')

}
if(openAccordionPanel.length>0)
{
    openAccordionPanel.forEach(function(e){
      var text=e.previousElementSibling.querySelector(".cmp-accordion__title").innerText;
      var btn=e.previousElementSibling.querySelector(".cmp-accordion__button");
      if(text=="What are the current home loan interest rates?" || text=="What are the different types of interest rates in a home loan?" || text=="What are the factors that affect home loan interest rate?" || text=="How do you reduce the Home Loan interest rate?" || text=="How is the Home Loan EMI calculated?")
      {
          e.style.display="block";
          btn.classList.add('cmp-accordion__active');
          
      }
    })
} 
if(accordionChilds && accordionChilds.length>0)
{
  var firstChild = accordionChilds[0];
  firstChild.querySelector(".cmp-accordion__panel").style.display='block';
  firstChild.querySelector(".cmp-accordion__header > .cmp-accordion__button").classList.add('cmp-accordion__active')

}
if (accordionAllChilds && accordionAllChilds.length > 0) {
  accordionAllChilds.forEach(function (child) {
    child.querySelector(".cmp-accordion__panel").style.display = 'block';
    child.querySelector(".cmp-accordion__header > .cmp-accordion__button").classList.add('cmp-accordion__active');
  })

}
accordBtns.forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    var panelId = btn.getAttribute('aria-controls');
    let sectionName = ""
    let linkName = $(this).find(".cmp-accordion__title").text().trim().replace(/ /g, "_").toLowerCase();
    var isNestedAccordion = $(this).parents('.nested-accordion')
    var isGrayAccordion = $(this).parents('.whole-gray-accordion')
    var isNestedWhite = $(this).parents('.product-accordion').parents('.gray-accordion')
    var nestedProductAccord = $(this).parents('.nested-accordion-collapsed-panel')
  
    if (isNestedAccordion.length > 0) {
      if (nestedProductAccord){
        sectionName = nestedProductAccord.siblings().find('h3').text().replace(/ /g, "_").toLowerCase();
      }else{
        sectionName = $(this).parents('.nested-accordion').siblings('.products-title').find('.cmp-title__text').text()
        if (sectionName) {
          sectionName = sectionName.replace(/ /g, "_").toLowerCase();
          sectionName = sectionName.replace(/\?/g, '')
        }
      }
    } else if (isGrayAccordion.length > 0) {
      sectionName = $(this).parents('.product-accordion').siblings('.products-title').find('.cmp-title__text').text()
      if (sectionName) {
        sectionName = sectionName.replace(/ /g, "_").toLowerCase();
        sectionName = sectionName.replace(/\?/g, '')
      }
    } else if (isNestedWhite.length > 0) {
      sectionName = $(this).closest('.cmp-accordion__panel').siblings('.cmp-accordion__header').find('.cmp-accordion__title').text()
      if (sectionName) {
        sectionName = sectionName.replace(/ /g, "_").toLowerCase();
        sectionName = sectionName.replace(/\?/g, '')
      }
    }
    else {
      sectionName = $(this).parents('.product-accordion').siblings('.products-title').find('.cmp-title__text').text()
      if (sectionName) {
        if (sectionName.toLowerCase().includes('faq') || sectionName.toLowerCase().includes('frequently')) {
          sectionName = 'faqs'
        } else if (sectionName.toLowerCase().includes('terms')) {
          sectionName = 'terms_&_conditions'
        }
        else {
          sectionName = sectionName.replace(/\?/g, '')
          sectionName = sectionName.replace(/ /g, "_").toLowerCase()
        }
      } else {
        sectionName = $(this).parents('.product-accordion').closest('.container.responsivegrid.boxContainer').find('.cmp-title__text').text().trim()
        if (sectionName) {
          sectionName = sectionName.replaceAll(' - ','_')
          sectionName = sectionName.replace(/ /g, "_").toLowerCase();
        } else {
          sectionName = $(this).parents('.product-accordion').closest('.container.responsivegrid.boxContainer').siblings('.datalayer-container').find('.investors-title').find('.cmp-title__text').text();
          if (sectionName) {
            sectionName = sectionName.replace(/ /g, "_").toLowerCase();
          }
        }
      }
    }
    accordionDataLayer(linkName, sectionName);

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