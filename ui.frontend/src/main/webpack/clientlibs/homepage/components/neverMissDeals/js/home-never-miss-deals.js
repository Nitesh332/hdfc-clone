document.addEventListener("DOMContentLoaded", function () {
  // neverMissSlider();
  // nms_tabslider();
  // scrollTabs();
  try {


    // Initial check on page load
    checkSlider();

  } catch (error) {
    console.log(error);
  }
});

function initializeSwiper(swiperContainer) {
  const inputGetDiv = swiperContainer.querySelector('[jsname="offerTabSwiperList"]');

  let breakpointmobile = parseInt(inputGetDiv.dataset.breakpointmobile) || 768;
  
  const multiResponsiveDivs = swiperContainer.querySelectorAll('[jsname="multiResponsive"]');
  
  const isMobile = window.innerWidth <= breakpointmobile; // Adjust breakpoint as needed

  let dataAttributesObject = { ...inputGetDiv.dataset };

  let shouldInitializeOnMobile = dataAttributesObject.ismobile || "";

  let shouldInitializeOnDesktop = dataAttributesObject.isdesktop || "";

  if (shouldInitializeOnMobile == "true" && !isMobile) {
    const prevButton = document.querySelector('.offerstab .nms-swiper-prev');
    const nextButton = document.querySelector('.offerstab .nms-swiper-next');
    const pagination = swiperContainer.querySelector('.nms-tabList-swiper-pagination');

    if (prevButton) {
      prevButton.style.display = 'none';
    }

    if (nextButton) {
      nextButton.style.display = 'none';
    }

    if (pagination) {
      pagination.style.display = 'none';
    }

    return;
  } else if (shouldInitializeOnDesktop == "true" && isMobile) {
    const prevButton = document.querySelector('.offerstab .nms-swiper-prev');
    const nextButton = document.querySelector('.offerstab .nms-swiper-next');
    const pagination = swiperContainer.querySelector('.nms-tabList-swiper-pagination');

    if (prevButton) {
      prevButton.style.display = 'none';
    }

    if (nextButton) {
      nextButton.style.display = 'none';
    }

    if (pagination) {
      pagination.style.display = 'none';
    }

    return;
  }


  let swiperOptions = {
    slidesPerView: Number(dataAttributesObject.slidesperview).toFixed(2) || "",
    // Number(dataAttributesObject.slidesperview).toFixed(2) || "",
    spaceBetween: parseInt(dataAttributesObject.spacebetween) || "",
    createElements: true,
    pagination: {
      el: '.nms-tabList-swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.offerstab .nms-swiper-next',
      prevEl: '.offerstab .nms-swiper-prev',
    },
    direction: "horizontal",
    loop: dataAttributesObject.infinite === 'true',
    speed: parseInt(dataAttributesObject.speed) || "",
    observer: true,
    observeParents: true,
    breakpoints: {},
    autoplay: {} // Initialize autoplay object here
  };

   if (dataAttributesObject.autoplay === 'true') {
      swiperOptions.autoplay = {
        delay: parseInt(dataAttributesObject.delay) || "",
        disableOnInteraction: dataAttributesObject.disableoninteraction,
        pauseOnMouseEnter: dataAttributesObject.pauseonmouseenter,
        reverseDirection: dataAttributesObject.reversedirection,
        stopOnLastSlide: dataAttributesObject.stoponlastslide,
        waitForTransition: dataAttributesObject.waitfortransition,
      };
    }


  const effectMapping = {
    'fadeEffect':
    {
      effect: 'fade',
      fadeEffect: {
        crossFade: dataAttributesObject.crossfade || "",
      }
    },
    'cubeEffect': {
      effect: 'cube',
      cubeEffect: {
        slideShadows: dataAttributesObject.slideshadowscube || "",
        shadow: dataAttributesObject.shadow || "",
        shadowOffset: dataAttributesObject.shadowoffsetcube || "",
        shadowScale: dataAttributesObject.shadowscal || "",
      }
    },
    'cardEffect': {
      effect: "cards",
      grabCursor: true,
      rotate: dataAttributesObject.rotatecard || "",
      slideShadows: dataAttributesObject.slideshadowscard || "",
      perSlideOffset: dataAttributesObject.perslideoffset || "",
      perSlideRotate: dataAttributesObject.persliderotate || "",
    },
    'creativeEffect': {
      grabCursor: true,
      effect: 'creative',
      creativeEffect: {
        limitProgress: dataAttributesObject.limitprogress || "",
        perspective: dataAttributesObject.perspective || "",
        prev: {
          translate: ['20%', 0, -1],
          shadow: true
        }, next: {
          translate: ['100%', 0, 0]
        },
        progressMultiplier: dataAttributesObject.progressmultiplier || "",
        shadowPerProgress: dataAttributesObject.shadowperprogress || "",
      }
    },
    'flipEffect': {
      effect: 'flip',
      flipEffect: {
        slideShadows: dataAttributesObject.slideshadowsflip || "",
        limitRotation: dataAttributesObject.limitrotation || "",
      }
    },
    'coverEffect': {
      effect: 'coverflow',
      coverflowEffect: {
        rotate: parseInt(dataAttributesObject.rotatecover) || "",
        stretch: parseInt(dataAttributesObject.stretch) || "",
        depth: parseInt(dataAttributesObject.depth) || "",
        modifier: parseInt(dataAttributesObject.modifier) || "",
        slideShadows: dataAttributesObject.slideshadowscover ? JSON.parse(dataAttributesObject.slideshadowscover) : ""
      }
    }
  };

  const effectmobileMapping = {
    'fadeEffectMobile':
    {
      effect: 'fade',
      fadeEffect: {
        crossFade: dataAttributesObject.crossfademobile
      }
    },
    'cubeEffectMobile': {
      effect: 'cube',
      cubeEffect: {
        slideShadows: dataAttributesObject.slideshadowssubemobile,
        shadow: dataAttributesObject.shadowmobile,
        shadowOffset: dataAttributesObject.shadowoffsetsubemobile,
        shadowScale: dataAttributesObject.shadowscalemobile
      }
    },
    'cardEffectMobile': {
      slidesPerView: dataAttributesObject.slidesPerViewCardMobile ? Number(dataAttributesObject.slidesPerViewCardMobile) : 1,
      effect: "cards",
      cardsEffect: {
        rotate: dataAttributesObject.rotatecardmobile === 'true' ? true : false,
        slideShadows: dataAttributesObject.slideshadowscardmobile === 'true' ? true : false,
        perSlideOffset: parseInt(dataAttributesObject.perslideoffsetmobile) || "",
        perSlideRotate: parseInt(dataAttributesObject.persliderotatemobile) || "",
        grabCursor: true,
      }
    },
    'creativeEffectMobile': {
      grabCursor: true,
      effect: 'creative',
      creativeEffect: {
        limitProgress: dataAttributesObject.limitprogressmobile || "",
        perspective: dataAttributesObject.perspectivemobile || "",
        prev: {
          translate: ['20%', 0, -1],
          shadow: true
        }, next: {
          translate: ['100%', 0, 0]
        },
        progressMultiplier: dataAttributesObject.progressmultipliermobile || "",
        shadowPerProgress: dataAttributesObject.shadowperprogressmobile || "",
      }
    },
    'flipEffectMobile': {
      effect: 'flip',
      flipEffect: {
        slideShadows: dataAttributesObject.slideshadowsflipmobile || "",
        limitRotation: dataAttributesObject.limitrotationmobile || "",
      }
    },
    'coverEffectMobile': {
      effect: 'coverflow',
      coverflowEffect: {
        rotate: parseInt(dataAttributesObject.rotatecovermobile) || "",
        stretch: parseInt(dataAttributesObject.stretchmobile) || "",
        depth: parseInt(dataAttributesObject.depthmobile) || "",
        modifier: parseInt(dataAttributesObject.modifiermobile) || "",
        slideShadows: dataAttributesObject.slideshadowscovermobile ? JSON.parse(dataAttributesObject.slideshadowscovermobile) : ""
      }
    }
  };

  const navigationMapping = {
    'hashNavigation': { hashNavigation: { replaceState: dataAttributesObject.replacestatehas, watchState: dataAttributesObject.watchstate } },
    'mousewheelControl': { mousewheel: dataAttributesObject.indicatorshapes === 'mousewheelControl' },
    'historyNavigation': { history: { enabled: dataAttributesObject.enabled, replaceState: dataAttributesObject.replacestatehas, key: dataAttributesObject.key, keepQuery: dataAttributesObject.keepquery, root: dataAttributesObject.root } },
    'Controller': { controller: dataAttributesObject.indicatorshapes === 'Controller' },
  };

  const effectKey = dataAttributesObject.effect;
  const effectKeyMobile = dataAttributesObject.effectmobile;
  const effectOptions = effectMapping[effectKey];
  const effectmobileOptions = effectmobileMapping[effectKeyMobile];
  const navigationKey = dataAttributesObject.indicatorshapes;
  const navigationOptions = navigationMapping[navigationKey];

  if (isMobile) {
    if (effectmobileOptions) {
      swiperOptions.effect = effectmobileOptions.effect;
      Object.assign(swiperOptions, effectmobileOptions);
    }
    if (inputGetDiv.dataset.infinitedifferenteffect) {
      swiperOptions.loop = true;
    }
  } else {
    if (effectOptions) {
      swiperOptions.effect = effectOptions.effect;
      Object.assign(swiperOptions, effectOptions);
      // Set slidesPerView to 1 if an effect is selected
      // swiperOptions.slidesPerView = 1;
    }
  }

  if (navigationOptions) {
    Object.assign(swiperOptions, navigationOptions);
  }

  // Add breakpoints from each multiResponsiveDiv
  multiResponsiveDivs?.forEach(multiResponsiveDiv => {
    const breakpointsConfig = getBreakpointsConfig(multiResponsiveDiv);
    Object.assign(swiperOptions.breakpoints, breakpointsConfig);
  });

  initializationSwiperFn(swiperContainer, swiperOptions);
}

// function neverMissSlider(tabSlider = ".all-offers") {
//   var winWidth = window.innerWidth || document.documentElement.clientWidth;
//   if (winWidth < 991) {
//     var swiper = new Swiper(tabSlider, {
//       slidesPerView: 2,
//       spaceBetween: 40,
//       loop: false,
//       autoplay: false,
//       initialSlide: 0,
//       effect: "slide",
//       slidesOffsetBefore: 0,
//       pagination: {
//         el: ".swiper-pagination",
//         clickable: true,
//       },
//       breakpoints: {
//         320: {
//           spaceBetween: 20,
//           slidesPerView: 1,
//         },
//         480: {
//           spaceBetween: 20,
//           slidesPerView: 1.5,
//         },
//         768: {
//           spaceBetween: 20,
//           slidesPerView: 2,
//         },
//         991: {
//           spaceBetween: 30,
//         },
//       },
//     });
//   }
// }

function getBreakpointsConfig(multiResponsiveDiv) {
  const breakpointsConfig = {};
  const breakpoint = parseInt(multiResponsiveDiv.dataset.breakpoints);
  breakpointsConfig[breakpoint] = {
    slidesPerView: Number(multiResponsiveDiv.dataset.sliderperview).toFixed(2) || "",
    spaceBetween: parseInt(multiResponsiveDiv.dataset.spacebetween) || "",
    direction: multiResponsiveDiv.dataset.direction || "horizontal",
  };
  return breakpointsConfig;
}

function removeEmptyValues(obj) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (value === null || value === undefined || value === '') return acc;
    if (typeof value === 'object') {
      const newValue = removeEmptyValues(value);
      if (Object.keys(newValue).length !== 0) {
        acc[key] = newValue;
      }
    } else {
      acc[key] = value;
    }
    return acc;
  }, {});
}

function parseValues(obj) {
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];
      if (typeof value === 'object') {
        // If the value is an object, recursively call parseValues on it
        obj[key] = parseValues(value);
      } else if (!isNaN(value) && typeof value === 'number') {
        // If the value is already a number, or a boolean, skip to the next iteration
        continue;
      } else if (typeof value === 'boolean') {
        // If the value is already a boolean, skip to the next iteration
        continue;
      } else if (value === 'true') {
        obj[key] = true;
      } else if (value === 'false') {
        obj[key] = false;
      }
    }
  }
  return obj;
}

function initializationSwiperFn(swiperContainer, swiperOptions) {

  // Remove empty values from swiperOptions
  swiperOptions = removeEmptyValues(swiperOptions);
  swiperOptions = parseValues(swiperOptions);

  console.log(swiperOptions);

  const swiperSlider = new Swiper(swiperContainer, swiperOptions);
  swiperSlider.update(swiperOptions);
  swiperContainer.querySelector('[jsname="offerTabSwiperList"]').remove();
  swiperContainer.querySelectorAll('[jsname="multiResponsive"]').forEach(function (element) {
    element.remove();
  });
  console.log(swiperSlider);
}

// Function to check viewport width and initialize/destroy slider
function checkSlider() {
  if (window.innerWidth > 991) {
    const swiperContainer = document.querySelector('.nms-tab_slider');

    initializeSwiper(swiperContainer);
  } 
}



window.addEventListener("load", function () {
  var tabitem = document.querySelectorAll(".neverMiss-tablist .neverMiss-tabs");
  tabitem.forEach((e) => {
    var result = e.setAttribute("role", "tab");
  });
  var itemname = document.querySelectorAll(
    ".neverMiss-tablist .neverMiss-tabs"
  );
  itemname.forEach((e) => {
    var result1 = e.querySelectorAll(".deal-tab-title");
    result1.forEach((a) => {
      var sepvalue = a.innerText;
      var parentele = a.parentNode;
      parentele.setAttribute("aria-label", sepvalue);
    });
  });
});
