import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener("DOMContentLoaded",function()
{
    let msmeXpresswayBtn = document.querySelectorAll(".msme-globaltrade .teaser .cmp-teaser__action-container .cmp-teaser__action-link");
    msmeXpresswayBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.teaser').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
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
})


    try {
        let msmeGlobalCards = document.querySelectorAll(".msme-global-tradeService .beneFeat-cards .cmp-teaser__action-container .cmp-teaser__action-link");
        msmeGlobalCards.forEach(function (link) {
            link.addEventListener('click', function () {
                try {
                    let linkPosition = link.closest('.msme-global-trade-service').querySelector('.msme-gloablservice-head .section-title').getAttribute('data-labeltext').trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
                    let cardLinkPosition = link.closest('.beneFeat-cards').querySelector('.cmp-teaser__description .section-title').getAttribute('data-labeltext').trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
                    let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                    let linkType = link.getAttribute('href') ? 'link' : 'button';
                    let icidValue = "website_organic_listcarousel_" + linkPosition + "_" + cardLinkPosition + ":" + linkType + ":" + linkName;
                    let datalayerParams = {
                        "link": link ? link : '',
                        "linkPosition": linkPosition ? ("website_organic_listcarousel_" + linkPosition + "_" + cardLinkPosition) : '',
                        "linkName": linkName ? linkName : '',
                        "linkType": linkType ? linkType : '',
                    };
                    passDatalayerValue(datalayerParams, icidValue);
                } catch (error) {

                }
            });

        })
    } catch (error) {

    }

