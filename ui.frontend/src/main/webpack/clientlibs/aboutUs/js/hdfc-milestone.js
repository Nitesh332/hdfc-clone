$(function () {
    function Utils() { }
    Utils.prototype = {
        constructor: Utils,
        isElementInView: function (element, fullyInView) {
            var pageTop = $(window).scrollTop();
            var pageBottom = pageTop + $(window).height();
            var elementTop = $(element).offset().top;
            var elementBottom = elementTop + $(element).height();

            if (fullyInView === true) {
                return ((pageTop < elementTop) && (pageBottom > elementBottom));
            } else {
                return ((elementTop <= pageBottom) && (elementBottom >= pageTop));
            }
        }
    };

    var Utils = new Utils();
    $(window).on('load', addFadeIn());

    $(window).scroll(function () {
        addFadeIn(true);
    });

    function addFadeIn(repeat) {
        var classToFadeIn = ".js-cd-block";

        $(classToFadeIn).each(function (index) {
            var isElementInView = Utils.isElementInView($(this), false);
            if (isElementInView) {
                $(this).children('.js-cd-img').addClass('cd-timeline__img--bounce-in');
                $(this).children('.js-cd-img').removeClass('cd-is-hidden');
                $(this).children('.js-cd-content').removeClass('cd-is-hidden ');
                $(this).children('.js-cd-content').addClass('cd-timeline__content--bounce-in');
            }
        });
    }

    $('.read_show').on('click', function(e){
        e.preventDefault();
        $(this).siblings('.read_more').toggleClass('active');
        $(this).text($(this).text() == 'Read less' ? 'Read more' : 'Read less');
    })
})