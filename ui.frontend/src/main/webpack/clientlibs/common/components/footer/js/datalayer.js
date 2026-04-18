import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


document.addEventListener('DOMContentLoaded', function () {

    // Footer Start

    let footerReachUs = document.querySelectorAll(".footer-head .ft-action-box");
    footerReachUs.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.footer-head').querySelector('.footer-heading').innerText.replace(regex,"").trim().split(' ').splice(1).join('').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue)
        });

    })

    let footerLinks = document.querySelectorAll(".ft-list .ft-link");
    footerLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.ft-list-wrap').querySelector('.ft-list-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = 'footer-' + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    let footerQuickLinks = document.querySelectorAll(".ql-list .ql-link");
    footerQuickLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.ql-wrap').querySelector('.ql-index').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkType": linkType ? linkType : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue)
        });

    })

    // Footer End

})