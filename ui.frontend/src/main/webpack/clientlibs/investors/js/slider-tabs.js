document.addEventListener('DOMContentLoaded', function () {

  var slickSettings = {
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    accessibility: false,
    infinite: false,
    responsive: [
      {
        breakpoint: 1080,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ],
  }

  $('.slider-tabs-list').slick(slickSettings);

  function changeSlide(slideShow) {
    if ($('.active-tab').attr('data-slick-index') > (slideShow - 1)) {
      $('.slider-tabs-list').slick('slickGoTo', Math.ceil($('.active-tab').attr('data-slick-index') - slideShow) + 1);
    }
  }

  setTimeout(function () {
    if (window.innerWidth < 480) {
      changeSlide(1)
    } else if (window.innerWidth < 768) {
      changeSlide(2)
    } else if (window.innerWidth < 1080) {
      changeSlide(3)
    } else {
      changeSlide(4)
    }
  }, 500)

}) 