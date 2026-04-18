import { pushData } from "../../adobeDatalayer/js/pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

//Popular Search
$(".search-tabs ul li a, .search-flex .cmp-text a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkPosition = "popular_searches";
    let linkHref = $(this).attr("href");

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref
        }
    };

    if ($(this).parents('.popular-search').length > 0 || $('.search-flex').find('.search-wrap').children('.search-no-result').length > 0) {
        pushData("click", pageName + ":complete", pageCategory, pageSubCategory + ":complete", languageSelect, eventObjData);
    }
    else {
        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    }
});

//Search Auto Suggest
export function searchAutoResultDataLayer() {
    $(".cmp-search__item").on("click", function () {

        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();

        let eventObjData = {
            "searchInfo": {
                "searchTerm": linkName,
                "autoSuggest": "yes"
            }
        };

        pushData("search", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
}

//No Search Result
export function searchNoResultDataLayer(searchTerm) {

    let eventObjData = {
        "searchInfo": {
            "searchTerm": searchTerm,
            "searchResultCount": "no_result_found",
            "autoSuggest": "no"
        }
    };

    pushData("searchcomplete", pageName + ":complete", pageCategory, pageSubCategory + ":complete", languageSelect, eventObjData);
}

//Search Result Count
export function searchResultCountDataLayer(searchTerm, searchCount) {

    let eventObjData = {
        "searchInfo": {
            "searchTerm": searchTerm,
            "searchResultCount": searchCount,
            "autoSuggest": "no"
        }
    };

    pushData("searchcomplete", pageName + ":complete", pageCategory, pageSubCategory + ":complete", languageSelect, eventObjData);
}

//Search Result
export function searchResultDataLayer() {

    $(".searchPage-link a").on("click", function () {

        var linkPosition = $(this).attr("data-position").replaceAll('-', '_');

        let eventObjData = {
            "linkInfo": {
                "linkName": $(this).text().trim().replace(/ /g, "_").toLowerCase(),
                "linkType": "link",
                "linkPosition": linkPosition,
                "linkhref": $(this).attr("href")
            }
        };

        pushData("click", pageName + ":complete", pageCategory, pageSubCategory + ":complete", languageSelect, eventObjData);

    });

    $(".searchBtn a").on("click", function () {

        var linkPosition = $(this).attr("data-position");

        let eventObjData = {
            "linkInfo": {
                "linkName": $(this).parents('.searchBtn').siblings('.searchPage-link').find('a').text().trim().replace(/ /g, "_").toLowerCase() + ":read_more",
                "linkType": "link",
                "linkPosition": linkPosition,
                "linkhref": $(this).attr("href")
            }
        };

        pushData("click", pageName + ":complete", pageCategory, pageSubCategory + ":complete", languageSelect, eventObjData);
    });
}