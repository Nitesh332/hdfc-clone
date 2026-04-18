$(function () {

    $(function () {
        if (window.innerWidth < 768) {
            $('.slider-tabs-list').slick({
                slidesToShow: 2,
                slidesToScroll: 1,
                arrows: true,
                dots: false,
                accessibility: false,
                infinite: false,
                responsive: [
                  {
                    breakpoint: 580,
                    settings: {
                      slidesToShow: 1,
                      slidesToScroll: 1,
                    }
                  },
                ]
            });

            function changeSlide(slideShow) {
              if ($('.active-tab').attr('data-slick-index') > (slideShow - 1)) {
                $('.slider-tabs-list').slick('slickGoTo', Math.ceil($('.active-tab').attr('data-slick-index') - slideShow) + 1);
              }
            }
          
            setTimeout(function () {
              if (window.innerWidth < 580) {
                changeSlide(1)
              } else if (window.innerWidth < 768) {
                changeSlide(2)
              }
            }, 500)
        }
    });

    $(".load-more-cards .rest-team-member").slice(0, 3).show();
    $("#loadMore").on('click', function (e) {
        e.preventDefault();
        $(".load-more-cards .rest-team-member:hidden").slice(0, 9).show();
        if ($(".load-more-cards .rest-team-member:hidden").length == 0) {
            $("#loadMore").hide();
        }
    });
});