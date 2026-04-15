import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

    try {
        let kamyabiBtn = document.querySelectorAll(".grid-left-kamiyabi .grid-wrap .cmp-button-cta, .grid-right .show-mobile .cmp-button-cta");
        kamyabiBtn.forEach(function (link) {
            link.addEventListener('click', function () {
                let linkPosition = link.closest('.grid-left-kamiyabi').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkType = link.getAttribute('href') ? 'link' : 'button'
                let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            });
    
        })
        
    } catch (error) {
        
    }
