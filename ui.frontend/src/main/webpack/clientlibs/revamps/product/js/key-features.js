$('.key-features-slider > .cmp-container').slick({
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1        
        }
      },
    ]
});