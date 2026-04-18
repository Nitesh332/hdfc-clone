var nextButton = document.querySelector(".bmcThumbs-next");

var prevButton = document.querySelector(".bmcThumbs-prev");

document.addEventListener("DOMContentLoaded", function () {
  try {
    const swiperContainer = document.querySelector("#bmcCarouselThumbs");

    initializeSwiper(swiperContainer);
  } catch (error) {
    console.log(error);
  }
});

function initializeSwiper(swiperContainer) {
  const inputGetDiv = swiperContainer.querySelector(".input_get_div");

  let breakpointmobile = parseInt(inputGetDiv.dataset.breakpointmobile) || 768;

  const multiResponsiveDivs =
    swiperContainer.querySelectorAll(".multiResponsive");

  const isMobile = window.innerWidth <= breakpointmobile; // Adjust breakpoint as needed

  let dataAttributesObject = { ...inputGetDiv.dataset };

  let shouldInitializeOnMobile = dataAttributesObject.ismobile || "";

  let shouldInitializeOnDesktop = dataAttributesObject.isdesktop || "";

  if (shouldInitializeOnMobile == "true" && !isMobile) {
    const prevButton = prevButton;
    const nextButton = nextButton;
    const pagination = swiperContainer.querySelector(".swiper-pagination");

    if (prevButton) {
      prevButton.style.display = "none";
    }

    if (nextButton) {
      nextButton.style.display = "none";
    }

    if (pagination) {
      pagination.style.display = "none";
    }

    return;
  } else if (shouldInitializeOnDesktop == "true" && isMobile) {
    const prevButton = prevButton;
    const nextButton = nextButton;
    const pagination = swiperContainer.querySelector(".swiper-pagination");

    if (prevButton) {
      prevButton.style.display = "none";
    }

    if (nextButton) {
      nextButton.style.display = "none";
    }

    if (pagination) {
      pagination.style.display = "none";
    }

    return;
  }

  console.log("dataAttributesObject", dataAttributesObject);
  console.log("swiperContainer", swiperContainer);
  console.log("responsive", multiResponsiveDivs);

  let bmcCarouselThumbsOptions = {
    slidesPerView: Number(dataAttributesObject.slidesperview).toFixed(2) || "",
    centeredSlides: dataAttributesObject.centeredslides === 'true',
    spaceBetween: parseInt(dataAttributesObject.spacebetween) || "",
    loop: dataAttributesObject.infinite === 'true',
    rotate: true,
    allowTouchMove: false,
    slideThumbActiveClass: "swiper-slide-active",
    a11y: {
      enabled: false,
    },
    navigation: {
      nextEl: ".bmcThumbs-next",
      prevEl: ".bmcThumbs-prev",
    },
    breakpoints: {},

    // breakpoints: {
    //   320: {
    //     spaceBetween: 8,
    //   },
    //   769: {
    //     spaceBetween: 16,
    //   },
    //   991: {
    //     spaceBetween: -16,
    //   },
    // },
    on: {
      beforeInit: function () {
        var swiperContainer = document.querySelector("#bmcCarouselThumbs");
        var swiperWrapper = swiperContainer.querySelector(".swiper-wrapper");
        var swiperSlides = swiperContainer.querySelectorAll(".swiper-slide");

        // Check if the length of swiper slides is less than or equal to 3
        if (swiperSlides.length <= 3) {
          // Clone all existing swiper slides
          swiperSlides.forEach(function (slide) {
            var cloneSlide = slide.cloneNode(true);
            swiperWrapper.appendChild(cloneSlide);
          });
        }
      },
      click: function (event) {
        // bmcCarouselThumbs.slideTo(this.clickedIndex);
        var clickedSlideIndex = this.clickedIndex;
        var activeSlideIndex = this.activeIndex;

        if (clickedSlideIndex > activeSlideIndex) {
          // Clicked on next slide
          nextButton.click();
        } else if (clickedSlideIndex < activeSlideIndex) {
          // Clicked on previous slide
          prevButton.click();
        }
      },
    },
  };

  // Check if autoplay is true and add autoplay configuration
  if (dataAttributesObject.autoplay === "true") {
    bmcCarouselThumbsOptions.autoplay = {
      delay: parseInt(dataAttributesObject.delay) || "",
      disableOnInteraction: dataAttributesObject.disableoninteraction,
      pauseOnMouseEnter: dataAttributesObject.pauseonmouseenter,
      reverseDirection: dataAttributesObject.reversedirection,
      stopOnLastSlide: dataAttributesObject.stoponlastslide,
      waitForTransition: dataAttributesObject.waitfortransition,
    };
  }

  const effectMapping = {
    fadeEffect: {
      effect: "fade",
      fadeEffect: {
        crossFade: dataAttributesObject.crossfade || "",
      },
    },
    cubeEffect: {
      effect: "cube",
      cubeEffect: {
        slideShadows: dataAttributesObject.slideshadowscube || "",
        shadow: dataAttributesObject.shadow || "",
        shadowOffset: dataAttributesObject.shadowoffsetcube || "",
        shadowScale: dataAttributesObject.shadowscal || "",
      },
    },
    cardEffect: {
      effect: "cards",
      grabCursor: true,
      rotate: dataAttributesObject.rotatecard || "",
      slideShadows: dataAttributesObject.slideshadowscard || "",
      perSlideOffset: dataAttributesObject.perslideoffset || "",
      perSlideRotate: dataAttributesObject.persliderotate || "",
    },
    creativeEffect: {
      grabCursor: true,
      effect: "creative",
      creativeEffect: {
        limitProgress: dataAttributesObject.limitprogress || "",
        perspective: dataAttributesObject.perspective || "",
        prev: {
          translate: ["20%", 0, -1],
          shadow: true,
        },
        next: {
          translate: ["100%", 0, 0],
        },
        progressMultiplier: dataAttributesObject.progressmultiplier || "",
        shadowPerProgress: dataAttributesObject.shadowperprogress || "",
      },
    },
    flipEffect: {
      effect: "flip",
      flipEffect: {
        slideShadows: dataAttributesObject.slideshadowsflip || "",
        limitRotation: dataAttributesObject.limitrotation || "",
      },
    },
    coverEffect: {
      effect: "coverflow",
      coverflowEffect: {
        rotate: parseInt(dataAttributesObject.rotatecover) || "",
        stretch: parseInt(dataAttributesObject.stretch) || "",
        depth: parseInt(dataAttributesObject.depth) || "",
        modifier: parseInt(dataAttributesObject.modifier) || "",
        slideShadows: dataAttributesObject.slideshadowscover
          ? JSON.parse(dataAttributesObject.slideshadowscover)
          : "",
      },
    },
  };

  const effectmobileMapping = {
    fadeEffectMobile: {
      effect: "fade",
      fadeEffect: {
        crossFade: dataAttributesObject.crossfademobile,
      },
    },
    cubeEffectMobile: {
      effect: "cube",
      cubeEffect: {
        slideShadows: dataAttributesObject.slideshadowssubemobile,
        shadow: dataAttributesObject.shadowmobile,
        shadowOffset: dataAttributesObject.shadowoffsetsubemobile,
        shadowScale: dataAttributesObject.shadowscalemobile,
      },
    },
    cardEffectMobile: {
      slidesPerView: dataAttributesObject.slidesPerViewCardMobile
        ? Number(dataAttributesObject.slidesPerViewCardMobile)
        : 1,
      effect: "cards",
      cardsEffect: {
        rotate: dataAttributesObject.rotatecardmobile === "true" ? true : false,
        slideShadows:
          dataAttributesObject.slideshadowscardmobile === "true" ? true : false,
        perSlideOffset:
          parseInt(dataAttributesObject.perslideoffsetmobile) || "",
        perSlideRotate:
          parseInt(dataAttributesObject.persliderotatemobile) || "",
        grabCursor: true,
      },
    },
    creativeEffectMobile: {
      grabCursor: true,
      effect: "creative",
      creativeEffect: {
        limitProgress: dataAttributesObject.limitprogressmobile || "",
        perspective: dataAttributesObject.perspectivemobile || "",
        prev: {
          translate: ["20%", 0, -1],
          shadow: true,
        },
        next: {
          translate: ["100%", 0, 0],
        },
        progressMultiplier: dataAttributesObject.progressmultipliermobile || "",
        shadowPerProgress: dataAttributesObject.shadowperprogressmobile || "",
      },
    },
    flipEffectMobile: {
      effect: "flip",
      flipEffect: {
        slideShadows: dataAttributesObject.slideshadowsflipmobile || "",
        limitRotation: dataAttributesObject.limitrotationmobile || "",
      },
    },
    coverEffectMobile: {
      effect: "coverflow",
      coverflowEffect: {
        rotate: parseInt(dataAttributesObject.rotatecovermobile) || "",
        stretch: parseInt(dataAttributesObject.stretchmobile) || "",
        depth: parseInt(dataAttributesObject.depthmobile) || "",
        modifier: parseInt(dataAttributesObject.modifiermobile) || "",
        slideShadows: dataAttributesObject.slideshadowscovermobile
          ? JSON.parse(dataAttributesObject.slideshadowscovermobile)
          : "",
      },
    },
  };

  const navigationMapping = {
    hashNavigation: {
      hashNavigation: {
        replaceState: dataAttributesObject.replacestatehas,
        watchState: dataAttributesObject.watchstate,
      },
    },
    mousewheelControl: {
      mousewheel: dataAttributesObject.indicatorshapes === "mousewheelControl",
    },
    historyNavigation: {
      history: {
        enabled: dataAttributesObject.enabled,
        replaceState: dataAttributesObject.replacestatehas,
        key: dataAttributesObject.key,
        keepQuery: dataAttributesObject.keepquery,
        root: dataAttributesObject.root,
      },
    },
    Controller: {
      controller: dataAttributesObject.indicatorshapes === "Controller",
    },
  };

  const effectKey = dataAttributesObject.effect;
  const effectKeyMobile = dataAttributesObject.effectmobile;
  const effectOptions = effectMapping[effectKey];
  const effectmobileOptions = effectmobileMapping[effectKeyMobile];
  const navigationKey = dataAttributesObject.indicatorshapes;
  const navigationOptions = navigationMapping[navigationKey];

  if (isMobile) {
    if (effectmobileOptions) {
      bmcCarouselThumbsOptions.effect = effectmobileOptions.effect;
      Object.assign(bmcCarouselThumbsOptions, effectmobileOptions);
    }
    if (inputGetDiv.dataset.infinitedifferenteffect) {
      bmcCarouselThumbsOptions.loop = true;
    }
  } else {
    if (effectOptions) {
      bmcCarouselThumbsOptions.effect = effectOptions.effect;
      Object.assign(bmcCarouselThumbsOptions, effectOptions);
      // Set slidesPerView to 1 if an effect is selected
      // bmcCarouselThumbsOptions.slidesPerView = 1;
    }
  }

  if (navigationOptions) {
    Object.assign(bmcCarouselThumbsOptions, navigationOptions);
  }

  // Add breakpoints from each multiResponsiveDiv
  multiResponsiveDivs?.forEach((multiResponsiveDiv) => {
    const breakpointsConfig = getBreakpointsConfig(multiResponsiveDiv);
    Object.assign(bmcCarouselThumbsOptions.breakpoints, breakpointsConfig);
  });

  initializationSwiperFn(
    swiperContainer,
    bmcCarouselThumbsOptions,
    nextButton,
    prevButton
  );
}

function initializationSwiperFn(
  swiperContainer,
  bmcCarouselThumbsOptions,
  nextButton,
  prevButton
) {
  // Remove empty values from bmcCarouselThumbsOptions
  bmcCarouselThumbsOptions = removeEmptyValues(bmcCarouselThumbsOptions);
  bmcCarouselThumbsOptions = parseValues(bmcCarouselThumbsOptions);

  console.log("bmcCarosulseThumb", bmcCarouselThumbsOptions);

  var bmcCarouselThumbs = new Swiper(swiperContainer, bmcCarouselThumbsOptions);

  var bmcCarouselOptions = {
    // Optional parameters
    loop: true,
    // effect: "fade",
    thumbs: {
      swiper: bmcCarouselThumbs,
    },

    on: {
      beforeInit: function () {
        var bmcCarouselSlide = document.querySelector("#bmcCarousel");
        var swiperSlides = bmcCarouselSlide.querySelectorAll(".swiper-slide");

        // Check if the length of swiper slides is less than or equal to 3
        if (swiperSlides.length <= 3) {
          // Clone all 3 swiper slides and append them after the 3rd one
          for (var i = 0; i < 3; i++) {
            var cloneSlide = swiperSlides[i % 3].cloneNode(true);
            bmcCarouselSlide
              .querySelector(".swiper-wrapper")
              .appendChild(cloneSlide);
          }
        }
      },

      activeIndexChange: function (event) {
        // bmcCarouselThumbs.slideTo(this.clickedIndex);
        var previousSlideIndex = this.previousIndex;
        var activeSlideIndex = this.activeIndex;

        if (previousSlideIndex < activeSlideIndex) {
          // debugger
          setTimeout(() => {
            nextButton.click();
          }, 100);
        } else if (previousSlideIndex > activeSlideIndex) {
          // Clicked on previous slide
          setTimeout(() => {
            prevButton.click();
          }, 100);
        }
      },
    },
  };

  console.log("bmcCarouselOptions", bmcCarouselOptions);

  const bmcCarousel = new Swiper("#bmcCarousel", bmcCarouselOptions);
}

function getBreakpointsConfig(multiResponsiveDiv) {
  const breakpointsConfig = {};
  const breakpoint = parseInt(multiResponsiveDiv.dataset.breakpoints);
  breakpointsConfig[breakpoint] = {
    slidesPerView:
      Number(multiResponsiveDiv.dataset.sliderperview).toFixed(2) || "",
    spaceBetween: parseInt(multiResponsiveDiv.dataset.spacebetween) || "",
    direction: multiResponsiveDiv.dataset.direction || "horizontal",
  };
  return breakpointsConfig;
}

function removeEmptyValues(obj) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (value === null || value === undefined || value === "") return acc;
    if (typeof value === "object") {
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
      if (typeof value === "object") {
        // If the value is an object, recursively call parseValues on it
        obj[key] = parseValues(value);
      } else if (!isNaN(value) && typeof value === "number") {
        // If the value is already a number, or a boolean, skip to the next iteration
        continue;
      } else if (typeof value === "boolean") {
        // If the value is already a boolean, skip to the next iteration
        continue;
      } else if (value === "true") {
        obj[key] = true;
      } else if (value === "false") {
        obj[key] = false;
      }
    }
  }
  return obj;
}


// OLD CODE

// var nextButton = document.querySelector('.bmcThumbs-next');

// var prevButton = document.querySelector('.bmcThumbs-prev');

// document.addEventListener("DOMContentLoaded", function () {
//   try {
//     const swiperContainer = document.querySelector('#bmcCarouselThumbs');

//     initializeSwiper(swiperContainer);

//   } catch (error) {
//     console.log(error);
//   }
// });

// function initializeSwiper(swiperContainer) {
//   const inputGetDiv = swiperContainer.querySelector('.input_get_div');

//   let breakpointmobile = parseInt(inputGetDiv.dataset.breakpointmobile) || 768;

//   const multiResponsiveDivs = swiperContainer.querySelectorAll('.multiResponsive');

//   const isMobile = window.innerWidth <= breakpointmobile; // Adjust breakpoint as needed

//   let dataAttributesObject = { ...inputGetDiv.dataset };

//   let shouldInitializeOnMobile = dataAttributesObject.ismobile || "";

//   let shouldInitializeOnDesktop = dataAttributesObject.isdesktop || "";

//   if (shouldInitializeOnMobile == "true" && !isMobile) {
//     const prevButton = prevButton;
//     const nextButton = nextButton;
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
//     const prevButton = prevButton;
//     const nextButton = nextButton;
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

//   let swiperOptions = {
//     slidesPerView: Number(dataAttributesObject.slidesperview).toFixed(2) || "",
//     // Number(dataAttributesObject.slidesperview).toFixed(2) || "",
//     spaceBetween: parseInt(dataAttributesObject.spacebetween) || "",
//     // createElements: true,
//     // pagination: {
//     //   el: '.swiper-pagination',
//     //   clickable: true,
//     // },
//     navigation: {
//       nextEl: '.bmcThumbs-next',
//       prevEl: 'bmcThumbs-prev',
//     },
//     // direction: "horizontal",
//     centeredSlides: dataAttributesObject.centeredslides === 'true',
//     speed: parseInt(dataAttributesObject.speed) || "",
//     // observer: true,
//     loop : dataAttributesObject.infinite === 'true' ,
//     speed: parseInt(dataAttributesObject.speed) || "",
//     // observeParents: true,
//     // breakpoints: {},
//     // autoplay: {}, // Initialize autoplay object here
//     // on: {},
//     // thumbs: {},
//     rotate: true,
//     allowTouchMove: false,
//     slideThumbActiveClass: 'swiper-slide-active',
//     a11y: {
//       enabled: false,
//     },
//     on: {
//       beforeInit: function () {
//         var swiperContainer = document.querySelector("#bmcCarouselThumbs");
//         var swiperWrapper = swiperContainer.querySelector(".swiper-wrapper");
//         var swiperSlides = swiperContainer.querySelectorAll(".swiper-slide");
  
//         // Check if the length of swiper slides is less than or equal to 3
//         if (swiperSlides.length <= 3) {
//           // Clone all existing swiper slides
//           swiperSlides.forEach(function (slide) {
//             var cloneSlide = slide.cloneNode(true);
//             swiperWrapper.appendChild(cloneSlide);
//           });
//         }
//       },
//       click: function (event) {
//         // bmcCarouselThumbs.slideTo(this.clickedIndex);
//         var clickedSlideIndex = this.clickedIndex;
//         var activeSlideIndex = this.activeIndex;


//         if (clickedSlideIndex > activeSlideIndex) {
//           // Clicked on next slide
//           nextButton.click();
//         } else if (clickedSlideIndex < activeSlideIndex) {
//           // Clicked on previous slide
//           prevButton.click();
//         }
//       },
//     }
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
//     if (inputGetDiv.dataset.infinitedifferenteffect) {
//       swiperOptions.loop = true;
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

//   // Add breakpoints from each multiResponsiveDiv
//   multiResponsiveDivs?.forEach(multiResponsiveDiv => {
//     const breakpointsConfig = getBreakpointsConfig(multiResponsiveDiv);
//     Object.assign(swiperOptions.breakpoints, breakpointsConfig);
//   });

//   initializationSwiperFn(swiperContainer, swiperOptions, nextButton, prevButton);
// }

// function initializationSwiperFn(swiperContainer, swiperOptions, nextButton, prevButton) {
//   // Remove empty values from swiperOptions
//   swiperOptions = removeEmptyValues(swiperOptions);
//   swiperOptions = parseValues(swiperOptions);

//   console.log("option 1" ,swiperOptions);

//   const swiperSlider = new Swiper(swiperContainer, swiperOptions);

//   swiperSlider.update(swiperOptions);
//   swiperContainer.querySelector('.input_get_div').remove();
//   swiperContainer.querySelectorAll('.multiResponsive').forEach(function (element) {
//     element.remove();
//   });
//   console.log("swiper " , swiperSlider);

//   let swiperOptionsThumb = {
//     loop: true,
//     // effect: 'fade',
//     thumbs: {
//       swiper: swiperSlider,
//     },

//     navigation: {
//       nextEl: nextButton,
//       prevEl: prevButton,
//     },

//     on: {
//       beforeInit: function () {
//         var bmcCarouselSlide = document.querySelector("#bmcCarousel");
//         var swiperSlides = bmcCarouselSlide.querySelectorAll(".swiper-slide");
  
//         // Check if the length of swiper slides is less than or equal to 3
//         if (swiperSlides.length <= 3) {
//           // Clone all 3 swiper slides and append them after the 3rd one
//           for (var i = 0; i < 3; i++) {
//             var cloneSlide = swiperSlides[i % 3].cloneNode(true);
//             bmcCarouselSlide
//               .querySelector(".swiper-wrapper")
//               .appendChild(cloneSlide);
//           }
//         }
//       },
//       activeIndexChange: function (event) {
//         // bmcCarouselThumbs.slideTo(this.clickedIndex);
//         var previousSlideIndex = this.previousIndex;
//         var activeSlideIndex = this.activeIndex;


//         if (previousSlideIndex < activeSlideIndex) {
//           setTimeout(() => {
//             nextButton.click();
//           }, 100);

//         } else if (previousSlideIndex > activeSlideIndex) {
//           // Clicked on previous slide
//           setTimeout(() => {
//             prevButton.click();
//           }, 100);

//         }
//       },
//     },
//   }

//   console.log('swiperOptionThumb 1', swiperOptionsThumb);

//   var swipers = new Swiper('#bmcCarousel', swiperOptionsThumb);

//   console.log('swiper 2',swipers);
// }

// function getBreakpointsConfig(multiResponsiveDiv) {
//   const breakpointsConfig = {};
//   const breakpoint = parseInt(multiResponsiveDiv.dataset.breakpoints);
//   breakpointsConfig[breakpoint] = {
//     slidesPerView: Number(multiResponsiveDiv.dataset.sliderperview).toFixed(2) || "",
//     spaceBetween: parseInt(multiResponsiveDiv.dataset.spacebetween) || "",
//     direction: multiResponsiveDiv.dataset.direction || "horizontal",
//   };
//   return breakpointsConfig;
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

// OLD CODE