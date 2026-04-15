import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


// document.addEventListener('DOMContentLoaded', function () {

// Footer Start
try {
    let footerReachUs = document.querySelectorAll(".footer-head .ft-action-box");
    footerReachUs.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.footer-head').querySelector('.footer-heading').getAttribute("data-labeltext").trim().replace(regex, "").toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_" + "footer" + "_" + linkType + ":" + linkName;
            if (/iphone|ipod|opera mini|android|webos|blackberry|iemobile/i.test(navigator.userAgent.toLowerCase()) && linkName == 'call') {
                0
                icidValue = "";
            }
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + "footer" + "_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };

            passDatalayerValue(datalayerParams, icidValue)
        });

    })

} catch (error) {
    console.log(error)
}

try {
    let footerLinks = document.querySelectorAll(".ft-list .ft-link");
    footerLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.ft-list-wrap').querySelector('.ft-list-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_footer_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_footer_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

} catch (error) {
    console.log(error)
}


try {
    let footerQuickLinks = document.querySelectorAll(".ql-list .ql-link");
    footerQuickLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.ql-wrap').querySelector('.ql-index').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_footer_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkType": linkType ? linkType : '',
                "linkPosition": linkPosition ? ("website_organic_footer_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue)
        });

    })

} catch (error) {
    console.log(error)
}

// brand logo
try {
    let footerBrandlogo = document.querySelectorAll(".footer-bottom .brand-logo  a");
    footerBrandlogo.forEach(function (link) {
        link.addEventListener('click', function () {

            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            // let icidValue = "website_organic_" + "footer" + ":" + linkType + ":" + linkName;
            let linkPosition = "website_organic_footer_";
            let icidValue = linkPosition + linkType + ":" + 'logo';
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

} catch (error) {
    console.log(error)
}


// Footer Drop Down
try {
    let footerDropDown = document.querySelectorAll(".footer-form .form-group .field-wrap #hdfcwebsite");
    footerDropDown.forEach(function (link) {
        link.addEventListener('change', function () {
            let linkName = link.options[link.selectedIndex] ? link.options[link.selectedIndex].getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase() : '';
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_" + "footer" + "_" + linkType + ":" + linkName;
            let datalayerParams = {
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });
} catch (error) {
    console.error('Error in footer dropdown change event:', error);
}


// Footer Drop Down two
try {
    let footerDropDownTwo = document.querySelectorAll(".footer-form .form-group .field-wrap #hdfcgroup");
    footerDropDownTwo.forEach(function (link) {
        link.addEventListener('change', function () {
            let linkName = link.options[link.selectedIndex] ? link.options[link.selectedIndex].getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase() : '';
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_" + "footer" + "_" + linkType + ":" + linkName;
            let datalayerParams = {
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    });
} catch (error) {
    console.error('Error in footer dropdown change event:', error);
}
// Footer End

// })