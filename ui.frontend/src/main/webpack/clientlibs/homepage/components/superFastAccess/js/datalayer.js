import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    // Expressway Start
    
    let superfastCtaLink = document.querySelectorAll(".xpressway-panel .teaser .cmp-teaser__description a");
    superfastCtaLink?.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cmp-teaser__content').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            if (link.closest(".xpressway_listitem")) {
                let linkName = link.closest(".xpressway_listitem").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let linkType = link.getAttribute('href') ? 'link' : 'button'
                let icidValue = "website_organic_libanner_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_libanner_" + linkPosition) : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            }
            else if(link.closest(".card-subtitle")) {
                let subPosition = link.closest(".card-subtitle").querySelector(".msme-li-title").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                // let subPosition = link.closest(".card-subtitle").querySelector(".msme-li-title").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let linkType = link.getAttribute('href') ? 'link' : 'button'
                let icidValue = "website_organic_libanner_" + subPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_libanner_" + subPosition) : '',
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
    // Expressway End
    let superFastCTA = document.querySelectorAll(".xpressway-panel .cmp-teaser__action-link");
    superFastCTA?.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cmp-teaser__content').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_libanner_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_libanner_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    })
    
} catch (error) {
    
}
