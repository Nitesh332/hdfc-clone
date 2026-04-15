import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    // Parivartan Start
    
    let parivartanCta = document.querySelectorAll(".hdfc-parivahan-wrap .cmp-teaser__action-link");
    parivartanCta.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cmp-teaser').querySelector('img').getAttribute('alt').trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkPositionName = "website_organic_fubanner_" + linkPosition;
            let icidValue =  linkPositionName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    })
    
    // Parivartan End
    
} catch (error) {
    
}