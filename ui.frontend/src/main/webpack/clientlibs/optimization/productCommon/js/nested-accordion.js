import { accordionDataLayer } from '../../../products/js/accordion-datalayer';

$('.accordion-panel-heading').on('click', function () {
  
  let linkName = $(this).find(".accordion-panel-title").text().trim().replace(/ /g,"_").toLowerCase(); 
  if($(this).parents('.interest-tabs').length > 0){
    var sectionName = $(this).closest('.cmp-tabs__tabpanel').find('.homepage-block-title .cmp-title__text').text().trim().replace(/ /g,"_").toLowerCase();
    accordionDataLayer(linkName, sectionName);
  }else{
    accordionDataLayer(linkName, "documents_&_charges");
  }

  $(this).parent('.accordion-panel-heading-box').toggleClass('accordion-active');
  $(this).parent('.accordion-panel-heading-box').siblings().removeClass('accordion-active');
  $(this).parent('.accordion-panel-heading-box').siblings().children('.nested-accordion-collapsed-panel').children('.accordion-panel-collapsed').slideUp();
  if ($(this).parent('.accordion-panel-heading-box').hasClass('accordion-active')) {
    $('#' + $(this).parent('.accordion-panel-heading-box').data('target')).slideDown();
    var currentAccord = $(this)
  } else {
    $('#' + $(this).parent('.accordion-panel-heading-box').data('target')).slideUp();
  }
})