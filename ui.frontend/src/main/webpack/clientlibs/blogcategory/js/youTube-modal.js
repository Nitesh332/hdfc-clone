$(function () {
  $('.videos-teaser').on('click', function () {
    let youtubeSrc = $(this).data("src");
    if (youtubeSrc) {
      $('.product-youtube-modal').find('iframe').attr('src', youtubeSrc);
      $('.product-youtube-modal').show();
      $('.black-backdrop').removeClass('backdrop-hidden');
      $('body').css('overflow', 'hidden');
    }
  })

  $('#btn-close-youtube').on('click', function () {
    $('.product-youtube-modal').hide();
    $('.black-backdrop').addClass('backdrop-hidden');
    $('.product-youtube-modal').find('iframe').attr('src', '');
    $('body').css('overflow', 'unset');
  })

  $('.black-backdrop').on('click', function () {
    $('.product-youtube-modal').hide();
    $('.black-backdrop').addClass('backdrop-hidden');
    $('.product-youtube-modal').find('iframe').attr('src', '');
    $('body').css('overflow', 'unset');
  })
})