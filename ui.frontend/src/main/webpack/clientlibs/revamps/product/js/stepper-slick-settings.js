export var slickSettings = {
  slidesToShow: 10,
  slidesToScroll: 1,
  arrows: false,
  dots: false,
  infinite: false,
  accessibility: false,
  focusOnSelect: true,
  autoplay: false,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      }
    },

  ]

}