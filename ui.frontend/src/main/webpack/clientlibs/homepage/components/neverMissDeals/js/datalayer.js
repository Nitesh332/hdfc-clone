import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

// Never Miss Deals - Offers component

try {
    let neverMissTabCtas = document.querySelectorAll(".never-miss-container .cardSwiper .deals-card .cmp-button-cta");
    neverMissTabCtas?.forEach(function (link) {
        link?.addEventListener("click", function () {
            let linkPosition = link.closest('.never-miss-container').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkImage = link.closest('.deals-card-content').querySelector('.branch-logo_imgwrap').querySelector("img").getAttribute("alt").trim().replace(regex, '').toLowerCase();
            let linkSubPosition = link.closest('.neverMiss-tab').querySelector('.cmp-tabs__tab--active').getAttribute('data-tabs').split('.')[1].replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let newLinkPosition = "website_organic_tabbedcarousel_" + linkPosition + "_" + linkSubPosition + "_" + linkImage;
            let icidValue = newLinkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": newLinkPosition ? newLinkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });
    
} catch (error) {
    
}


try {
    let neverMissViewMore = document.querySelectorAll(".never-miss-container .cardSwiper .neverMiss-panel .cta-button a");    
    neverMissViewMore?.forEach(function (link) {
        link?.addEventListener("click", function () {
            let linkPosition = link.closest('.never-miss-container').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let icidValue = "website_organic_" + linkPosition  + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });
    
} catch (error) {
    
}

// Never Miss Deals - Offers component

