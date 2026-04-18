$('.current-vacancies-carousel').slick({
  infinite: false,
  slidesToShow: 2,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      }
    }
  ]
});

$(function () {
  $(".job-info").click(function () {
    $(this).parent().parent().siblings().children(".vacancy-content").slideUp();
    $(this).parent().siblings(".vacancy-content").slideToggle();
  });
});

$(function () {
  if (window.innerWidth < 768) {
    $('.slider-tabs-list').slick({
      slidesToShow: 2.1,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      accessibility: false,
      infinite: false,
    });
  } else {
    $('.slider-tabs-list').slick('unslick');
  }
});