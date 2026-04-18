document.addEventListener("DOMContentLoaded", function () {
    gloaltradeSlider();
  });
  
  function gloaltradeSlider() {
    var benfeat = new Swiper(".msme-gloabltrade-slider", {
      slidesPerView: 3,
      spaceBetween: 28,
      loop: false,
      speed: 1000,
      autoWidth: true,
      // If navigation buttons are required
      navigation: {
        nextEl: ".gt-btn-next",
        prevEl: ".gt-btn-prev",
      },
      pagination: {
        el: ".gt-pagination",
        clickable: true,
      },
      breakpoints: {
        320: {
          slidesPerView: "auto",
        },
        360: {
          slidesPerView: 1.02,
          spaceBetween: 12,
        },
        415: {
          slidesPerView: 1.25,
          spaceBetween: 12,
        },
        510:{
          slidesPerView: 1.4,
        },
        575: {
          slidesPerView: 1.5,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 16,
        },
        1024: {
          slidesPerView: 2.2,
        },
        1200: {
          slidesPerView: 3.1,
          spaceBetween: 28,
        },
        1441: {
          slidesPerView: 3,
          spaceBetween: 28,
        },
      },
    });
  }


  