import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {
    // Header Start

    // Login Section 
    let headerLoginLinks = document.querySelectorAll(".reg-know-btn a");
    headerLoginLinks?.forEach(function (link) {
        link?.addEventListener('click', function () {
            let linkPosition = link.closest('.mainTabKey');
            let mobileLinkPosition = link.closest('.loginWrapdesktopToggle');
            linkPosition = linkPosition ? linkPosition : mobileLinkPosition;
            linkPosition = linkPosition.querySelector('.btnLogin').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkSubPosition = link.closest('.dropdown_list').querySelector('.mainTitle').innerText.trim().replace(regex, '').toLowerCase();
            let linkType = 'link';
            let icidValue = linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                "linkType": linkType ? linkType : '',
            }
            passDatalayerValue(datalayerParams, icidValue)
        });

    })

    // Header Level 5
    let navMenuLFiveLinks = document.querySelectorAll(".leftmenuContent ul li a");
    navMenuLFiveLinks?.forEach(function (link) {
        link?.addEventListener('click', function () {
            let linkPosition = link.closest('.level4accountWrapp').previousElementSibling.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = 'link';
            let linkName = link.innerText.trim();
            if (link.querySelector('.bestseller')) {
                linkName = linkName.split('\n');
                linkName = (linkName[0] + "_" + linkName[1]).replace(regex, '').toLowerCase();
            }else{
                linkName = linkName.replace(regex, '').toLowerCase();
            }
            let icidValue = 'nav-' + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            }
            passDatalayerValue(datalayerParams, icidValue)
        });

    })

    // Level 2
    let navLevelTwoLinks = document.querySelectorAll(".navLevel2 .nav_level2_anchor");
    navLevelTwoLinks?.forEach(function (link) {
        if (!link.nextElementSibling) {
            link?.addEventListener('click', function () {
                let linkType = 'link';
                let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
                let icidValue = 'nav' + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : '',
                }
                passDatalayerValue(datalayerParams, icidValue)
            });
        }

    })
    // Header End
})  