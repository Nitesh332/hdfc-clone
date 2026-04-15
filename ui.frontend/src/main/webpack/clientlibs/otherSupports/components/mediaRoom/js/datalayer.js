import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
export function datalayerFunc(container) {
    try {
        var mediaRoomBtn = container.closest(".press-release") ? container.closest(".press-release").querySelectorAll(".all-btn") : container.querySelectorAll(".all-btn");
        var newsCoverageBtn = container.closest(".general-body") ? container.closest(".general-body").querySelectorAll(".all-btn") : container.querySelectorAll(".all-btn");
        var awardsbtn = container.closest(".awards") ? container.closest(".awards").querySelectorAll(".btn") : container.querySelectorAll(".btn");
        mediaRoomBtn.forEach(function (link) {
            link.addEventListener('click', function () {
                try {
                    var linkPosition = link.closest(".press-release").querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                    let linkType = "link";
                    var linkName = '';
                    var checkBtn = link.querySelector("span");
                    if (checkBtn.classList.contains("icon-download2")) {
                        linkName = "download"
                    }
                    else if (checkBtn.classList.contains("icon-share")) {
                        linkName = "share"
                    }
                    else if (checkBtn.classList.contains("icon-share-external")) {
                        linkName = "open"
                    }
                    let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                    let datalayerParams = {
                        "link": link ? link : '',
                        "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                        "linkType": linkType ? linkType : '',
                        "linkName": linkName ? linkName : '',
                    };
                    passDatalayerValue(datalayerParams, icidValue);
                } catch (error) {

                }
            });

        });
        newsCoverageBtn.forEach(function (link) {
            link.addEventListener('click', function () {
                try {
                    var linkPosition = link.closest(".general-body").querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                    let linkType = "link";
                    var linkName = '';
                    var checkBtn = link.querySelector("span");
                    if (checkBtn.classList.contains("icon-download2")) {
                        linkName = "download"
                    }
                    else if (checkBtn.classList.contains("icon-share")) {
                        linkName = "share"
                    }
                    else if (checkBtn.classList.contains("icon-share-external")) {
                        linkName = "open"
                    }
                    let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                    let datalayerParams = {
                        "link": link ? link : '',
                        "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                        "linkType": linkType ? linkType : '',
                        "linkName": linkName ? linkName : '',
                    };
                    passDatalayerValue(datalayerParams, icidValue);
                } catch (error) {

                }
            });

        });
        awardsbtn.forEach(function (link) {
            link.addEventListener('click', function () {
                try {
                    var linkPosition = link.closest(".news-pdf-section").querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                    let linkType = "link";
                    var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                    let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                    let datalayerParams = {
                        "link": link ? link : '',
                        "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                        "linkType": linkType ? linkType : '',
                        "linkName": linkName ? linkName : '',
                    };
                    passDatalayerValue(datalayerParams, icidValue);
                } catch (error) {

                }
            });

        });
    } catch (error) {

    }
}
document.addEventListener("DOMContentLoaded", function () {
    var newsCoverage = document.querySelector(".general-body");
    var pressRelease = document.querySelector(".press-release");
    var awards = document.querySelector(".awards");
    datalayerFunc(newsCoverage);
    datalayerFunc(pressRelease)
    setTimeout(function(){
        datalayerFunc(awards);
    },100)
})