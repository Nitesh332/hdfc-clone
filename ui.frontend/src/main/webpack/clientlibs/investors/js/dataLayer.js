
import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect, pgloadtime } from "../../adobeDatalayer/js/pageParams";

// View history button
$("#view-history").on("click", function () {

    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "listing";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// common anchor button 
$(".check-dividend").on("click", function () {

    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "dividend";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

$('.white-border-arrow-btn').on('click', function(){
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "letter_to_shareholder";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})