import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


try {
    // Banking fast & easy Start
    
    let agriFastEasyCta = document.querySelectorAll(".banking-fast-easy .badge-wrap .badgeBtn");
    agriFastEasyCta?.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.right-block').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    })
    
    // Banking fast & easy End
    
} catch (error) {
    
}
