document.addEventListener('DOMContentLoaded', function(e) {


  if (screen.width < 992) {

    $('.testimonials .testimonials-carousel').slick({
      slidesToShow: 2,
      arrows: true,
      slidesToScroll: 1,
      dots: false,
      infinite: false,
      accessibility: false,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        },
      ]
    })

    var slickEle = document.querySelectorAll('.testimonials .testimonials-carousel .testimonial-box-wrapper')
    var slickTrack = document.querySelector('.testimonials .testimonials-carousel .slick-track')
    if (slickTrack && slickEle.length > 0) {
      slickEle.forEach(function(ele) {
        ele.style.height = slickTrack.offsetHeight + 'px'
      })
    }

    $('.testimonials-page .testimonials-carousel').slick('destroy')
  }
  var ratingContent=document.querySelectorAll(".rating");
  const starsCount=5;
  ratingContent.forEach(function(ratingChild)
  {
    var rating=ratingChild.dataset.rating;
    if(rating==0 || rating=="disable")
    {
        ratingChild.style.display="none";
    }
    else
    {
        
      const starPercentage= rating*20;
      const starOuter = ratingChild.querySelector(".stars-outer-target");
      starOuter.style.width="120px"
      const starInner = starOuter.querySelector(".stars-inner");
      const overAllWidth=starPercentage+ (rating==4.5?2.5:rating==3.5?1.3:rating==2.5?0.5:-0.5);
       starInner.style.width = overAllWidth + "%";
    }
  })
})