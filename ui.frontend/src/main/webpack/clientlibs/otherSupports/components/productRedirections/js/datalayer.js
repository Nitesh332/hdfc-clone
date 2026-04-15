
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    var lookingForWrap = document.querySelectorAll(".looking-forWrap .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link");
    lookingForWrap.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.looking-forWrap').querySelector('.text .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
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