if (window.innerWidth < 768) {
    $('.slider-tabs-list').slick({
      slidesToShow: 1.7,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      accessibility: false,
      infinite: false,
    });

    function changeSlide(slideShow) {
      if ($('.active-tab').attr('data-slick-index') > (slideShow - 1)) {
        $('.slider-tabs-list').slick('slickGoTo', Math.ceil($('.active-tab').attr('data-slick-index') - slideShow) + 1);
      }
    }
  
    setTimeout(function () {
      changeSlide(1.7)
    }, 500)
}