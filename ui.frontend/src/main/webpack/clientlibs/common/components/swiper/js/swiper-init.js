
export function initializeSwiper(swiperContainer) {
  const inputGetDiv = swiperContainer.querySelector('.input_get_div');
  let breakpointmobile = 768; // default value
  if (inputGetDiv && inputGetDiv.dataset.breakpointmobile) {
    breakpointmobile = parseInt(inputGetDiv.dataset.breakpointmobile);
  }
  const multiResponsiveDivs = swiperContainer.querySelectorAll('.multiResponsive');
  const isMobile = window.innerWidth <= breakpointmobile; // Adjust breakpoint as needed

  var dataAttributesObject = { ...inputGetDiv.dataset };

  let swiperContainerClass = swiperContainer.dataset.swipercontainerclass;

  let shouldInitializeOnMobile = dataAttributesObject.ismobilecheck || "";

  let shouldInitializeOnDesktop = dataAttributesObject.isdesktop || "";

  if (shouldInitializeOnMobile == "true" && !isMobile) {
    const prevButton = swiperContainer.querySelector('.swiper-button-prev');
    const nextButton = swiperContainer.querySelector('.swiper-button-next');
    const pagination = swiperContainer.querySelector('.swiper-pagination');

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
    const prevButton = swiperContainer.querySelector('.swiper-button-prev');
    const nextButton = swiperContainer.querySelector('.swiper-button-next');
    const pagination = swiperContainer.querySelector('.swiper-pagination');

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
    slidesPerView: dataAttributesObject.slidesperview == 'auto' ?
     'auto' : Number(dataAttributesObject.slidesperview).toFixed(2) || "",
    spaceBetween: parseInt(dataAttributesObject.spacebetween) || "",
    createElements: true,
    accessibility: {
      accessibility: dataAttributesObject.accessibility || "",
      accessibilityLabel: dataAttributesObject.accessibilitylabel || "",
      accessibilityPrevious: dataAttributesObject.accessibilityprevious || "",
      accessibilityNext: dataAttributesObject.accessibilitynext || "",
      accessibilityPlay: dataAttributesObject.accessibilityplay || "",
      accessibilityPause: dataAttributesObject.accessibilitypause || "",
      accessibilityTablist: dataAttributesObject.accessibilitytablist || "",
      accessibilityAutoItemTitles: dataAttributesObject.accessibilityautoitemtitles || "",
    },
    pagination: {
      el: `.swiper-container .${swiperContainerClass}-pagination`,
      clickable: true,
      dynamicBullets: dataAttributesObject.dynamicbullets == "true" ? true: false,
      
    },
    navigation: {
      nextEl: `.swiper-container .${swiperContainerClass}-next`,
      prevEl: `.swiper-container .${swiperContainerClass}-prev`,
    },

    // navigation: true,
    // createElements: true,
    adaptiveheight: dataAttributesObject.adaptiveheight === 'true',
    autoHeight: dataAttributesObject.autoheight === 'true',
    autoWidth: dataAttributesObject.autoidth === 'true',
    // centeredSlides: dataAttributesObject.centeredslides === 'true',
    centeredSlides: isMobile && dataAttributesObject.centeredslidesmobile ? true : dataAttributesObject.centeredslides === 'true',
    loop: dataAttributesObject.infinite === 'true',
    slideToClickedSlide:dataAttributesObject.slidetoclickslide === 'true',
    watchOverflow:dataAttributesObject.watchoverflow === 'true',
    watchSlidesProgress:dataAttributesObject.watchslidesprogress === 'true',
    updateOnWindowResize:dataAttributesObject.updateonwindowresize === 'true',
    allowTouchMove:dataAttributesObject.allowtouchmove === 'true' ? false : true,
    direction: dataAttributesObject.direction || "horizontal",
    speed: parseInt(dataAttributesObject.speed) || "",
    observer: true,
    observeParents: true,
    breakpoints: {},
    autoplay: {}, // Initialize autoplay object here
    on : {
      touchStart: function (swiper, event) {
        if (event.target.closest('.vjs-control-bar')) {
          swiper.allowTouchMove = false;
        }
      },
      // init: function (swiper) {
      //   let intervalSwiper = setInterval(() => {
      //     let vPlayers = document.querySelector(".video-js");
      //     if (vPlayers) {
      //       this.brightcovePlayers = videojs?.getAllPlayers();
      //       clearInterval(intervalSwiper);
      //     }
      //   }, 1000);
      // },
      // slideChange: function (swiper) {
      //   this.brightcovePlayers?.forEach((player, index) => {
      //     if (index !== swiper.activeIndex) {
      //       player.pause();
      //     }
      //   });
      // },
    },
    infiniteAdditionalSlide: parseInt(dataAttributesObject.infiniteadditionalslide) || "",
    initialSlide: parseInt(dataAttributesObject.initialslide) || "",
    lazy: dataAttributesObject.lazy === 'true',
    grabCursor: dataAttributesObject.disablegrabcursor === 'true' ? false : '',
    mousewheel: dataAttributesObject.disablemousewheel === 'true' ? false : '',
  };

  // Check if autoplay is true and add autoplay configuration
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

  // for handling autofocus slide functionality
  if(dataAttributesObject.autofocusslide=='true')
    {
      swiperOptions.on={
        click(){
          swiperContainer.swiper.slideTo(this.clickedIndex);
        }
      }
    }
   // the end for th autofocus slide functionality
  
  // Add breakpoints from each multiResponsiveDiv
  multiResponsiveDivs?.forEach(multiResponsiveDiv => {
    const breakpointsConfig = getBreakpointsConfig(multiResponsiveDiv);
    Object.assign(swiperOptions.breakpoints, breakpointsConfig);
  });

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
    // 'mousewheelControl': { mousewheel: dataAttributesObject.indicatorshapes === 'mousewheelControl',forceToAxis:dataAttributesObject.forcetoaxis },
    'mousewheelControl': { mousewheel: {enabled: dataAttributesObject.mousewheelenable=='true' ? false : true, forceToAxis: true, releaseOnEdges:true}},
    'historyNavigation': { history: { enabled: dataAttributesObject.enabled, replaceState: dataAttributesObject.replacestatehas, key: dataAttributesObject.key, keepQuery: dataAttributesObject.keepquery, root: dataAttributesObject.root } },
    'Controller': { controller: dataAttributesObject.indicatorshapes === 'Controller' },
  };

  const effectKey = dataAttributesObject.effect;
  const effectKeyMobile = dataAttributesObject.effectmobile;
  const effectOptions = effectMapping[effectKey];
  const effectmobileOptions = effectmobileMapping[effectKeyMobile];
  const navigationKey = dataAttributesObject.indicatorshapes!=="defaultOption"  ?  dataAttributesObject.indicatorshapes : 'mousewheelControl';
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

  if (dataAttributesObject.slideindicator == 'true'){
    let pageIndicator = {
      slideChange : function () {
        // Update slide number when slide changes
        var currentSlide = this.activeIndex + 1;
        var totalSlides = this.slides.length;
        swiperContainer.querySelector('.slide-indicator').innerHTML = "<span class='active-slide-indicator'>"+currentSlide+"</span>" + '/' + "<span class='total-slide-indicator'>"+ totalSlides +"</span>";
      },
       init : function () {
        var currentSlide = this.activeIndex + 1;
        var totalSlides = this.slides.length;
         swiperContainer.querySelector('.slide-indicator').innerHTML =  "<span class='active-slide-indicator'>"+currentSlide+"</span>" + '/' + "<span class='total-slide-indicator'>"+ totalSlides +"</span>";
      }
    };

    Object.assign(swiperOptions.on , pageIndicator);
  }

  initializationSwiperFn(swiperContainer, swiperOptions, inputGetDiv);
  if(dataAttributesObject.pauseonmouseenter=="true")
  {
    // console.log("PauseMouseEnter",swiperContainer);
    
      try {
        swiperContainer.addEventListener('mouseenter', () => {
          swiperContainer.swiper.autoplay.stop(); 
        });
        
        swiperContainer.addEventListener('mouseleave', () => {
          swiperContainer.swiper.autoplay.start();
        });
      } catch (error) {
        
      }
  }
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

function initializationSwiperFn(swiperContainer, swiperOptions, inputGetDiv) {
  var enablePreLoad = inputGetDiv.dataset.enablepreload;
  var disableBtn = inputGetDiv.dataset.disablebtn === "true";
  // Remove empty values from swiperOptions
  swiperOptions = removeEmptyValues(swiperOptions);
  swiperOptions = parseValues(swiperOptions);

  // console.log(swiperOptions);

  const swiperSlider = new Swiper(swiperContainer, swiperOptions);

  try {
    const totalSlides = swiperContainer?.querySelectorAll(".swiper-slide").length || 0;
    const slidesPerView = swiperSlider.params.slidesPerView!=="auto" ? parseFloat(swiperSlider.params.slidesPerView) : swiperSlider.params.slidesPerView;
    let nextBtn = swiperSlider.navigation.nextEl[0] || swiperSlider.navigation.nextEl;
    let prevBtn = swiperSlider.navigation.prevEl[0] || swiperSlider.navigation.prevEl;
    if (disableBtn && totalSlides <= slidesPerView && slidesPerView !== 'auto') {
      nextBtn.style.display = 'none';
      prevBtn.style.display = 'none';
    }
  } catch (error) {
    
  }

  if (enablePreLoad == "true") {
    let noofImagePreload = inputGetDiv?.dataset.noofimagepreload != "" && inputGetDiv?.dataset.noofimagepreload ? parseInt(inputGetDiv?.dataset.noofimagepreload) : 1;
    const preloadNext = (n) => {
      if (!swiperSlider || !swiperSlider.slides) {
        console.error('swiperSlider or swiperSlider.slides is undefined');
        return;
      }
      const slides = swiperSlider.slides;
      if (slides.length == 0) {
        return;
      }
      const endIndex = swiperSlider.activeIndex + n + 1;
      slides
        .slice(swiperSlider.activeIndex, endIndex)
        .forEach(slide => {
          const img = slide.querySelector('img');
          if (img) {
            let srcVal = img.dataset.src || "";
            img.setAttribute("src", srcVal);
            img.removeAttribute("loading");
          } else {
            // console.warn('No <img> element found in the slide:', slide);
            console.warn('No <img> element found in the slide:', slides?slides:""); 
          }
        });
    };

    preloadNext(noofImagePreload);
    swiperSlider.on('slideChange', () => preloadNext(1));

    // Code for pre-loading next 2 slides ends

    // Code for pre-loading prev 2 slides starts

    const preloadPrev = (n) => {
      if (!swiperSlider || !swiperSlider.slides) {
        console.error('swiperSlider or swiperSlider.slides is undefined');
        return;
      }
      const slides = swiperSlider.slides;
      if (slides.length == 0) {
        return;
      }
      const activeIndex = swiperSlider.activeIndex;
      const prevIndex = activeIndex > 0 ? activeIndex - 1 : slides.length - 1;
      const prevSlide = slides[prevIndex];
      const img = prevSlide.querySelector('img');
      if (img) {
        let srcVal = img.dataset.src || "";
        img.setAttribute("src", srcVal);
        img.removeAttribute("loading");
      } else {
        // console.warn('No <img> element found in the slide:', slide);
        console.warn('No <img> element found in the slide:', slides?slides:""); 
      }

    };
    preloadPrev(1);
    swiperSlider.on('slideChange', () => preloadPrev(1));
  } 

  swiperSlider.update(swiperOptions);
  const inputGetvDivRemove = swiperContainer.querySelector('.input_get_div');
  // inputGetvDivRemove.remove();
  // console.log(swiperSlider);

}

function getBreakpointsConfig(multiResponsiveDiv) {
  const breakpointsConfig = {};
  const breakpoint = parseInt(multiResponsiveDiv.dataset.breakpoints);
  breakpointsConfig[breakpoint] = {
    slidesPerView: multiResponsiveDiv.dataset.sliderperview == 'auto' ?
      'auto' : Number(multiResponsiveDiv.dataset.sliderperview).toFixed(2) || "",
    spaceBetween: parseInt(multiResponsiveDiv.dataset.spacebetween) || "",
    direction: multiResponsiveDiv.dataset.direction || "horizontal",
    centeredSlides: multiResponsiveDiv.dataset.centeredSlidemobile === 'true',
    slidesPerGroup: parseInt(multiResponsiveDiv.dataset.slidepergroup) || "",
    // freeMode: multiResponsiveDiv.dataset.freemode === 'true',
    // watchSlidesProgress: multiResponsiveDiv.dataset.watchslidesprogress === 'true',
    // shortSwipes: multiResponsiveDiv.dataset.shortswipes === 'true',
    slidesOffsetAfter: parseInt(multiResponsiveDiv.dataset.offsetafter) || "",
  };

  // For Better Money Choice Banner Swiper Thumbs
  
  if(document.querySelector('.bmc-carousel-section')){
    breakpointsConfig[breakpoint].shortSwipes = multiResponsiveDiv.dataset.shortswipes === 'true',
    breakpointsConfig[breakpoint].freeMode = multiResponsiveDiv.dataset.freemode === 'true',
    breakpointsConfig[breakpoint].watchSlidesProgress = multiResponsiveDiv.dataset.watchslidesprogress === 'true'
  }
  return breakpointsConfig;
}