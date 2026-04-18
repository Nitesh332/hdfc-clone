export function initAnnualSlider() {
  $('.annual-report-slider > .cmp-container .cmp-text').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    draggable: true,
    fade: false,
    infinite: false,
  });
}