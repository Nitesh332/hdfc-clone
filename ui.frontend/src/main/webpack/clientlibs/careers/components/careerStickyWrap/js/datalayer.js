
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    
    try {
        var stickyWrappButton = document.querySelectorAll(".careers-stickywrapper .csrStickyWrapper .cmp-tabs__tablist .careersNav .careers-navAnchor");
        stickyWrappButton.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.careers-stickywrapper').querySelector('.cmp-tabs').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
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
})


document.addEventListener('DOMContentLoaded', function () {
    try {
        var seniorCitizenButton = document.querySelectorAll(".il-senior-citizens .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link");
        seniorCitizenButton.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.il-senior-citizens').querySelector('.cmp-teaser__content .teaser-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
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
})