// Execute the function to initialize Swiper on load and resize
window.addEventListener("load", initializeSwiper);
window.addEventListener("resize", initializeSwiper);

function initializeSwiper() {
  var winWidth = window.innerWidth || document.documentElement.clientWidth;

  if (winWidth < 992) {
    var swiper = new Swiper(".growing-with-trust .growing-with-trust-wrapper", {
      slidesPerView: 2,
      spaceBetween: 40,
      loop: false,
      initialSlide: 0,
      effect: "slide",
      slidesOffsetBefore: 0,
      touchMoveStopPropagation: true,
      pagination: {
        el: ".growtrust-pagination",
        clickable: true,
      },
      breakpoints: {
        320: {
          spaceBetween: 20,
        },
        767: {
          spaceBetween: 30,
        },
      },
    });
  }
}

export function handleScrollAnimation(selector, addClasses) {
  var elements = document.querySelectorAll(selector);
  window.addEventListener("scroll", function () {
    elements.forEach(function (element) {
      var bounding = element.getBoundingClientRect(),
        windowHeight =
          window.innerHeight || document.documentElement.clientHeight;
      if (bounding.top <= windowHeight && bounding.bottom >= 0) {
        element.classList.add(addClasses);
      }
    });
  });
}
try {
  handleScrollAnimation(".hbt-arrow", "active");
} catch (error) {
  
}
// document.addEventListener("DOMContentLoaded", function () {
// });
