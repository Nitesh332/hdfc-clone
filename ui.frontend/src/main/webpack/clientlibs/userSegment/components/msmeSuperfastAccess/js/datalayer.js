import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    let msmeXpresswayBtn = document.querySelectorAll(".xpressway-panel-type2 .teaser .cmp-teaser__action-container .cmp-teaser__action-link");
    msmeXpresswayBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.teaser').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_libanner_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_libanner_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    });
    
} catch (error) {
    
}

try {
    let agriXpresswayBtn = document.querySelectorAll(".agri .cmp-container .xpressway-wrap .cmp-container .leftcont .cmp-teaser .cmp-teaser__action-container .cmp-teaser__action-link");
    agriXpresswayBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.leftcont').querySelector('.cmp-teaser .cmp-teaser__content .cmp-teaser__title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_libanner_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_libanner_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    });
    
} catch (error) {
    
}

try {
    let agriXpresswayBtn = document.querySelectorAll(".agri .cmp-container .xpressway-wrap .cmp-container .leftcont .cmp-teaser__content ul a");
    agriXpresswayBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.leftcont').querySelector('.cmp-teaser .cmp-teaser__content .cmp-teaser__title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let subPosition = link.closest(".card-subtitle").querySelector(".msme-li-title").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_libanner_"  + subPosition + ":" + linkType + ":" + linkName;
            // let icidValue = "website_organic_" + linkPosition + "_" + subPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_libanner_" + subPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    });
    
} catch (error) {
    
}
