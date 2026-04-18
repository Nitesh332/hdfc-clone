document.addEventListener("DOMContentLoaded",function()
{
  $('.card-slider > .cmp-container').on('init afterChange', function(event, slick, currentSlide) {
    var currentSlide = Number($(this).find("ul[class=slick-dots] li.slick-active button").text()) - 1;
    $(this).find(".slick-dots li").each(function(index) {
      if (index === currentSlide) {
        $(this).css("display", "inline-block");
      } else if (index === currentSlide + 1 || index === currentSlide - 1) {
        $(this).css("display", "inline-block");
      } else {
        $(this).hide();
      }
    })
  });

  $(".card-slider > .cmp-container").slick({
    dots: true,
    arrows: false,
    autoplay: false,
    infinite: false,
    speed: 300,
    rows: 0,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 980,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
    ]
  });
  
  
    
});