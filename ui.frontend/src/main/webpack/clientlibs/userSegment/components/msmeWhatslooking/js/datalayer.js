import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

let msmeXpresswayBtn = document.querySelectorAll(".what-are-you-looking-1 .msme-whatslooking-wrap .cmp-button-cta");
msmeXpresswayBtn.forEach(function (link) {
    link.addEventListener('click', function () {
        let linkPosition = link.closest('.msme-whatslooking-wrap').querySelector('.cmp-title__text').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
        let linkName = link.querySelector('.cmp-button-cta__text').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
        let linkType = link.getAttribute('href') ? 'link' : 'button'
        let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
            "link": link ? link : '',
            "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
    });

})


try {
    let msmeInsuranceCards = document.querySelectorAll(".what-are-you-looking-1 .msme-whatslooking-wrap .card-img-container .cmp-teaser__description a");
    msmeInsuranceCards.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.msme-whatslooking-wrap').querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_listimgcards_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_listimgcards_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
} catch (error) {

}