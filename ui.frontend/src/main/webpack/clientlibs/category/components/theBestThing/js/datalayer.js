import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    let bestThingCard = document.querySelectorAll(".teaser-sec .teaser  .cmp-teaser__action-container .cmp-teaser__action-link");
    bestThingCard.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.teaser').querySelector('.teaser-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            if (link.closest('.swiper-slide')) {
                let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
                let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "card";
                let icidValue = "website_organic_nudgebanner_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_nudgebanner_" + linkPosition) : '',
                    "linkName": linkName ? linkName : '',
                    "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                };
                passDatalayerValue(datalayerParams, icidValue);

            }
            else {
                let icidValue = "website_organic_nudgebanner_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_nudgebanner_" + linkPosition) : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            }
        });


    })
    
} catch (error) {
    
}

try {
    let preApprovedBtn = document.querySelectorAll(".preApproved .cmp-teaser .cmp-teaser__action-link");
    preApprovedBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.preApproved').querySelector('.cmp-teaser__title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_nudgebanner_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_nudgebanner_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
    
} catch (error) {
    
}
