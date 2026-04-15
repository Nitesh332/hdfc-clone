import { initializeSwiper } from "../../../clientlibs/common/components/swiper/js/swiper-init";
import { howToSwiperSlide } from "../../homepage/components/howToSlider/js/home-howTo";
import { lazyLoadImages, neverMissDealsTab } from "../../global/js/global";
import { toggleImageVisibility } from "../../global/js/toggleLightDarkImage";
import { teaserBgColor } from "../../common/components/extendedCore/teaserWithPicture/js/extendedteaser";
import { addDataAttr } from "../../../clientlibs/common/components/aria/js/dataattribute";
import { addAriaLabel } from "../../../clientlibs/common/components/aria/js/aria";
import { extendedTextCoreFun } from "../../../clientlibs/common/components/extendedCore/extendedText/js/extendedtext";
import { iconCoreTabs } from "../../../clientlibs/common/components/extendedCore/tabsWithIcon/js/tabsWithIcon";
import { aosApply } from "../../../clientlibs/common/components/aos/js/aos";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { headerOffset } from '../../global/js/headerOffset';
import lozad from "lozad";
import {buttonAriaLabel} from '../../common/js/buttonAccessibility';
import {neverMissAccessibility} from '../../common/js/buttonAccessibility';
import {onScroll} from '../../careers/components/careerStickyWrap/js/careerStickyWrap';


let scrollFlag = false;
let extractVar;

if (window.screen.width <= 786) {
    document.addEventListener('touchstart', function () {
        if (scrollFlag == false) {
            scrollFlag = true;
            calculator();
        }
    })
}
else {
    document.addEventListener('mousemove', function () {
        if (scrollFlag == false) {
            scrollFlag = true;
            calculator();
        }
    })
    document.addEventListener('scroll', function () {
        if (scrollFlag == false) {
            scrollFlag = true;
            calculator();
        }
    })
}

// API call
function apiCall(method, url, data) {
    return new Promise(function (resolve, reject) {
        var xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function () {
            if (this.readyState === 4) {
                switch (this.status) {
                    case 200:
                        resolve(this.responseText);
                        break;
                    default:
                        reject(this.responseText);
                }
            }
        };
        xhr.open(method, url);
        xhr.send(data);
    });
}
// calculator
function calculator() {

    try {
        let xfContentData = document.querySelectorAll(".cmp-xfContainer");
        if (xfContentData.length > 0) (
            xfContentData.forEach((contentXf) => {
                let xfContentDataEl = contentXf.dataset.xfcontent;
                let xfContentClassname = contentXf.dataset.componentclassname;
                let xfContentTargetClassname = contentXf.dataset.afterclass;
                // let cssPath = contentXf.dataset.csspath;
                // let jsPath = contentXf.dataset.jspath;
                let bcScript = contentXf.dataset.bcscript;
                let jsPath = contentXf.querySelectorAll('[data-clientlibjs]');
                let cssPath = contentXf.querySelectorAll('[data-clientlibcss]');

                apiCall("GET", xfContentDataEl).then(function (response) {
                    operationAppend(response, xfContentClassname, xfContentTargetClassname, cssPath);
                    if (jsPath.length > 0) {
                        jsPath.forEach((jsFiles) => {
                            let jsFile = jsFiles.dataset.clientlibjs;
                            jsScript(jsFile);
                        })
                    }
                    if (bcScript != undefined) {
                        jsScript(bcScript);
                    }
                    let reinitSwiper = document.querySelectorAll(`.${xfContentClassname} .swiper-container`);
                    if (reinitSwiper.length > 0) {
                        reinitSwiper.forEach((swiperEle) => {
                            if (swiperEle) {
                                if (swiperEle.closest(".how-to-swiper")) {
                                    howToSwiperSlide();
                                }
                                else {
                                    if (swiperEle.swiper) {
                                        swiperEle.swiper.destroy(true, true);
                                        initializeSwiper(swiperEle);
                                    }
                                    else {
                                        initializeSwiper(swiperEle);
                                    }
                                }
                            }

                        })

                    }

                    try {
                        const el = document.querySelectorAll('img, video, iframe');
                        const observer = lozad(el, {
                        });
                        observer.observe();


                        function handleScrollAndLoad() {
                            lazyLoadImages()
                            // let lazyLoadImagesInterval =  setTimeout(() => {
                            // },50);
                            // clearTimeout(lazyLoadImagesInterval);
                            // window.addEventListener("scroll", lazyLoadImages);
                            window.addEventListener("load", lazyLoadImages);
                            window.addEventListener('touchstart', lazyLoadImages );
                        };

                        // lazyLoadImages();
                        handleScrollAndLoad();
                        toggleImageVisibility();
                        teaserBgColor();
                        addDataAttr(".cmp-teaser__description , .cmp-extended-text,.right-block,.news-text");
                        addAriaLabel(".cmp-teaser__description , .cmp-extended-text, .cmp-button-cta, .cmp-teaser__action-container, .trust-cards-wrap, .whatsnew-card, .parivahan-well-being-card, .right-block, .uniqueCardsSection, .ourcardSuits-sec");
                        extendedTextCoreFun();
                        setTimeout(() => {
                            buttonAriaLabel(".cmp-teaser__action-link, .bfebadge, .badgeBtn, .reverse-btn, .cmp-button-cta, .what-link-wrap > .btn, .what-link-wrap > .btn-link, .searchbox p a, .xpressway-wrap .card-subtitle a");
                            neverMissAccessibility(".never-miss-container");
                        }, 1000);
                        iconCoreTabs();
                        onScroll();
                        try {
                          aosApply();
                        
                          AOS.init({
                            once: true,
                            delay: 0,
                            offset: headerOffset,
                            duration: 200,
                            easing: "ease",
                          });
                        
                        } catch (error) {
                          console.error(error);
                        }

                          try {
                              
                            let nevermissTabSlider = document.querySelector(".neverMiss-panel");
                          
                            if (nevermissTabSlider) {
                              neverMissDealsTab();
                            }
                          } catch (error) {
                            
                          }

                    } catch (error) {
                        console.warn(error)
                    }

                });

            })
        )

    } catch (error) {

    }


}


function operationAppend(response, extractVar1, targetingCompClassName, cssPath) {
    // converting response string into 

    try {

        var expFragFetched = document.createElement("html");
        expFragFetched.innerHTML = response;
        // Extracting useful content
        extractVar = getExpFrag(expFragFetched);
        // setting Id & class
        setClassId(extractVar, extractVar1);
        // CSS implementation
        // var cssCall = createLink(csslink);
        // extractVar.prepend(cssCall);
        if (cssPath.length > 0) {
            cssPath.forEach((cssFiles) => {
                let cssFile = cssFiles.dataset.clientlibcss;
                cssLink(cssFile);
            })
        }


        // targeting component
        let targetedComp = document.querySelector("." + targetingCompClassName);
        let parentNode = targetedComp.parentNode;
        let inBefore = targetedComp;
        parentNode.insertBefore(extractVar, inBefore);
        // insertAfter(targetedComp, extractVar);
        /*function insertAfter(referenceNode, newNode) {
          referenceNode.parentNode.insertBefore(newNode, referenceNode.nextSibling);
        }*/
        function getExpFrag(expFragFetched) {
            return expFragFetched.querySelector(".xf-web-container").children[0].children[0].children[0].children[0];
        }
        function setClassId(extractVar, toSet) {
            extractVar.setAttribute("id", toSet);
            extractVar.classList.add(toSet);
        }
        // CSS implementation
        function createLink(csslink) {
            let css = document.createElement("link");
            css.href = csslink;
            css.type = "text/css";
            css.rel = "stylesheet"; return css;
        }

        if (extractVar1) {
            let toRemoveComp = "." + extractVar1
            document.querySelector(toRemoveComp).remove();
        }

    } catch (error) {

    }
}

function jsScript(jslink) {
    try {
        let scriptCall = createScript(jslink);
        extractVar.appendChild(scriptCall);
        function createScript(jslink) {
            let script = document.createElement("script");
            script.src = jslink;
            script.defer = true;
            return script;
        }

    } catch (error) {

    }
}

function cssLink(csslink) {
    try {
        let cssCall = createLink(csslink);
        extractVar.prepend(cssCall);
        function createLink(csslink) {
            let css = document.createElement("link");
            css.href = csslink;
            css.type = "text/css";
            css.rel = "stylesheet";
            return css;
        }

    } catch (error) {

    }
}