// console.log("Custom");

// $(document).on("foundation-contentloaded", function () {
//     const navigationMapping = {
//         'hashNavigation': { hashNavigation: { replaceState: document.querySelector("input"), watchState: dataAttributesObject.watchstate } },
//         'mousewheelControl': { mousewheel: dataAttributesObject.indicatorshapes === 'mousewheelControl' },
//         'historyNavigation': { history: { enabled: dataAttributesObject.enabled, replaceState: dataAttributesObject.replacestatehas, key: dataAttributesObject.key, keepQuery: dataAttributesObject.keepquery, root: dataAttributesObject.root } },
//         'Controller': { controller: dataAttributesObject.indicatorshapes === 'Controller' },
//     };
//     const elements = {
//         'direction': 'coral-select[name="./direction"]',
//         'effects': 'coral-select[name="./indicatoreffects"]',
//         'navigation':navigationMapping,
//         'adaptiveheight': 'input[name="./adaptiveheight"]',
//         'BreakpointMobile': 'input[name="./breakpointMobile"]',
//         'swiperContainerClass': 'input[name="./swiperContainerClass"]',
//         'slidesPerView': 'input[name="./slidesPerView"]',
//         'spaceBetween': 'input[name="./spaceBetween"]',
//         'delay': 'input[name="./isdelay"]',
//         'speed': 'input[name="./isspeed"]',
//         'centeredSlides': 'input[name="./centeredSlides"]',
//         'isMobile': 'input[name="./isMobile"]',
//         'isDesktop': 'input[name="./isDesktop"]',
//         'isInfinite': 'input[name="./isInfinite"]',
//         'isautoPlay': 'input[name="./isautoPlay"]',
//         'isdisableOnInteraction': 'input[name="./isdisableOnInteraction"]',
//         'ispauseOnMouseEnter': 'input[name="./ispauseOnMouseEnter"]',
//         'reverseDirection': 'input[name="./isreverseDirection"]',
//         'isstopOnLastSlide': 'input[name="./isstopOnLastSlide"]',
//         'iswaitForTransition': 'input[name="./iswaitForTransition"]',
//         'btnRotateRight': 'input[name="./btnRotateRight"]',
//         'btnAutoPlay': 'input[name="./btnAutoPlay"]',
//         'btnSearch': 'input[name="./btnSearch"]',
//         'btnBookmark': 'input[name="./btnBookmark"]',
//         'btnToc': 'input[name="./btnToc"]',
//         'btnThumbs': 'input[name="./btnThumbs"]',
//         'btnShare': 'input[name="./btnShare"]',
//         'btnPrint': 'input[name="./btnPrint"]',
//         'btnDownloadPages': 'input[name="./btnDownloadPages"]',
//         'btnDownloadPdf': 'input[name="./btnDownloadPdf"]',
//         'btnSound': 'input[name="./btnSound"]',
//         'btnExpand': 'input[name="./btnExpand"]',
//         'jsonObjectVal': 'textarea[name="./jsonObjectVal"]'
//     };

//     const jsonObjInp = document.querySelector(elements['jsonObjectVal']);
//     let jsonObj = {};

//     function updateJsonInput() {
//         if (jsonObjInp) {
//             jsonObjInp.value = JSON.stringify(jsonObj, null, 2);
//         }
//     }

//     function handleInputChange(event) {
//         const inputName = event.target.name.replace('./', '');
//         if (event.target.type === 'checkbox') {
//             jsonObj[inputName] = event.target.checked;
//         } else {
//             jsonObj[inputName] = event.target.value;
//         }
//         updateJsonInput();
//     }

//     function initElements() {
//         Object.keys(elements).forEach(key => {
//             const element = document.querySelector(elements[key]);
//             if (element) {
//                 if (element.type === 'checkbox') {
//                     element.addEventListener('click', handleInputChange);
//                 } else {
//                     element.addEventListener('input', handleInputChange);
//                 }
//             }
//         });
//     }

//     function initJsonObjFromInput() {
//         if (jsonObjInp && jsonObjInp.value) {
//             jsonObj = JSON.parse(jsonObjInp.value);
//         }
//     }

//     function init() {
//         initJsonObjFromInput();
//         initElements();
//     }

//     init();
// });
