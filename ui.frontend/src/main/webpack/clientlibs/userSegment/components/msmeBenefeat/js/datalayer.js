import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {

    let msmeBenfitbtn = document.querySelectorAll(".msme-global-tradeService .msme-global-trade-service .beneFeat-cards .cmp-teaser__action-link");
    msmeBenfitbtn?.forEach(function (link) {
        link.addEventListener("click", function () {
            let linkPosition = link.closest('.msme-global-tradeService').querySelector('.section-title').innerText.trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide');
            carousalPosition = carousalPosition?.getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

    let msmeBenfitviewbtn = document.querySelectorAll(".msme-global-tradeService .msme-global-trade-service .cmp-button-cta");
    msmeBenfitviewbtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.msme-global-trade-service').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    // Nri Loans And Nri Investment Start 
    let nriLoanBtn = document.querySelectorAll(".nri-deposit .cmp-container .box-container .cmp-container .msme-gloabltrade-slider .cmp-carousel .swiper-wrapper .swiper-slide  .beneFeat-cards .cmp-teaser__action-link");
    nriLoanBtn?.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log(link, "Link");
            let linkPosition = link.closest('.nri-deposit').querySelector('.msme-global-trade-service .msme-gloablservice-head .cmp-extended-text .section-title').innerText.trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
            let linkType = "link";
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    });
    // Nri Loans And Nri Investment End
})

