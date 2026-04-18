import { articlesSettings } from "../../../common/js/merger-slider-home-loan"
import { slickSettings } from "./stepper-slick-settings"
import { productSliderTab, viewMoreProductPage } from "./datalayer"

document.addEventListener('DOMContentLoaded', function () {

  var tabLinks = document.querySelectorAll('.slider-item:not(.more-items) .slider-item-link')
  var moreSection = document.querySelector('.more-links-wrap')
  var moreSectionLink = document.getElementById('more-section-link')
  var moreContainer;
  if (moreSectionLink) {
    moreContainer = document.getElementById(moreSectionLink.dataset.target)
  }

  var viewMoreBtn = document.getElementById('more-content')
  var moreSectionActive = false

  if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', function (e) {
      viewMoreProductPage(viewMoreBtn)
      if (viewMoreBtn.classList.contains('less-btn')) {
        viewMoreBtn.classList.remove('less-btn')
        viewMoreBtn.textContent = 'View More'
        if (moreContainer) {
          moreContainer.style.display = 'none'
        }
        moreSectionLink.classList.remove('item-active')
      } else {
        viewMoreBtn.classList.add('less-btn')
        viewMoreBtn.textContent = 'View Less'
        if (moreContainer) {
          moreContainer.style.display = 'block'
        }
        moreSectionLink.classList.add('item-active')
        if (window.innerWidth < 1200 || tabLinks.length > 5) $('.inter-slider-list').slick('slickNext')

        if (document.querySelector('.stepper-tabs-wrap > .stepper-tab-list'))
          $('.stepper-tabs-wrap > .stepper-tab-list').slick('destroy');

        var articlesList = document.querySelector('.container.responsivegrid.articles .cmp-container')
        if (articlesList && articlesList.childElementCount > 4 || screen.width < 1081){
          $('.articles-teaser:not(.hidden-articles) .container.responsivegrid.articles .cmp-container').slick('destroy');
          $('.articles-teaser:not(.hidden-articles) .container.responsivegrid.articles .cmp-container').slick(articlesSettings);
        }

        setTimeout(function () {
          $('.stepper-tabs-wrap > .stepper-tab-list').slick(slickSettings);
        }, 500);

      }
    })
  }

  document.addEventListener('click', function (e) {
    if (moreSectionActive && e.target !== moreSectionLink && !e.target.closest('.more-items') && !e.target.closest('.more-links-wrap')) {
      var listItem = moreSectionLink.closest('.slider-item.more-items')
      moreSectionActive = false
      listItem.classList.remove('item-active')
      moreSection.style.display = 'none'
      moreSection.classList.remove('section-active')
    }
  })

  moreSectionLink && moreSectionLink.addEventListener('click', function (e) {
    e.preventDefault()
    var listItem = moreSectionLink.closest('.slider-item.more-items')
    productSliderTab(listItem)

    if (moreSectionActive) {
      moreSectionActive = false
      listItem.classList.remove('item-active')
      moreSection.style.display = 'none'
      moreSection.classList.remove('section-active')
    } else {
      listItem.classList.add('item-active')
      moreSectionActive = true
      moreSection.style.display = 'flex'
      moreSection.classList.add('section-active')
    }
  })

  var observerItems = document.querySelectorAll('.more-item')
  var moreItemLinks = document.querySelectorAll('.more-item-link')
  var targets = document.querySelectorAll('.slider-intersection')

  var observer = new IntersectionObserver(function (entries, observer) {

    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var targetEle = entry.target
        var compID = Array.from(targetEle.children).filter(function (child) {
          return child.classList.contains('cmp-container') && child.hasAttribute('id');
        })
        var tabID = compID[0].getAttribute('id')
        var targetTab = document.querySelector('li[data-observe="' + tabID + '"]')

        observerItems.forEach(function (tab) {
          tab.classList.remove('item-active')
        })
        targetTab && targetTab.classList.add('item-active')
        moreSectionLink.classList.add('item-active')
      }
    })

  }, {
    rootMargin: '-140px 0px 0px 0px',
    threshold: 0.25,
  })

  targets.forEach(function (target) {
    if (target.closest('#' + moreSectionLink.dataset.target)) {
      observer.observe(target)
    }
  })

  moreItemLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (moreContainer) {
        productSliderTab(link)
        moreContainer.style.display = 'block'
        viewMoreBtn.classList.add('less-btn')
        viewMoreBtn.textContent = 'View Less'
      }
      var targetTab = e.target.closest('.more-item')
      $('html, body').animate({
        scrollTop: $('#' + targetTab.dataset.observe).offset().top - 200
      }, 200);

      var listItem = moreSectionLink.closest('.slider-item.more-items')
      moreSectionActive = false
      listItem.classList.remove('item-active')
      moreSection.style.display = 'none'
      moreSection.classList.remove('section-active')

      if (document.querySelector('.stepper-tabs-wrap > .stepper-tab-list'))
        $('.stepper-tabs-wrap > .stepper-tab-list').slick('destroy');

      var articlesList = document.querySelector('.container.responsivegrid.articles .cmp-container')
      if (articlesList && articlesList.childElementCount > 4 || screen.width < 1081) {
        $('.articles-teaser:not(.hidden-articles) .container.responsivegrid.articles .cmp-container').slick('destroy');
        $('.articles-teaser:not(.hidden-articles) .container.responsivegrid.articles .cmp-container').slick(articlesSettings);
      }

      setTimeout(function () {
        if (document.querySelector('.stepper-tabs-wrap > .stepper-tab-list')) {
          $('.stepper-tabs-wrap > .stepper-tab-list').slick(slickSettings);
        }
      }, 500);

    })
  })
})