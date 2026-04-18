import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {



    let kissanTabCtas = document.querySelectorAll(".cmp-tabs__tabpanel .extendedteaser .cmp-teaser__action-link");
    kissanTabCtas?.forEach(function (link) {
        link?.addEventListener("click", function () {
            let linkPosition = link.closest('.kissan-account').querySelector('.teaser .cmp-teaser .cmp-teaser__content .cmp-teaser__title').innerText.trim().replace(regex, '').toLowerCase();
            let linkSubPosition = link.closest('.uniq-tabsWrap').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkSubPosition + "-" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

    var kissanCtaoutSide = document.querySelectorAll(".kissan-account .button .cmp-button-cta");
    kissanCtaoutSide?.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.kissan-account ').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkTabName = link.closest('.kissan-account ').querySelector('.cmp-tabs__tab--active')?link.closest('.kissan-account ').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(regex, '').toLowerCase():"";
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

    //Kissan Account For Card inside Cta  Start
    var kissanAccoutCardInsideCta = document.querySelectorAll(".kissan-account .cmp-container .kisanLoansType2 .ka-card-wrapper .ka-card-teaser .cmp-teaser .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link");
    kissanAccoutCardInsideCta?.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.ka-card-teaser').querySelector('.cmp-teaser__content .cmp-teaser__title').innerText.trim().replace(regex, '').toLowerCase();
            // let linkTabName = link.closest('.uniq-tabsWrap').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + "-" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });

    //Kissan Account For Card inside Cta  End


})