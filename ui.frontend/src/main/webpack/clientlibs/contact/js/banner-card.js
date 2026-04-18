$(".intro-hours").on("click", function () {
    $(this).toggleClass("active")
}),
    $("body").click(function () {
        $(".intro-hours").removeClass("active")
    }),
    $(".intro-hours").click(function (e) {
        e.stopPropagation()
    });

$(document).ready(function () {
    const homeLoanTeaser = document.querySelectorAll(".home-loanPro .teaser");
    var images = [];
    homeLoanTeaser.forEach(function (teaser) {
        var imgPath = teaser.querySelector("img")?.getAttribute("data-src");
        teaser.querySelector("img")?.setAttribute("data-lazy", imgPath);
    });
    var homeLoanProduct = document.querySelectorAll('.home-loanPro')
    if (homeLoanProduct.length >= 1) {
        $('.home-loanPro .home-loan-product > .cmp-container').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: false,
            lazyLoad: 'progressive',
            autoplay: false,
            infinite: false,
            arrows: true,
            spaceBetween: 16,
            responsive: [
                {
                    breakpoint: 768,
                    settings: {
                        // dots: true,
                        // arrows: false,
                        slidesToShow: 1,
                        slidesToScroll: 1,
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
});