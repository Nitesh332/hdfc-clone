import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

//Calculator Tab Scroller 
$(".calc-page-tabs-list .calc-page-tab .calc-page-tab-link").on("click", function (e) {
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

$(".tab-btn-flex .anchor-btn .red-arrow-btn").on("click", function (e) {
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