import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

//Loans in Different Cities

$('.diff-cities-loan-teaser .cmp-image-text a').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = $(this).parents('.card-slider').siblings('.title').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

$('.card-slider').on('afterChange', function (event, slick, currentSlide) {
    document.querySelector('.card-slider .cmp-container .slick-dots li button').addEventListener('click', slickDotsDiff(this));
});
function slickDotsDiff(dots) {
    var dotButtons = Object.values(dots.children[0].children[1].children)
    dotButtons.forEach(function (dotButton) {
        dotButton = dotButton.children[0];
        if (dotButton.parentElement.classList.contains('slick-active')) {
            let linkName = dotButton.textContent.trim().replace(/ /g, "_").toLowerCase();
            let linkType = "button";
            let linkHref = '';
            let linkPosition = '';
            let closestExperienceFragment = dotButton.closest(".experiencefragment");
            if(closestExperienceFragment)
            {
                linkPosition = dotButton.closest('.experiencefragment').previousElementSibling.children[0].children[0].innerText.trim().replace(/ /g, "_").toLowerCase();
            }else{
                linkPosition = dotButton.closest('.card-slider').previousElementSibling.children[0].children[0].innerText.trim().replace(/ /g, "_").toLowerCase();
            }



            let eventObjData = {
                "linkInfo": {
                    "linkName": linkName,
                    "linkType": linkType,
                    "linkPosition": linkPosition,
                    "linkhref": linkHref ? linkHref : ''
                }
            };


            pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
        }
    });
}