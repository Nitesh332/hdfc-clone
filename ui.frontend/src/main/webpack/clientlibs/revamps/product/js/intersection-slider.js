import { productSliderTab } from "./datalayer";

document.addEventListener('DOMContentLoaded', function () {

  var tabLinks = document.querySelectorAll('.slider-item:not(.more-items) .slider-item-link')
  var moreSectionLink = document.getElementById('more-section-link')
  var moreSection = document.querySelector('.more-links-wrap')

  var slickSettings = {
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    infinite: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 580,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 360,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      },
    ]
  }

  if (window.innerWidth < 1200 || tabLinks.length > 5) {
    $('.inter-slider-list').slick(slickSettings);
  }

  var targets = document.querySelectorAll('.slider-intersection')
  var slideTabs = document.querySelectorAll('.slider-item:not(.more-items)')
  var observerItems = document.querySelectorAll('.more-item')

  var observer = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var targetEle = entry.target
        var compID = Array.from(targetEle.children).filter(function (child) {
          return child.classList.contains('cmp-container') && child.hasAttribute('id');
        })
        var tabID = compID[0].getAttribute('id')
        var targetTab = document.querySelector('li[data-observe="' + tabID + '"]')

        slideTabs.forEach(function (tab) {
          tab.classList.remove('item-active')
        })
        
        observerItems.forEach(function (tab) {
          tab.classList.remove('item-active')
        })
        
        if (targetTab && !targetTab.classList.contains('more-item')) {
          targetTab.classList.add('item-active')

          if (!moreSection.classList.contains('section-active'))
            moreSectionLink && moreSectionLink.classList.remove('item-active')
        }

        for (var i = 0; i <= 20; i++) {
          if (targetTab && !targetTab.classList.contains('slick-active')) {
            var prevEle = targetTab.previousElementSibling
            var nextEle = targetTab.nextElementSibling

            if (prevEle && prevEle.classList.contains('slick-active')) {
              $('.inter-slider-list').slick('slickNext')
            } else if (nextEle && nextEle.classList.contains('slick-active')) {
              $('.inter-slider-list').slick('slickPrev')
            }
          } else {
            break;
          }
        }
      }
    })

  }, {
    rootMargin: '-145px 0px 0px 0px',
    threshold: 0.20,
  })

  targets.forEach(function (target) {
    observer.observe(target)
  })

  tabLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetTab = e.target.closest('.slider-item')
      try{
        productSliderTab(link);
      }catch{
        console.warn('err')
      }
      $('html, body').animate({
        scrollTop: $('#' + targetTab.dataset.observe).offset().top - 150
      }, 200);
    })
  })
})