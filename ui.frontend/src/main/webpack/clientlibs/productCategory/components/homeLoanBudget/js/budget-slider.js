// Attach keydown event listener to the next and prev buttons
var nextButton = document.querySelector(".swiper-button-next");
var prevButton = document.querySelector(".swiper-button-prev");

function bdgSliderSlider() {

  var swiperContainers = document.querySelectorAll('.js-bdgSlider');

  swiperContainers.forEach(function (container) {

    var pagination = container.parentNode.querySelector('.bdgSlider-pagination');
    var nextButton = container.parentElement
    .querySelector(".swiper-btn-wrap")
    .querySelector(".swiper-button-next");
    var prevButton = container.parentElement
    .querySelector(".swiper-btn-wrap")
    .querySelector(".swiper-button-prev");
 
    var swiper = new Swiper(container, {
      slidesPerView: 5,
      spaceBetween: 23.5,
      autoHeight: false,
      loop: false,
      speed: 1000,
      navigation: {
        nextEl: nextButton,
        prevEl: prevButton,
      },
      // If navigation buttons are required
      breakpoints: {
        0: {
          slidesPerView: 1.2,
        },
        320: {

          spaceBetween: 24,
          
          pagination: {
            el: pagination,
            clickable: true,
          },
          navigation: {
            enabled: false,
            hiddenClass: "hidden",
            nextEl: null,
            prevEl: null,
          },
          slidesPerView: 1.5,
        },
        400: {
          slidesPerView: 2,
          pagination: {
            el: pagination,
            clickable: true,
          },
        },
        500: {
          slidesPerView: 2.5, 
          pagination: {
            el: pagination,
            clickable: true,
          },
        },
        767: {
          pagination: {
            el: pagination,
            clickable: true,
          },
          slidesPerView: 3,
        },
        992: {
          slidesPerView: 4,
        },
        1200: {
          slidesPerView: 5,
        },
        1400: {
          slidesPerView: 5,
        },
      },
    });
  });
}

bdgSliderSlider()