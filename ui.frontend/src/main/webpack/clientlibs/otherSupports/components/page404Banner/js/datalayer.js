
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    var page404 = document.querySelectorAll(".page-404-sec .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link");
    page404.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.page-404-sec').querySelector('.teaser .cmp-teaser__content .cmp-teaser__description .teaser-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });

} catch (error) {
    console.log(error)
}