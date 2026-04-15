
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    
    try {
        var panelWrapperButton = document.querySelectorAll(".panel-wrapper .loan-card-wrap .loan-card .lc-link");
        panelWrapperButton.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.panel-wrapper').querySelector('.cmp-title__text').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.querySelector(".lc-link .lc-title").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let icidValue = "website_organic_listcards_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_listcards_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });
    } catch (error) {
            console.log(error)
    }
})


document.addEventListener('DOMContentLoaded', function () {
    try {
        var panelWrapperActionButton = document.querySelectorAll(".panel-wrapper .loan-card-wrap .loan-card .lc-link .know-more-parent a");
        panelWrapperActionButton.forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.stopPropagation(); 
            var linkPosition = link.closest('.panel-wrapper').querySelector('.cmp-title__text').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let icidValue = "website_organic_listcards_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_listcards_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });
    } catch (error) {
            console.log(error)
    }
})