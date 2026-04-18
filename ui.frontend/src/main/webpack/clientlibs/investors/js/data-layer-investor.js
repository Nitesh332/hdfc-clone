import { pushData } from "../../adobeDatalayer/js/pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

//Investor Tab Scroller 
$(".slider-tabs-list .slider-tab-link").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "menu_link",
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// PDf list common
export function investorPdfCommon (renderId) {

  if (renderId) {
    $(renderId + " .files-list-ul li a").on("click", function () {

      var linkposition;

      if ($(this).closest('.cmp-accordion__item').length > 0) {
        var linkposition = $(this).closest('.cmp-accordion__item').children().find('.cmp-accordion__title').text().trim().replace(/ /g, "_").toLowerCase();
      } else if ($('.investor-slider').length > 0) {
        var linkposition = $('.investor-slider .slider-tab.tab-active .slider-tab-link').text().trim().replace(/ /g, "_").toLowerCase();
      }
      else {
        var linkposition = $(this).parents('.container.responsivegrid.boxContainer').siblings('.datalayer-container').children().find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
      }

      let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
      let linkType = "link";
      let linkHref = $(this).attr("href");

      let eventObjData = {
        "linkInfo": {
          "linkName": linkName,
          "linkType": linkType,
          "linkPosition": linkposition,
          "linkhref": linkHref
        }
      };

      pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
  } else {
    $(".files-list-ul li a").on("click", function () {

      var linkposition;

      if ($(this).closest('.cmp-accordion__item').length > 0) {
        var linkposition = $(this).closest('.cmp-accordion__item').children().find('.cmp-accordion__title').text().trim().replace(/ /g, "_").toLowerCase();
      } else if ($('.investor-slider').length > 0) {
        var linkposition = $('.investor-slider .slider-tab.tab-active .slider-tab-link').text().trim().replace(/ /g, "_").toLowerCase();
      }
      else {
        var linkposition = $(this).parents('.container.responsivegrid.boxContainer').siblings('.datalayer-container').children().find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
      }

      let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
      let linkType = "link";
      let linkHref = $(this).attr("href");

      let eventObjData = {
        "linkInfo": {
          "linkName": linkName,
          "linkType": linkType,
          "linkPosition": linkposition,
          "linkhref": linkHref
        }
      };

      pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
  }
}
investorPdfCommon(null)

// Investor relation year slider common
$(".investor-tab-list .slider-tab").on("click", function () {

    let linkName = $(this).children().text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = "#";
    let titleLink = $(this).parents('.container.responsivegrid.boxContainer').siblings('.datalayer-container').children().find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    let linkposition = "financial_year:" + titleLink;

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkposition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Finance investor relation Media interaction button
$(".investor-relation-finance-btn").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");
    let linkposition = $('.investor-slider .slider-tab.tab-active .slider-tab-link').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkposition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Environmental and social login button
$("#environment-social-governance-btn").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");
    let linkposition = "environmental_social_&_governance";

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkposition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// stock information page btn
$(".stock-information-btn").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");
    let linkposition = "stock_information";

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkposition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// contact us btn
$(".contact-us-btn-dl").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");
    let linkposition = "contact_us";

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkposition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});


// contact us btn
$("#contact-us-text-dl a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");
    let linkposition = "contact_us";

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkposition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// annual report pdf
export function annualReportPdf () {

    $('.pdf-list .pdf-file a').on("click", function () {
    
        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        let linkHref = $(this).attr("href");
        let financeYear = $('.investor-slider .slider-tab.tab-active .slider-tab-link').text().trim().replace(/ /g, "_").toLowerCase();
        let sectionName = $(this).parents('.container.responsivegrid.annual-report-slider').siblings('.annual-report-title').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
        let linkposition = financeYear +":"+ sectionName;
    
        let eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": linkposition,
                "linkhref": linkHref
            }
        };
    
        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
}

if($(".annual-report-slider").length > 0){
    annualReportPdf();
}

// annual report button
export function annualReportButton () {

    $('.annual-report-item a').on("click", function () {
    
        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        let linkHref = $(this).attr("href");
        let financeYear = $('.investor-slider .slider-tab.tab-active .slider-tab-link').text().trim().replace(/ /g, "_").toLowerCase();
        let sectionName = $(this).parents('.cmp-container').children('.title').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
        let linkposition = financeYear +":"+ sectionName;
    
        let eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": linkposition,
                "linkhref": linkHref
            }
        };
    
        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
}
annualReportButton();