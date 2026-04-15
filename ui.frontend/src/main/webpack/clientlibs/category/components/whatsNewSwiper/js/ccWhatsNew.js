
window.addEventListener('scroll', function () {
  try {

      addManualAnimation(document.querySelector('.cc-whatsnew-slider .swiper-wrapper'),
        ".teaser", 1093, 615);
      addManualAnimation(document.querySelector('.cc-whatsnew-slider .swiper-wrapper'),
      ".teaser", 1280, 800);
      addManualAnimation(document.querySelector('.service-right-wrap'),
      ".cmp-image", 1093, 615);
      addManualAnimation(document.querySelector('.cc-whatsnew-slider'),
      ".swiper-button-prev", 1093, 615);
      addManualAnimation(document.querySelector('.cc-whatsnew-slider'),
      ".swiper-button-next", 1093, 615);
  
  } catch (e) {

  }
});

export function addManualAnimation(element, innerElement, width, height) {
  try {
    if (element && !element.classList.contains("animated")) {

      if (innerElement) {
        var position = element.querySelector(innerElement).getBoundingClientRect();
      } else {
        var position = element.getBoundingClientRect();
      }

      if (position.top < window.innerHeight && position.bottom >= 0) {
        if (width && height) {
          if (screen.width == width && screen.height == height) {

            element.querySelectorAll("[data-aos]").forEach(function (item) {
              if (!item.classList.contains("aos-animate")) {
                setTimeout(() => {
                  item.classList.add("aos-animate");
                }, item.dataset.aosDuration);
              }
            });

            element.classList.add("animated");
          }
        } else if(width && !height) {
          if (width >= screen.width) {

            element.querySelectorAll("[data-aos]").forEach(function (item) {
              if (!item.classList.contains("aos-animate")) {
                setTimeout(() => {
                  item.classList.add("aos-animate");
                }, item.dataset.aosDuration);
              }
            });

            element.classList.add("animated");
          }
        } else {
          element.querySelectorAll("[data-aos]").forEach(function (item) {
            if (!item.classList.contains("aos-animate")) {
              setTimeout(() => {
                item.classList.add("aos-animate");
              }, item.dataset.aosDuration);
            }
          });

          element.classList.add("animated");
        }
      }
    }
  } catch (e) {
  }
}
