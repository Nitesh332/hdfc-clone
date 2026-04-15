import { passDatalayerValue, regex } from "../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {

    try {
        let productStickyBtn = document.querySelectorAll(".product-sticky .product-sticky-wrapper .cmp-teaser__action-link");
        productStickyBtn?.forEach(function (link) {
            link?.addEventListener("click", function () {
                let linkPosition = link.closest('.product-sticky-wrapper').querySelector('.cmp-teaser__content .cmp-teaser__description h3').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkPositionName = "website_organic_bottomsticky2_" + linkPosition;
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            })
        });

    } catch (error) {
        void error;
    }

    try {

        let cookieStikcyBtn = document.querySelectorAll(".sticky-top.cookies .cookies-para .cmp-teaser__action-link");
        cookieStikcyBtn?.forEach(function (link) {
            link?.addEventListener("click", function () {
                let linkPosition = link.closest('.cookies-para').querySelector('.cmp-teaser__content .cmp-teaser__description p').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkPositionName = "website_organic_topsticky_" + linkPosition;
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            })
        });

    } catch (error) {
        void error
    }

    try {

        let cookieStikcyBtn = document.querySelectorAll(".countdown-stickybar .row-item .btn");
        cookieStikcyBtn?.forEach(function (link) {
            link?.addEventListener("click", function () {
                let linkPosition = link.closest('.countdown').querySelector('.counter-heading').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkPositionName = "website_organic_countdownsticky_" + linkPosition;
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            })
        });

    } catch (error) {
        void error
    }

    try {

        let cookieStikcyBtn = document.querySelectorAll(".accordionStickyContainer .cmp-teaser__action-link");
        cookieStikcyBtn?.forEach(function (link) {
            link?.addEventListener("click", function () {
                let linkPosition = link.closest('.accordionStickyContainer').querySelector('.cmp-accordion__title').innerHTML.trim().replace(regex, '').toLowerCase();
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkPositionName =  "website_organic_bottomsticky4_" + linkPosition;
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            })
        });

    } catch (error) {
        void error
    }

    try {

        let cookieStikcyBtn = document.querySelectorAll(".popup-container .banner-ad-1 .cmp-teaser__action-link");
        cookieStikcyBtn?.forEach(function (link) {
            link?.addEventListener("click", function () {
                let linkPosition = link.closest('.banner-ad-1').querySelector('.cmp-teaser__content .cmp-teaser__description h2').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkPositionName = "website_organic_popup2_" + linkPosition;
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            })
        });

    } catch (error) {
        void error;
    }

    try {
        let visitLinkBtns = document.querySelectorAll(".visit-link-container .visit-link .cmp-teaser__action-link");

        visitLinkBtns.forEach(function (link) {
            link.addEventListener("click", function () {
                // Get H2 from the corresponding teaser description
                let h2Element = link.closest('.visit-link')?.querySelector('.cmp-teaser__content .cmp-teaser__description h2');

                let linkPosition = h2Element?.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext')?.trim().replace(regex, '').toLowerCase() || '';
                let linkPositionName = `website_organic_popup1_${linkPosition}`;
                let icidValue = `${linkPositionName}:${linkType}:${linkName}`;

                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            });
        });

    } catch (error) {
        void error;
    }


    try {

        let subscribeBtn = document.querySelectorAll(".banner-ad-2 .subscribe-btn");

        subscribeBtn.forEach(function (link) {
            link.addEventListener("click", function () {
                let h2Element = link.closest(".teaser")?.querySelector('.cmp-teaser__description .cp-content_title');

                let linkPosition = h2Element?.getAttribute('data-labeltext')?.trim().replace(regex, '').toLowerCase() || '';
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute("data-labeltext")?.trim().replace(regex, '').toLowerCase() || 'subscribe';
                let linkPositionName = `website_organic_popup3_${linkPosition}`;
                let icidValue = `${linkPositionName}:${linkType}:${linkName}`;

                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            });
        });


    } catch (error) {
        void error;
    }


    try {
        let cookieStikcyBtn = document.querySelectorAll(".sticky.loan-sticky .loan-row .cmp-teaser__action-link");

        cookieStikcyBtn?.forEach(function (link) {
            link?.addEventListener("click", function () {
                let linkPosition = link.closest('.loan-row').querySelector('.cmp-teaser__content .cmp-teaser__description p').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkPositionName = "website_organic_bottomsticky1_" + linkPosition;
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            })
        });

    } catch (error) {
        void error;
    }


    try {
        let cookieStikcyBtn = document.querySelectorAll(".sidebarchamber .sidebar-list li a");

        cookieStikcyBtn?.forEach(function (link) {
            link?.addEventListener("click", function () {
                let linkPosition = "website_organic_rightsticky_sidebarchamber";
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let icidValue = linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? linkPosition : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            })
        });

    } catch (error) {

    }


})