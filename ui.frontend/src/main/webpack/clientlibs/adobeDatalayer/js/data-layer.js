import { pushData } from "./pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect} from "./pageParams";
import { requestCallBack } from "../../common/js/requestCallback";
var pgloadtime;
window.addEventListener('load', function () {

    pgloadtime = window.performance.timing.domComplete - window.performance.timing.navigationStart;

    var datalayerContact = $('.contact-datalayer .cmp-form')
    var formName = $('.cmp-form').attr('id')

    if (location.href.includes('/service-request')) {
        formName = "service_request_form"
    }

    if (datalayerContact.length > 0) {
        window.adobeDataLayer.push({
            "event": "landed",
            "eventInfo": {
                "eventName": "landed"
            },
            "pageInfo": {
                "pageName": pageName,
                "pageCategory": pageCategory,
                "pageSubCategory": pageSubCategory,
                "pageLoadTime": pgloadtime,
                "language": languageSelect
            },
            "formInfo": {
                "formName": formName
            }
        });

        localStorage.setItem('formname', JSON.stringify(formName))
    }
    else if (localStorage.thankyouload) {
        var eventObjData = JSON.parse(localStorage.getItem("thankyouload"))
        window.adobeDataLayer.push({
            "event": "thankyouload",
            "eventInfo": {
                "eventName": "thankyouload"
            },
            "pageInfo": {
                "pageName": pageName,
                "pageCategory": JSON.parse(localStorage.pagesubcategory),
                "pageSubCategory": pageSubCategory,
                "pageLoadTime": pgloadtime,
                "language": JSON.parse(localStorage.language)
            },
            "formInfo": eventObjData["formInfo"],
            "userInfo": eventObjData["userInfo"]

        });

        localStorage.removeItem('thankyouload')
        localStorage.removeItem('language')
    }
    else {
        window.adobeDataLayer.push({
            "event": "landed",
            "eventInfo": {
                "eventName": "landed"
            },
            "pageInfo": {
                "pageName": pageName == "home" ? pageName
                    : pageName == "search" ? pageName
                        : pageName,
                "pageCategory": pageCategory,
                "pageSubCategory": pageSubCategory,
                "pageLoadTime": pgloadtime,
                "language": languageSelect
            },
        });
    }

});

$(function () {

    //Logo
    $(".header-logo a").on("click", function () {

        var linkHref = $(this).attr("href");
        var eventObjData = {
            "linkInfo": {
                "linkName": "logo",
                "linkType": "link",
                "linkPosition": "top_menu_link",
                "linkhref": linkHref ? linkHref : ''
            }
        };
        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });

    //Header Menu, Search Icon, Header Login Section, Mobile Menu
    $('.faqs-btn a').off('click');
    $(".primary-menu-link, .search-icon a, .ec-menu-btn-wrap a, .ec-menu-item a, .mn-primary-menu-link, .mn-sub-menu-item .mm-listitem__text, .secondary-menu-item a, .faqs-btn a, .mn-secondary-menu-item a").on("click", function () {

        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        var linkPosition = "top_menu_link";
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
    });

    //Top Menu desktop-mobile, 
    $(".hover-nav-link").on("click", function () {

        let linkName = $(this).children('span').text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        var linkPosition = "top_navigation_menu";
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
    });

    //Top Menu desktop-mobile product, 
    $(".hover-sub-item a").on("click", function () {

        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        var linkPosition = "top_navigation_menu";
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
    });

    //Top Sub Menu Banner desktop-mobile product, 
    $(".teaser-cf-wrap .teaser-content-wrap a").on("click", function () {

        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let bannerName = $(this).parents(".teaser-content-wrap").children('p:first-child').text()
        .trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        var linkPosition = "top_navigation_menu:" +bannerName.replaceAll('.','');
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
    });

    //LangSelect
    var langSelect = document.querySelectorAll('#langSelect')
    var langEnabled = document.getElementById('lang-enabled')

    if (!langEnabled) {
      var langEleDesktop = document.querySelector('.options.region-select')
      var langEleMobile = document.querySelector('.secondary-menu-select-wrap')

      if (langEleDesktop) langEleDesktop.style.display = 'none'
      if (langEleMobile) langEleMobile.style.display = 'none'
    }

    if (langSelect.length > 0 && langEnabled) {

        langSelect.forEach(function (lang) {
            try {
                if (location.pathname) {
                    if (location.pathname.includes('/hindi')) {
                        lang.querySelector('[value="/hindi/"]').selected = true;
                    }
                    else if (location.pathname.includes('/marathi')) {
                        lang.querySelector('[value="/marathi/"]').selected = true;
                    }
                    else if (location.pathname.includes('/tamil')) {
                        lang.querySelector('[value="/tamil/"]').selected = true;
                    }
                    else if (location.pathname.includes('/telugu')) {
                        lang.querySelector('[value="/telugu/"]').selected = true;
                    }
                    else if (location.pathname.includes('/kannada')) {
                        lang.querySelector('[value="/kannada/"]').selected = true;
                    }
                    else if (location.pathname.includes('/malayalam')) {
                        lang.querySelector('[value="/malayalam/"]').selected = true;
                    }
                    else {
                        lang.querySelector('[value="/"]').selected = true;
                    }
                }
            } catch (error) {
            }

            lang.addEventListener('change', function (e) {
                let linkName = $(this).find('option:selected').text().trim().replace(/ /g, "_").toLowerCase();
                let linkType = "link";
                var linkPosition = "language_switcher:";
                var linkHref = "";

                var eventObjData = {
                    "linkInfo": {
                        "linkName": linkName,
                        "linkType": linkType,
                        "linkPosition": linkPosition,
                        "linkhref": linkHref ? linkHref : ''
                    }
                };

                pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

                var value = $(this).val();
                var pathName;
                if (location.pathname) {
                    if (location.pathname.includes('/hindi')) {
                        pathName = location.pathname.replace('/hindi/', value)
                    }
                    else if (location.pathname.includes('/marathi')) {
                        pathName = location.pathname.replace('/marathi/', value)
                    }
                    else if (location.pathname.includes('/tamil')) {
                        pathName = location.pathname.replace('/tamil/', value)
                    }
                    else if (location.pathname.includes('/telugu')) {
                        pathName = location.pathname.replace('/telugu/', value)
                    }
                    else if (location.pathname.includes('/kannada')) {
                        pathName = location.pathname.replace('/kannada/', value)
                    }
                    else if (location.pathname.includes('/malayalam')) {
                        pathName = location.pathname.replace('/malayalam/', value)
                    }
                    else {
                        pathName = location.pathname.replace('/', value)
                    }
                }
                window.location.href = pathName;
            })
        })
    }

    //Side Ribbon
    $("#block-floatingmenu .animate-li a, #block-floatingmenu .no-animate a, #block-floatingmenu .float-mobile a").off('click');
    $("#block-floatingmenu .animate-li a, #block-floatingmenu .no-animate a, #block-floatingmenu .float-mobile a").on("click", function () {
        if ($(this).attr('title') != "Instant Call Back") {
            let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
            let linkType = "link";
            var linkPosition = "side_ribbon";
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
        }else{
            requestCallBack($(this))
        }
    });

    //Footer
    $(".footerSection .accordianShow a, .storeToInstall a").on("click", function () {
        var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        var linkSection = $(this).parent().parent().prev()[0].textContent.trim().replace(/ /g, "_").toLowerCase();
        var linkType = "link";
        var linkPosition = "footer:" + linkSection;
        var linkHref = $(this).attr("href");

        if ($(this).parents('.storeToInstall').length > 0) {
            linkName = $(this).find('img').attr('alt').trim().replace(/ /g, "_").toLowerCase();
        }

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


    //ROI Portal
    $(".rte-wrap a").off("click");
    $(".rte-wrap a").on("click", function () {

        if ($('.lap-footer').length > 0) {
            var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
            var linkType = "link";
            var linkPosition = "footer";
            var linkHref = $(this).attr("href");

            var eventObjData = {
                "linkInfo": {
                    "linkName": linkName,
                    "linkType": linkType,
                    "linkPosition": linkPosition,
                     "linkhref": linkHref ? linkHref : ''
                },
            };

            pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

        } else if ($(this).parents('.rte').hasClass('dividend-datalayer')) {

            var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
            var linkType = "link";
            var linkPosition = $(this).parents('.rte.dividend-datalayer').siblings('.rte.investors-rte').find('h2').text().trim().replace(/ /g, "_").toLowerCase();
            var linkHref = $(this).attr("href");

            var eventObjData = {
                "linkInfo": {
                    "linkName": linkName,
                    "linkType": linkType,
                    "linkPosition": linkPosition,
                     "linkhref": linkHref ? linkHref : ''
                },
            };

            pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
            
        } else if ($(this).parents('.rte').hasClass('terms-and-condition')) {

            var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
            var linkType = "link";
            var linkPosition = $(this).parents('.terms-and-condition').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
            var linkHref = $(this).attr('href');
            
            var eventObjData = {
                "linkInfo": {
                    "linkName": linkName,
                    "linkType": linkType,
                    "linkPosition": linkPosition,
                     "linkhref": linkHref ? linkHref : ''
                },
            };

            pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

        }else if ($(this).parents('.accordion').hasClass('simple-accordion') || $(this).parents('.accordion').hasClass('product-accordion')) {

            var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
            var linkType = "link";
            var linkPosition = $(this).parents('.cmp-accordion__item').find('.cmp-accordion__title').text()
            .trim().replace(/ /g, "_").toLowerCase();
            var linkHref = $(this).attr('href');

            var eventObjData = {
                "linkInfo": {
                    "linkName": linkName,
                    "linkType": linkType,
                    "linkPosition": linkPosition,
                     "linkhref": linkHref ? linkHref : ''
                },
            };

            pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
        }
        else {
            var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
            var linkType = "link";
            var linkPosition = $(this).attr('data-linkposition').text().trim().replace(/ /g, "_").toLowerCase();
            var linkHref = $(this).attr("href");

            // var popUpName = pageName + ":roi_range_popup";

            var eventObjData = {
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


    //See More
    $(".arrow-cta").on("click", function () {

        var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        var sectionTitle = $(this).closest(".container.responsivegrid").find(".cmp-title__text")
        if (sectionTitle.length > 0) {
            sectionTitle = sectionTitle.text().trim().replace(/ /g, "_").toLowerCase();
            if (sectionTitle.includes('faq') || sectionTitle.includes('frequently')) {
                sectionTitle = 'faqs'
            }
        } else {
            sectionTitle = $(this).closest(".container.responsivegrid").parent().closest('.container.responsivegrid').find(".cmp-title__text")
            if (sectionTitle.length > 0) {
                sectionTitle = sectionTitle.text().trim().replace(/ /g, "_").toLowerCase();
                if (sectionTitle.includes('faq') || sectionTitle.includes('frequently')) {
                    sectionTitle = 'faqs'
                }
            } else {
                sectionTitle = ''
            }
        }
        var linkType = "link";
        var linkPosition = sectionTitle;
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
    });

    //Social
    $(".footerSection a.needHelpPart, .followUsLinks ul li a, .footerBottom a.backToTop").on("click", function () {
        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        var linkPosition = "footer:social_media";
        var linkHref = $(this).attr("href");

        if ($(this).attr('class') == "needHelpPart") {
            linkPosition = "footer:support";
        }
        else if ($(this).attr('class') == "backToTop") {
            linkPosition = "footer"
        }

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
});