const { getYearlyReports } = require("../../investor/js/api");
const { getPdfReports } = require("./api");
const headerOffset =
  parseInt(
    window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
  ) + 50; // Height of your sticky header
const sections = document.querySelectorAll(".pageWrapper section"); // Assuming each target has a <section> tag
const investorNavLinks = document.querySelectorAll(
  'a.investor-navAnchor[href^="#"]'
);
const navContainer = document.querySelector(".investor-btns");
let windowWidth = window.innerWidth;
document.addEventListener("DOMContentLoaded", function () {
  socialImpactslider();
  // Function to check which section is in viewport
  function onScroll() {
    let scrollPosition = window.scrollY + headerOffset;
    sections.forEach((section) => {
      if (
        section.offsetTop <= scrollPosition &&
        section.offsetTop + section.offsetHeight > scrollPosition
      ) {
        investorNavLinks.forEach((link) => {
          // Remove active class from all links
          link.classList.remove("active");
          if (
            section.getAttribute("id") ===
            link.getAttribute("href").substring(1)
          ) {
            // Center the parent li of the active link in the nav container
            const parentLi = link.closest(".swiper-slide");
            const parentContainer = parentLi.parentNode;
            const index = Array.from(parentContainer.children).indexOf(
              parentLi
            );
            link.classList.add("active");
            if (window.innerWidth <= 768) {
              investorBtnSwiper.slideTo(index);
            }
          }
        });
      }
    });
  }
  function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func.apply(this, args);
      }, delay);
    };
  }
  const debounceOnScroll = debounce(onScroll, 100);
  window.addEventListener("scroll", debounceOnScroll);
  // Smooth scroll with offset
  investorNavLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      // AOS.refresh();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - (headerOffset - 10);
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    });
  });
});
var investorBtnSwiper;
function socialImpactslider() {
  try {
    var init = false;
    if (window.innerWidth <= 768) {
      if (!init) {
        if (document.querySelectorAll(".media-room-sticky-wrap")) {

          document.querySelectorAll(
            ".media-room-sticky-wrap .investortabs-next"
          )[0].style.display = "flex";
          document.querySelectorAll(
            ".media-room-sticky-wrap .investortabs-prev"
          )[0].style.display = "flex";
          init = true;
        }

        investorBtnSwiper = new Swiper(".investor-btns", {
          slidesPerView: "auto",
          spaceBetween: 10,
          loop: false,
          speed: 1000,
          navigation: {
            nextEl: ".investortabs-next",
            prevEl: ".investortabs-prev",
          },
          breakpoints: {
            320: {
              slidesPerView: "auto",
              spaceBetween: 10,
            },
            415: {
              slidesPerView: "auto",
            },
          },
        });
        let socialImpact = new Swiper(".socialImpactslider", {
          slidesPerView: 2.5,
          spaceBetween: 16,
          loop: false,
          speed: 1000,
          pagination: {
            el: ".socialImpact-pagination",
            clickable: true,
          },
          breakpoints: {
            320: {
              slidesPerView: 1.2,
              spaceBetween: 10,
            },
            415: {
              slidesPerView: 1.4,
            },
            576: {
              slidesPerView: 1.5,
            },
            768: {
              slidesPerView: 2.5,
            },
            769: {
              slidesPerView: 2.5,
            },
            992: {
              slidesPerView: 2.5,
            },
            1093: {
              slidesPerView: 2.5,
            },
          },
        });
      } else if (init) {
        socialImpact.destroy();
        init = false;
        if (document.querySelectorAll(".media-room-sticky-wrap")) {
          document.querySelectorAll(
            ".media-room-sticky-wrap .investortabs-next"
          )[0].style.display = "none";
          document.querySelectorAll(
            ".media-room-sticky-wrap .investortabs-prev"
          )[0].style.display = "none";
        }
      }
    }
  } catch (error) {
    console.log(error);
  }
}

let selectorWrapList = document.querySelectorAll(".news-pdf-section .selector-wraplist");

function updateMonth(e, quarter) {
  try {
    var months = { 1: ['january', 'february', 'march'], 2: ['april', 'may', 'june'], 3: ['july', 'august', 'september'], 4: ['october', 'november', 'december'] };
  var quarterNumber = parseInt(quarter[1]);
  var missingQuarter = false;
  if (!e.target.closest('.select-wrap').querySelectorAll('.investor-selector')[1].querySelector('.quarterList')) {
    missingQuarter = true;
    months = [].concat(...Object.values(months));
  }
  e.target.closest('.select-wrap').querySelectorAll('.investor-selector').forEach(function (each) {
    if (each.children[0]?.querySelector('.monthList')) {
      if (!missingQuarter) {
        each.children[0].querySelector('.filterMonth').setAttribute('data-filter', months[quarterNumber][0])
        each.children[0].querySelector('.filterMonth').innerText = months[quarterNumber][0].charAt(0).toUpperCase() + months[quarterNumber][0].slice(1).toLowerCase();
        each.children[0].querySelectorAll('.monthList .select-option').forEach(function (list, i) {
          list.querySelector('a').setAttribute('filter-value', months[quarterNumber][i]);
          list.querySelector('a').innerHTML = months[quarterNumber][i].charAt(0).toUpperCase() + months[quarterNumber][i].slice(1).toLowerCase();
        })
      } else if (missingQuarter) {
        each.children[0].querySelector('.filterMonth').setAttribute('data-filter', months[0])
        each.children[0].querySelector('.filterMonth').innerText = months[0].charAt(0).toUpperCase() + months[0].slice(1).toLowerCase();
        each.children[0].querySelectorAll('.monthList .select-option').forEach(function (list, i) {
          list.querySelector('a').setAttribute('filter-value', months[i]);
          list.querySelector('a').innerHTML = months[i].charAt(0).toUpperCase() + months[i].slice(1).toLowerCase();
        })
      }

    }
  })
  } catch (error) {
    console.log(error);
  }
}
function updateQuarter(e, year) {
  try {
    var quarters = { 1: ['jan', 'feb', 'mar'], 2: ['apr', 'may', 'jun'], 3: ['jul', 'aug', 'sep'], 4: ['oct', 'nov', 'dec'] };
    e.target.closest('.select-wrap').querySelectorAll('.investor-selector').forEach(function (each) {
      // var year4 = each.children[0].querySelector('.filterYear').getAttribute('data-filter');
      if (each.children[0].querySelector('.quarterList')) {
        each.children[0].querySelector('.filterQuarter').setAttribute('data-filter', 'q1-jan-mar');
        each.children[0].querySelector('.filterQuarter').innerText = `Q1 (Jan - Mar ${year})`;
        each.children[0].querySelectorAll('.quarterList .select-option').forEach(function (list, i) {
          list.querySelector('a').setAttribute('filter-value', `q${i + 1}-${quarters[i + 1][0]}-${quarters[i + 1][2]}`);
          list.querySelector('a').innerHTML = `Q${i + 1} (${quarters[i + 1][0].charAt(0).toUpperCase() + quarters[i + 1][0].slice(1).toLowerCase()} - ${quarters[i + 1][2].charAt(0).toUpperCase() + quarters[i + 1][2].slice(1).toLowerCase()} ${year})`;
        })
      }
    })
    updateMonth(e, 'q1-jan-mar');
  } catch (error) {
    console.log(error);
  }
}
selectorWrapList.forEach((optionMenu) => {
  const selectBtn = optionMenu.querySelectorAll(".select-btn");
  const options = optionMenu.querySelectorAll(".select-option");
  const sBtn_text = optionMenu.querySelector(".select-btn");
  selectBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectorWrapList.forEach((menu) => {
        if (menu !== optionMenu) {
          menu.classList.remove("active");
        }
      });
      optionMenu.classList.toggle("active");
    });
  });
  options.forEach((option) => {
    option.addEventListener("click", (e) => {
      try {
        // e.stopImmediatePropagation();
        let toggleVal = e.target.getAttribute("data-toggle");
        // Check if .selection-filter element exists
        let selectionFilter = optionMenu.closest(".selection-filter");
        if (selectionFilter) {
          let tabSwitch = selectionFilter.querySelectorAll(".panelcontainer");
          tabSwitch.forEach((tab) => {
            if (tab.classList.contains(toggleVal)) {
              tab.classList.add("show");
              tab.querySelector(".irmobile-tab-item").click();
            } else {
              tab.classList.remove("show");
            }
          });
        }

        if (e.currentTarget.closest('.regulatory-disclosures')) {
          try {
            var activateParent = e.currentTarget.closest(".investor-tabpanel").querySelector(".cmp-tabs__tabpanel--active");
            activateParent.querySelector(".accordion-faq-block").classList.add("active");
            activateParent.querySelector(".faq-accordion_item").classList.add("active");
            activateParent.querySelector(".accordion-faq_content").classList.add("active");
          } catch (error) {
            console.warn("Error!!");
          }
          e.currentTarget.closest('.regulatory-disclosures').querySelector('.accordDate').textContent = `January - December ${e.currentTarget.querySelector('a').getAttribute('data-tabs').split('.year')[1]}`;

        }
        let selectedOption = option.querySelector(".option-text").getAttribute('filter-value');
        if (/^\d{4}$/.test(selectedOption)) {
          sBtn_text.innerHTML = `<div class="sBtn-text filterYear" data-filter="${selectedOption}">${option.querySelector(".option-text").innerText} <span class="icon-arrow"></span></div>`;
          e.target.closest('.select-wrap') ? updateQuarter(e, selectedOption) : '';
        }  else if (/^(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)$/i.test(selectedOption)) {
          sBtn_text.innerHTML = `<div class="sBtn-text filterMonth" data-filter="${selectedOption}">${selectedOption.charAt(0).toUpperCase() + selectedOption.slice(1).toLowerCase()} <span class="icon-arrow"></span></div>`;
        }else{
          sBtn_text.innerHTML = `<div class="sBtn-text filterQuarter" data-filter="${selectedOption}">${option.querySelector('.option-text').innerText} <span class="icon-arrow"></span></div>`;
          e.target.closest('.select-wrap') ? updateMonth(e, selectedOption) : '';
        }
        optionMenu.classList.remove("active");
        var filterObj = [];
        if (e.target.closest('.select-wrap')) {
          e.target.closest('.select-wrap').querySelectorAll('.investor-selector').forEach(function (each) {
            if (!each.classList.contains('searchBox')) {
              filterObj.push(each.children[0].querySelector('.sBtn-text').getAttribute('data-filter'));
            }
          })
        }
        if (e.target.closest('.select-wrap')) {
          getPdfReports(e.target.closest('.select-wrap').getAttribute('rootPath'), filterObj, e.target.closest('.select-wrap').getAttribute('id'));
        } else {
          getYearlyReports(e.target.closest('.selector-wraplist').getAttribute('rootPath'), selectedOption, e.target.closest('.selector-wraplist').getAttribute('id'));
        }
      } catch (error) {
        console.log(error);
      }
    });
  });
});
// general-body-tab
document.addEventListener("click", function (event) {
  if (event.target.matches("[data-tab]")) {
    var tabs = document.querySelectorAll("[data-tab]");
    tabs.forEach(function (tab) {
      tab.classList.remove("active");
    });
    event.target.classList.add("active");
    var dataTab = event.target.getAttribute("data-tab");
    var tabContent = document.getElementById(dataTab);
    var siblings = tabContent.parentElement.children;
    for (var i = 0; i < siblings.length; i++) {
      siblings[i].classList.remove("active");
    }
    tabContent.classList.add("active");
    event.target.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }
});