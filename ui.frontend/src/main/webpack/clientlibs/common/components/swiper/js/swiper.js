import {initializeSwiper} from "./swiper-init";

document.addEventListener('DOMContentLoaded', function () {

  try {
    if (authoringMode == "true") return;

    const swiperContainers = document.querySelectorAll('.swiper-container');
    swiperContainers?.forEach(swiperContainer => {
      initializeSwiper(swiperContainer);
    });
  } catch (error) {
    console.log(error);
  }

});

// function initializeSwiper(swiperContainer) {
//   const inputGetDiv = swiperContainer.querySelector('.input_get_div');
//   let breakpointmobile = parseInt(inputGetDiv.dataset.breakpointmobile) || 768;
//   const multiResponsiveDivs = swiperContainer.querySelectorAll('.multiResponsive');
//   const isMobile = window.innerWidth <= breakpointmobile; // Adjust breakpoint as needed

//   let dataAttributesObject = { ...inputGetDiv.dataset };

//   let shouldInitializeOnMobile = dataAttributesObject.ismobilecheck || "";

//   let shouldInitializeOnDesktop = dataAttributesObject.isdesktop || "";

//   if (shouldInitializeOnMobile == "true" && !isMobile) {
//     const prevButton = swiperContainer.querySelector('.swiper-button-prev');
//     const nextButton = swiperContainer.querySelector('.swiper-button-next');
//     const pagination = swiperContainer.querySelector('.swiper-pagination');

//     if (prevButton) {
//       prevButton.style.display = 'none';
//     }

//     if (nextButton) {
//       nextButton.style.display = 'none';
//     }

//     if (pagination) {
//       pagination.style.display = 'none';
//     }

//     return;
//   } else if (shouldInitializeOnDesktop == "true" && isMobile) {
//     const prevButton = swiperContainer.querySelector('.swiper-button-prev');
//     const nextButton = swiperContainer.querySelector('.swiper-button-next');
//     const pagination = swiperContainer.querySelector('.swiper-pagination');

//     if (prevButton) {
//       prevButton.style.display = 'none';
//     }

//     if (nextButton) {
//       nextButton.style.display = 'none';
//     }

//     if (pagination) {
//       pagination.style.display = 'none';
//     }

//     return;
//   }


//   let sliderperviewDesktop = Number(dataAttributesObject.slidesperview).toFixed(2);
  
//   let swiperOptions = {
//     slidesPerView: Number(sliderperviewDesktop) || "",
//     spaceBetween: parseInt(dataAttributesObject.spacebetween) || "",
//     createElements: true,
//     accessibility: {
//       accessibility: dataAttributesObject.accessibility || "",
//       accessibilityLabel: dataAttributesObject.accessibilitylabel || "",
//       accessibilityPrevious: dataAttributesObject.accessibilityprevious || "",
//       accessibilityNext: dataAttributesObject.accessibilitynext || "",
//       accessibilityPlay: dataAttributesObject.accessibilityplay || "",
//       accessibilityPause: dataAttributesObject.accessibilitypause || "",
//       accessibilityTablist: dataAttributesObject.accessibilitytablist || "",
//       accessibilityAutoItemTitles: dataAttributesObject.accessibilityautoitemtitles || "",
//     },
//     pagination: {
//       el: '.swiper-pagination',
//       clickable: true,
//     },
//     navigation: {
//       nextEl: '.swiper-button-next',
//       prevEl: '.swiper-button-prev',
//     },
//     adaptiveheight: dataAttributesObject.adaptiveheight === 'true',
//     centeredSlides: dataAttributesObject.centeredslides === 'true',
//     loop: dataAttributesObject.infinite === 'true',
//     direction: dataAttributesObject.direction || "horizontal",
//     speed: parseInt(dataAttributesObject.speed) || "",
//     observer: true,
//     observeParents: true,
//     breakpoints: {},
//     autoplay: {} // Initialize autoplay object here
//   };

//   // Check if autoplay is true and add autoplay configuration
//   if (dataAttributesObject.autoplay === 'true') {
//     swiperOptions.autoplay = {
//       delay: parseInt(dataAttributesObject.delay) || "",
//       disableOnInteraction: dataAttributesObject.disableoninteraction,
//       pauseOnMouseEnter: dataAttributesObject.pauseonmouseenter,
//       reverseDirection: dataAttributesObject.reversedirection,
//       stopOnLastSlide: dataAttributesObject.stoponlastslide,
//       waitForTransition: dataAttributesObject.waitfortransition,
//     };
//   }

//   // Add breakpoints from each multiResponsiveDiv
//   multiResponsiveDivs?.forEach(multiResponsiveDiv => {
//     const breakpointsConfig = getBreakpointsConfig(multiResponsiveDiv);
//     Object.assign(swiperOptions.breakpoints, breakpointsConfig);
//   });

//   const effectMapping = {
//     'fadeEffect':
//     {
//       effect: 'fade',
//       fadeEffect: {
//         crossFade: dataAttributesObject.crossfade || "",
//       }
//     },
//     'cubeEffect': {
//       effect: 'cube',
//       cubeEffect: {
//         slideShadows: dataAttributesObject.slideshadowscube || "",
//         shadow: dataAttributesObject.shadow || "",
//         shadowOffset: dataAttributesObject.shadowoffsetcube || "",
//         shadowScale: dataAttributesObject.shadowscal || "",
//       }
//     },
//     'cardEffect': {
//       effect: "cards",
//       grabCursor: true,
//       rotate: dataAttributesObject.rotatecard || "",
//       slideShadows: dataAttributesObject.slideshadowscard || "",
//       perSlideOffset: dataAttributesObject.perslideoffset || "",
//       perSlideRotate: dataAttributesObject.persliderotate || "",
//     },
//     'creativeEffect': {
//       grabCursor: true,
//       effect: 'creative',
//       creativeEffect: {
//         limitProgress: dataAttributesObject.limitprogress || "",
//         perspective: dataAttributesObject.perspective || "",
//         prev: {
//           translate: ['20%', 0, -1],
//           shadow: true
//         }, next: {
//           translate: ['100%', 0, 0]
//         },
//         progressMultiplier: dataAttributesObject.progressmultiplier || "",
//         shadowPerProgress: dataAttributesObject.shadowperprogress || "",
//       }
//     },
//     'flipEffect': {
//       effect: 'flip',
//       flipEffect: {
//         slideShadows: dataAttributesObject.slideshadowsflip || "",
//         limitRotation: dataAttributesObject.limitrotation || "",
//       }
//     },
//     'coverEffect': {
//       effect: 'coverflow',
//       coverflowEffect: {
//         rotate: parseInt(dataAttributesObject.rotatecover) || "",
//         stretch: parseInt(dataAttributesObject.stretch) || "",
//         depth: parseInt(dataAttributesObject.depth) || "",
//         modifier: parseInt(dataAttributesObject.modifier) || "",
//         slideShadows: dataAttributesObject.slideshadowscover ? JSON.parse(dataAttributesObject.slideshadowscover) : ""
//       }
//     }
//   };

//   const effectmobileMapping = {
//     'fadeEffectMobile':
//     {
//       effect: 'fade',
//       fadeEffect: {
//         crossFade: dataAttributesObject.crossfademobile
//       }
//     },
//     'cubeEffectMobile': {
//       effect: 'cube',
//       cubeEffect: {
//         slideShadows: dataAttributesObject.slideshadowssubemobile,
//         shadow: dataAttributesObject.shadowmobile,
//         shadowOffset: dataAttributesObject.shadowoffsetsubemobile,
//         shadowScale: dataAttributesObject.shadowscalemobile
//       }
//     },
//     'cardEffectMobile': {
//       slidesPerView: dataAttributesObject.slidesPerViewCardMobile ? Number(dataAttributesObject.slidesPerViewCardMobile) : 1,
//       effect: "cards",
//       cardsEffect: {
//         rotate: dataAttributesObject.rotatecardmobile === 'true' ? true : false,
//         slideShadows: dataAttributesObject.slideshadowscardmobile === 'true' ? true : false,
//         perSlideOffset: parseInt(dataAttributesObject.perslideoffsetmobile) || "",
//         perSlideRotate: parseInt(dataAttributesObject.persliderotatemobile) || "",
//         grabCursor: true,
//       }
//     },
//     'creativeEffectMobile': {
//       grabCursor: true,
//       effect: 'creative',
//       creativeEffect: {
//         limitProgress: dataAttributesObject.limitprogressmobile || "",
//         perspective: dataAttributesObject.perspectivemobile || "",
//         prev: {
//           translate: ['20%', 0, -1],
//           shadow: true
//         }, next: {
//           translate: ['100%', 0, 0]
//         },
//         progressMultiplier: dataAttributesObject.progressmultipliermobile || "",
//         shadowPerProgress: dataAttributesObject.shadowperprogressmobile || "",
//       }
//     },
//     'flipEffectMobile': {
//       effect: 'flip',
//       flipEffect: {
//         slideShadows: dataAttributesObject.slideshadowsflipmobile || "",
//         limitRotation: dataAttributesObject.limitrotationmobile || "",
//       }
//     },
//     'coverEffectMobile': {
//       effect: 'coverflow',
//       coverflowEffect: {
//         rotate: parseInt(dataAttributesObject.rotatecovermobile) || "",
//         stretch: parseInt(dataAttributesObject.stretchmobile) || "",
//         depth: parseInt(dataAttributesObject.depthmobile) || "",
//         modifier: parseInt(dataAttributesObject.modifiermobile) || "",
//         slideShadows: dataAttributesObject.slideshadowscovermobile ? JSON.parse(dataAttributesObject.slideshadowscovermobile) : ""
//       }
//     }
//   };

//   const navigationMapping = {
//     'hashNavigation': { hashNavigation: { replaceState: dataAttributesObject.replacestatehas, watchState: dataAttributesObject.watchstate } },
//     'mousewheelControl': { mousewheel: dataAttributesObject.indicatorshapes === 'mousewheelControl' },
//     'historyNavigation': { history: { enabled: dataAttributesObject.enabled, replaceState: dataAttributesObject.replacestatehas, key: dataAttributesObject.key, keepQuery: dataAttributesObject.keepquery, root: dataAttributesObject.root } },
//     'Controller': { controller: dataAttributesObject.indicatorshapes === 'Controller' },
//   };

//   const effectKey = dataAttributesObject.effect;
//   const effectKeyMobile = dataAttributesObject.effectmobile;
//   const effectOptions = effectMapping[effectKey];
//   const effectmobileOptions = effectmobileMapping[effectKeyMobile];
//   const navigationKey = dataAttributesObject.indicatorshapes;
//   const navigationOptions = navigationMapping[navigationKey];

//   if (isMobile) {
//     if (effectmobileOptions) {
//       swiperOptions.effect = effectmobileOptions.effect;
//       Object.assign(swiperOptions, effectmobileOptions);
//     }
//   } else {
//     if (effectOptions) {
//       swiperOptions.effect = effectOptions.effect;
//       Object.assign(swiperOptions, effectOptions);
//       // Set slidesPerView to 1 if an effect is selected
//       // swiperOptions.slidesPerView = 1;
//     }
//   }

//   if (navigationOptions) {
//     Object.assign(swiperOptions, navigationOptions);
//   }

//   initializationSwiperFn(swiperContainer, swiperOptions);
// }

// function removeEmptyValues(obj) {
//   return Object.entries(obj).reduce((acc, [key, value]) => {
//     if (value === null || value === undefined || value === '') return acc;
//     if (typeof value === 'object') {
//       const newValue = removeEmptyValues(value);
//       if (Object.keys(newValue).length !== 0) {
//         acc[key] = newValue;
//       }
//     } else {
//       acc[key] = value;
//     }
//     return acc;
//   }, {});
// }

// function parseValues(obj) {
//   for (const key in obj) {
//     if (obj.hasOwnProperty(key)) {
//       const value = obj[key];
//       if (typeof value === 'object') {
//         // If the value is an object, recursively call parseValues on it
//         obj[key] = parseValues(value);
//       } else if (!isNaN(value) && typeof value === 'number') {
//         // If the value is already a number, or a boolean, skip to the next iteration
//         continue;
//       } else if (typeof value === 'boolean') {
//         // If the value is already a boolean, skip to the next iteration
//         continue;
//       } else if (value === 'true') {
//         obj[key] = true;
//       } else if (value === 'false') {
//         obj[key] = false;
//       }
//     }
//   }
//   return obj;
// }

// function initializationSwiperFn(swiperContainer, swiperOptions) {

//   // Remove empty values from swiperOptions
//   swiperOptions = removeEmptyValues(swiperOptions);
//   swiperOptions = parseValues(swiperOptions);

//   console.log(swiperOptions);

//   const swiperSlider = new Swiper(swiperContainer, swiperOptions);
//   swiperSlider.update(swiperOptions);
//   const inputGetvDivRemove = swiperContainer.querySelector('.input_get_div');
//   inputGetvDivRemove.remove();
//   console.log(swiperSlider);
// }

// function getBreakpointsConfig(multiResponsiveDiv) {
//   const breakpointsConfig = {};
//   const breakpoint = parseInt(multiResponsiveDiv.dataset.breakpoints);
//   let sliderperviewNum = Number(multiResponsiveDiv.dataset.sliderperview).toFixed(2);
//   breakpointsConfig[breakpoint] = {
//     slidesPerView: Number(sliderperviewNum) || "",
//     spaceBetween: parseInt(multiResponsiveDiv.dataset.spacebetween) || "",
//     direction: multiResponsiveDiv.dataset.direction || "horizontal",
//   };
//   return breakpointsConfig;
// }
