$('.photo-gallery-carousel>.cmp-container').slick({
    infinite: false,
    slidesToShow: 3,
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
    $(".photo-gallery-image").click(function () {
        var imgSrc = $(this).children().children().attr('src');
        $(".black-backdrop").removeClass('backdrop-hidden');
        $(".photo-gallery-popup").children().children().attr('src', imgSrc);
        $(".photo-gallery-popup").css("display", "inline-block");
        $('body').css('overflow','hidden')
    });

    $(".black-backdrop").click(function () {
        $(this).addClass('backdrop-hidden');
        $(".photo-gallery-popup").css("display", "none");
    });
});

$('.customer-voice-container>.cmp-container').slick({
    infinite: false,
    slidesToShow: 1,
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

if (window.innerWidth < 768) {
    var containers = document.querySelectorAll('.valued-clients ul li')
    containers = Array.from(containers)
    var counter = 10;
    var button = document.querySelector(".valued-client-more-btn");
    if (button) {
        button.addEventListener('click', function () {
            if (this.innerHTML == "See Less") {
                this.innerHTML = "See More";
                counter = 10;
            } else {
                counter = containers.length;
                this.innerHTML = "See Less";
            }
            loadmore(counter);
        })
        function loadmore(counter) {
            containers.forEach(function (container, index) {
                if (index < counter) {
                    container.style.display = "block"
                } else {
                    container.style.display = "none"
                }
            })
        }
        loadmore(counter);
    }
}