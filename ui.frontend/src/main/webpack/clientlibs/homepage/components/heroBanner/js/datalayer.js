import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {
    // Banner

    let bannerClicks = document.querySelectorAll(".home-banner .cmp-teaser__action-link");
    bannerClicks?.forEach(function (link) {
        link.addEventListener("click", function () {
            try {
                let title = link.closest('.cmp-teaser__content').querySelector('.banner-title').getAttribute("data-labeltext");
                let linkPosition = title.trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
                let carousalPosition = link.closest('.swiper-slide');
                carousalPosition = carousalPosition?.getAttribute('aria-label').split(' / ')[0];
                let linkSubPosition = carousalPosition ? "banner-" + carousalPosition : "banner";
                let linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let icidValue = "website_organic_" + "herobanner_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + "herobanner_" + linkPosition) : '',
                    "linkName": linkName ? linkName : '',
                    "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                    "linkType": linkType ? linkType : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            } catch (error) {

            }
        })
    });

    // Banner Ends

    // Banner Widget (ROI) - to be moved to mobileWidget folder after optimization is merged to DEV - 

    let widgetRoiCtas = document.querySelectorAll(".bannerbox-innerbox_interest .know-more-parent a");
    widgetRoiCtas?.forEach(function (link) {
        link.addEventListener("click", function () {
            try {
                let linkPosition = link.closest('.bannerbox-innerbox-inner').querySelector('.rateinterest').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let title = link.closest('.cmp-container').querySelector('.banner_wrapper .banner-title').getAttribute("data-labeltext");
                let bannerTitle = title.trim().replace(regex, '').toLowerCase();
                let linkSubPosition = "banner";
                let linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let icidValue = "website_organic_" + "herobanner_" + bannerTitle + "-" + linkPosition + ":" + linkSubPosition + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + "herobanner_" + linkPosition) : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue)
            } catch (error) {

            }
        })
    });

    // Banner Widget (Products/Services) - to be moved to mobileWidget folder after optimization is merged to DEV - 

    let widgetProductServicesCtas = document.querySelectorAll(".bannerbox-innerbox .cmp-teaser__action-link");
    widgetProductServicesCtas?.forEach(function (link) {
        link.addEventListener("click", function (e) {
           try {
            e.stopImmediatePropagation();
            let linkPosition = link.closest('.bannerbox-innerbox').querySelector('.bannerbox-radiogroup input[type="radio"]:checked').nextElementSibling.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            // let title = link.closest('.cmp-container').querySelector('.banner_wrapper .banner-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let optionOne = link.closest(".bannerbox-contentwrap-inner").querySelector(".productType").querySelector(".sBtn-text").innerHTML.trim().replace(regex, '').toLowerCase();
            let optionTwo = link.closest(".bannerbox-contentwrap-inner").querySelector(".products").querySelector(".sBtn-text").innerHTML.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            // let linkSubPosition = "banner"
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let icidValue = "website_organic_" + "waylf_" + linkPosition + "_" + optionOne + "_" + optionTwo + ":" + linkType + ":" + linkName;
            let newLinkPosition =  "website_organic_" + "waylf_" + linkPosition + "_" + optionOne + "_" + optionTwo;
            // let icidValue = "website_organic_" + "waylf_" + bannerTitle + "-" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": newLinkPosition ? newLinkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue)
           } catch (error) {
            
           }
        })
    });


    var csrBannerBtn = document.querySelectorAll(".csr-inner-banner  .cmp-container .banner-btn-wrapper .cmp-button-cta");
    csrBannerBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.csr-inner-banner').querySelector('.cmp-teaser__content .banner-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            var linkName = "";
            var checkBtn = link.querySelector(".cmp-button__icon");
            if (checkBtn.classList.contains("icon-download2")) {
                linkName = "download"
            }
            else if (checkBtn.classList.contains("icon-share")) {
                linkName = "share"
            }
            else if (checkBtn.classList.contains("icon-share-external")) {
                linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase()
            }
            let icidValue = "website_organic_" + "herobanner_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + "herobanner_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });

})


