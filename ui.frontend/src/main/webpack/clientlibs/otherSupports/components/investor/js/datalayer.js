import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {

    try {
        var investorAnalystInteraction = document.querySelectorAll(".investor-selector.news-pdf-section.general-body .buttonwithcolors .cmp-button-cta");
        investorAnalystInteraction.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.investor-selector.news-pdf-section.general-body').querySelector('.dropdown-filter-pdf .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkType = "link";
                var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            });
    
        });
    } catch (error) {
        console.log(error)
    }

    try {
        var investorRegulatoryDisclouser = document.querySelectorAll(".regulatorydisclosures.disclosure-table .buttonwithcolors .cmp-button-cta");
        investorRegulatoryDisclouser.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.regulatorydisclosures.disclosure-table').querySelector('.dropdown-filter-pdf .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkType = "link";
                var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            });
        });
        
    } catch (error) {
        console.log(error)
    }


    try {
        var investorGeneralBodyMeeting = document.querySelectorAll(".support-pdfsection.support-pdfsection-overwrite .buttonwithcolors .cmp-button-cta");
        investorGeneralBodyMeeting.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.support-pdfsection.support-pdfsection-overwrite').querySelector('.text .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkType = "link";
                var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            });
        });
        
    } catch (error) {
        console.log(error)
    }

    try {
        var investorFinancialDisclosure = document.querySelectorAll(".investor.financial-container .text-center .btn.btn-primary");
        investorFinancialDisclosure.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.investor.financial-container').querySelector('.text .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkType = "link";
                var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            });
        });
        
    } catch (error) {
        console.log(error)
    }


})