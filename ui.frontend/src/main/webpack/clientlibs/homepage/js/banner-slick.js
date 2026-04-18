$(function () {
  var bannerImage = document.querySelectorAll('.banner-new')
  if (bannerImage.length > 1) {
    $('.banner-new-section > .cmp-container').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: false,
      autoplay: false,
      autoplaySpeed: 7000,
      infinite: true,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            dots: true,
            arrows: false
          }
        },
      ],
    });

    $(window).on('mousemove', function () {
      $('.banner-new-section.autoScroll > .cmp-container').slick('play')
    })

    $(window).on('touchstart', function () {
      $('.banner-new-section.autoScroll > .cmp-container').slick('play')
    })
  }
})