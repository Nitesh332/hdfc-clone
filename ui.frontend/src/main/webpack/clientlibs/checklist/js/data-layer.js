
import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

// Menu Links
$(".calc-page-tabs-list .calc-page-tab .calc-page-tab-link").on("click", function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  let eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": "menu_link",
      "linkhref": linkHref ? linkHref : ''
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Anchor Button in Slider Tabs
$(".tab-btn-flex .anchor-btn .anchor-btn-link").on("click", function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  let eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": "menu_link",
      "linkhref": linkHref ? linkHref : ''
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Filter Logic
$('.checklist-filter .filterButton .filter-btn-link').on('click', function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  var resident = $('.residentNriTab .filterTabs.active').text().trim().toLowerCase().includes('indian') ? 'indian' : 'nri'
  var country = resident === 'indian' ? 'india' : $('#country-dropdown-option select').val().trim().toLowerCase().replaceAll('-', '_')
  var employmentType = $('.salariedSelfEmployed .filterTabs.active').text().trim().toLowerCase().replaceAll('-', '_')
  var productName = resident === 'indian' ? $('#product-resident-dropdown-option select').val().trim().toLowerCase().replaceAll('-', '_') : $('#product-dropdown-option select').val().trim().toLowerCase().replaceAll('-', '_')

  let eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": "menu_link:filter",
      "linkhref": linkHref ? linkHref : ''
    },
    "userInfo": {
      "residentialStatus": resident,
      "location": country,
      "employmentType": employmentType,
      "productName": productName
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

// FAQs Filter
$('.faqs-filter .filterButton .filter-btn-link').on('click', function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  var resident = $('.residentNriTab .filterTabs.active').text().trim().toLowerCase().includes('indian') ? 'indian' : 'nri'

  let eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": "menu_link:filter",
      "linkhref": linkHref ? linkHref : ''
    },
    "userInfo": {
      "residentialStatus": resident,
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

// Need Loan Quote
$('.need-loan-quote-form #need-quote-btn').on('click', function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");
  var linkPosition = $('.faq-title').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();

  // var loanAmount = $(this).closest('.need-loan-inp-wrap').find('#loan-amt-quote').val()

  var eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": linkPosition,
      "linkhref": linkHref ? linkHref : ''
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

  var formName = $(this).parents('.need-loan-quote').siblings('.hidden').children().val();
  var formId = $(this).parents('.need-loan-quote').siblings('.hidden').children().attr('id');

  eventObjData = {
    "formInfo": {
      "formName": formName,
      "formId": formId
    }
  };

  localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
  setTimeout(() => {
    pushData("formload", pageName + ":" + formName, formName, pageSubCategory + ":" + formName, languageSelect, eventObjData);
  }, 1000)
})

// PDFs
$('.pdf-url-link .pdfs-list a').on('click', function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  let eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": $('.faq-title h1.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase(),
      "linkhref": linkHref ? linkHref : ''
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

// Guide Banner CTA
$('.buyers-guide-var .cmp-teaser__action-link:nth-child(1)').on('click', function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");
  let bannerName = $(this).parents('.cmp-teaser__content').find('.cmp-teaser__description h1').text().trim().replace(/ /g, "_").toLowerCase();

  var eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": 'top_banner:' + bannerName,
      "linkhref": linkHref ? linkHref : ''
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

  var formName = $(this).parents('.category-teaser').siblings().find('[name=for-datalayer-formname]').val().trim();
  var formId = $(this).parents('.category-teaser').siblings().find('[name=for-datalayer-formid]').val().trim();

  eventObjData = {
    "formInfo": {
      "formName": formName,
      "formId": formId
    }
  }

  localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
  setTimeout(() => {
    pushData("formload", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData);
  }, 1000)
})

$('.buyers-guide-var .cmp-teaser__action-link:nth-child(2)').on('click', function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");
  let bannerName = $(this).parents('.cmp-teaser__content').find('.cmp-teaser__description h1').text().trim().replace(/ /g, "_").toLowerCase();


  var eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": 'top_banner:' + bannerName,
      "linkhref": linkHref ? linkHref : ''
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

// Buyers Guide Tab
$('.buyers-guide-tab .cmp-tabs__tab').on('click', function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  let eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": 'menu_link',
      "linkhref": linkHref ? linkHref : ''
    },
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

// Missed Call
$('#buyersGuideFormSubmit .missedCallClass').on('click', function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  let eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": 'form:give_a_missed_call',
      "linkhref": linkHref ? linkHref : ''
    },
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

export function arrowAnchor(anc) {

  let linkName = anc.text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = anc.attr('href');
  var linkPosition = $('.faq-title').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();

  let eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": linkPosition,
      "linkhref": linkHref ? linkHref : ''
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
}