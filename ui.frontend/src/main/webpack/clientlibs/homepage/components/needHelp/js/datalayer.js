import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


try {
    let needHelp = document.querySelectorAll(".needhelp-wrapper .popularsearches .searchContents .searchbox ul li a");
    needHelp.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest(".searchbox").closest(".popularsearches").previousElementSibling.querySelector('.cmp-title__text').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkPositionName = "website_organic_" + linkPosition;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    })
    
} catch (error) {
    
}

try {
    // Need Help view More btn
    let needHelpView = document.querySelectorAll(".needhelp-wrapper .popularsearches .searchContents .searchbox p a");
    needHelpView.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest(".searchbox").closest(".popularsearches").previousElementSibling.querySelector('.cmp-title__text').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkPositionName = "website_organic_" + linkPosition;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    })
    
} catch (error) {
    
}
