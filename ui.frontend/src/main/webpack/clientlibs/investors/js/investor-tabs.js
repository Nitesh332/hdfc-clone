import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

export function initInvestorSlider() {
  if (window.innerWidth > 768) {
    $('.investor-tabs-wrap > .investor-tab-list').slick({
      slidesToShow: 7,
      slidesToScroll: 1,
      arrows: true,
      dots: false,
      infinite: false,
      accessibility: false,
      focusOnSelect: true,
      autoplay: false,
      responsive: [
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        }
      ]
    });

    $('.investor-tabs-wrap > .investor-tab-list .slick-prev').off()
    $('.investor-tabs-wrap > .investor-tab-list .slick-next').off()

    var slickPrev = document.querySelector('.investor-tabs-wrap > .investor-tab-list .slick-prev')
    var slickNext = document.querySelector('.investor-tabs-wrap > .investor-tab-list .slick-next')

    function switchToPrevious() {
      var slickCurrent = document.querySelector('.investor-tabs-wrap > .investor-tab-list .tab-active')

      if (slickCurrent.previousElementSibling && slickCurrent.previousElementSibling.classList.contains('slick-active')) { 
        slickCurrent.classList.remove('tab-active')
        slickCurrent.previousElementSibling.classList.add('tab-active')
      }
    }

    function switchToNext() {
      var slickCurrent = document.querySelector('.investor-tabs-wrap > .investor-tab-list .tab-active')
      
      if (slickCurrent.nextElementSibling && slickCurrent.nextElementSibling.classList.contains('slick-active')) { 
        slickCurrent.classList.remove('tab-active')
        slickCurrent.nextElementSibling.classList.add('tab-active')
      }
    }

    $('.investor-tabs-wrap > .investor-tab-list .slick-prev').bind('click', function(event) {
      if(!slickPrev.classList.contains('slick-disabled')) {
        $('.investor-tabs-wrap > .investor-tab-list').slick('slickPrev')
      }
      switchToPrevious()
    })

    $('.investor-tabs-wrap > .investor-tab-list .slick-next').bind('click', function(event) {
      if(!slickNext.classList.contains('slick-disabled')) {
        $('.investor-tabs-wrap > .investor-tab-list').slick('slickNext')
      }
      switchToNext()
    })
  }

  if (window.innerWidth < 768) {
    var investTabs = document.querySelectorAll('.investor-tabs-wrap > .investor-tab-list .slider-tab')
    var dropdownActiveItem = document.querySelector('.investor-tabs-wrap > .dropdown-active-item')
    var investTabList = document.querySelector('.investor-tabs-wrap > .investor-tab-list')

    dropdownActiveItem.addEventListener('click', function(e) {
      investTabList.classList.toggle('dropdown-active')
    })

    investTabs.forEach(function(tab) {
      if (tab.classList.contains('tab-active')) {
        dropdownActiveItem.textContent = tab.textContent
      }

      tab.addEventListener('click', function(e) {
        investTabs.forEach(function(item) {
          item.classList.remove('tab-active')
        })

        tab.classList.add('tab-active')
        dropdownActiveItem.textContent = tab.textContent
        investTabList.classList.toggle('dropdown-active')
      })
    })
  }

  $(".investor-tab-list .slider-tab").on("click", function () {
    
    let linkName = $(this).children().text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = "#";
    let titleLink = $(this).parents('.container.responsivegrid.boxContainer').siblings('.datalayer-container').children().find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    let linkposition = "financial_year:" + titleLink;
    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkposition,
            "linkhref": linkHref       
          }
    };
    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});
}