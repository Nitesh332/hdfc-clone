import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


document.addEventListener('DOMContentLoaded', function () {

    // Banking Products Start

    var bankingProductsCta = document.querySelectorAll(".product-tab-item .cmp-teaser__action-link");
    bankingProductsCta.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.cmp-teaser__content').querySelector('.cmp-teaser__title').innerText.trim().replace(regex, '').toLowerCase();
            let linkTabName = link.closest('.product-tab-item').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(regex, '').toLowerCase();
            let carousalPosition;
            let carousalPositionList = link.closest('.product-tab-item').querySelectorAll('.cmp-tabs__tab');
            carousalPositionList && Array.from(carousalPositionList).forEach(function (li, index) {
                if (li.classList.contains('cmp-tabs__tab--active')) {
                    carousalPosition = index + 1;
                }
            })
            let linkSubPosition = carousalPosition ? "tab-" + carousalPosition : "banner";
            var linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + "-" + linkTabName + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });
    //for inside cta
    var bankingCta = document.querySelectorAll(".banking-product .button .cmp-button-cta");
    bankingCta.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.banking-product').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkTabName = link.closest('.product-tab-item').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(regex, '').toLowerCase();
            var linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = linkPosition + "-" + linkTabName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
    

    // for outside cta
    var bankingCtaoutSide = document.querySelectorAll(".banking-product .button .cmp-button-cta");
    bankingCtaoutSide.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.banking-product').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkTabName = link.closest('.banking-product').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(regex, '').toLowerCase();
            var linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = linkPosition + "-" + linkTabName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
    // Banking Products End
});