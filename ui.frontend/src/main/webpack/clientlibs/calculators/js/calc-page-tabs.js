document.addEventListener('DOMContentLoaded', function () {
  var tabListCount = document.querySelector('.calc-page-tabs-wrap .calc-page-tabs-list') ? document.querySelector('.calc-page-tabs-wrap .calc-page-tabs-list').childElementCount : 0;

  if ((window.innerWidth > 992 && window.innerWidth < 1200) || (window.innerWidth > 992 && tabListCount > 4)) {

    $('.calc-page-tabs-list').slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      infinite: false,
      accessibility: false,
      responsive: [
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          }
        },
      ]
    });

    function changeSlide(slideShow) {
      if ($('.active-tab').attr('data-slick-index') > (slideShow - 1)) {
        $('.calc-page-tabs-list').slick('slickGoTo', Math.ceil($('.active-tab').parent().attr('data-slick-index') - slideShow) + 1);
      }
    }

    setTimeout(function () {
      if (window.innerWidth < 1200) {
        changeSlide(3)
      } else {
        changeSlide(4)
      }
    }, 500)
  }

  var tabList = document.querySelector('.calc-page-tabs-wrap .calc-page-tabs-list')

  if (window.innerWidth < 992 && tabList) {
    var tabLinks = document.querySelectorAll('.calc-page-tab')

    document.addEventListener('click', function (e) {
      if (tabList.classList.contains('dropdown-active') && !e.target.closest('.calc-page-tabs-list')) {
        tabList.classList.remove('dropdown-active')
        tabLinks.forEach(function (tab) {
          if (!tab.classList.contains('active-tab')) {
            tab.style.display = 'none'
          }
        })
      }
    })

    if (!tabList.classList.contains('dropdown-active')) {
      tabLinks.forEach(function (tab) {
        if (!tab.classList.contains('active-tab')) {
          tab.style.display = 'none'
        }
      })
    }

    tabList.addEventListener('click', function (e) {

      var list = e.target.closest('.calc-page-tabs-list')

      if (!list.classList.contains('dropdown-active')) {
        e.preventDefault()
        list.classList.add('dropdown-active')
        tabLinks.forEach(function (tab) {
          tab.style.display = 'block'
          if (tab.classList.contains('active-tab')) {
            tab.classList.add('mobile-tab-active')
          }
        })
      } else {
        if (e.target.classList.contains('active-tab')) {
          e.preventDefault()
        }
        list.classList.remove('dropdown-active')
        tabLinks.forEach(function (tab) {
          tab.classList.remove('mobile-tab-active')
          if (!tab.classList.contains('active-tab')) {
            tab.style.display = 'none'
          }
        })
      }
    })
  }
})

$(function () {
  if (window.innerWidth > 768) {
  $('.emi-starting-card-teaser').hide();
  
    $(window).on('scroll', function () {
      if ($(this).scrollTop() > 630) {
        $('.emi-starting-card-teaser').show();
      } else {
        $('.emi-starting-card-teaser').hide();
      }
    })
  }
})