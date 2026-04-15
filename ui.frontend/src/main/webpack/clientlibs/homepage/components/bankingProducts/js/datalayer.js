import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

// Banking Products Start

try {
    var bankingProductsCta = document.querySelectorAll(".product-tab-item .cmp-teaser__action-link");
    bankingProductsCta.forEach(function (link) {
        link.addEventListener('click', function () {
            try {
                var linkTitle = link.closest('.banking-product').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                var linkPosition = link.closest('.cmp-teaser__content').querySelector('.cmp-teaser__title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkTabName = link.closest('.product-tab-item').querySelector('.cmp-tabs__tab--active').querySelector(".cmp-tabs__tab-tile").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let carousalPosition;
                let carousalPositionList = link.closest('.product-tab-item').querySelectorAll('.cmp-tabs__tab');
                carousalPositionList && Array.from(carousalPositionList).forEach(function (li, index) {
                    if (li.classList.contains('cmp-tabs__tab--active')) {
                        carousalPosition = index + 1;
                    }
                })
                let linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkSubPosition = carousalPosition ? "tab-" + carousalPosition : "banner";
                var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let newLinkPosition = "website_organic_swiper_" + linkTitle + "_" +  linkTabName + "_" + linkPosition;
                let icidValue = newLinkPosition +  ":" + linkSubPosition + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": newLinkPosition ? newLinkPosition : '',
                    "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : '',
                    
                };
                passDatalayerValue(datalayerParams, icidValue);
            } catch (error) {
                
            }
        });
    
    });
    //for inside cta
    
} catch (error) {
    
}

try {
    var bankingCta = document.querySelectorAll(".banking-product .product-tab-item .button .cmp-button-cta");
    bankingCta.forEach(function (link) {
        link.addEventListener('click', function () {
           try {
            var linkPosition = link.closest('.banking-product').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkTabName = link.closest('.product-tab-item').querySelector('.cmp-tabs__tab--active').querySelector(".cmp-tabs__tab-tile").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            var linkName = link.querySelector(".cmp-button__text").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_swiper_" + linkPosition + "_" + linkTabName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_swiper_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
            
           } catch (error) {
            
           }
        });
    
    })
    
} catch (error) {
    
}

try {
    // for outside cta
    var bankingCtaoutSide = document.querySelectorAll(".banking-product .product-btn-wrapper .cmp-button-cta");
    bankingCtaoutSide.forEach(function (link) {
        link.addEventListener('click', function () {
           try {
            var linkPosition = link.closest('.banking-product').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkTabName = link.closest('.banking-product').querySelector('.cmp-tabs__tab--active').querySelector(".cmp-tabs__tab-tile").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_swiper_" + linkPosition + "_" + linkTabName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_swiper_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
           } catch (error) {
            
           }
        });
    
    })
    
} catch (error) {
    
}
// Banking Products End
