import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";
import { getQuarterlyTableReports, getYearlyTableReports } from "./api";
import { shareWhatsApp,shareLinkedIn,shareTwitter,shareInstagram,isMobileDevice } from "../../../../global/js/global";

document.addEventListener("DOMContentLoaded", function () {

  try {
    investorTabSlider();
  } catch (error) {

  }
});
var winWidth = window.innerWidth || document.documentElement.clientWidth;
var investorBtnSwiper;
// var fdSwiperFlag = true;

function investorTabSlider() {
  investorBtnSwiper = new Swiper(".investor-btns", {
    spaceBetween: 16,
    speed: 1000,
    // slidesPerView: "auto",
    navigation: {
      nextEl: ".investortabs-next",
      prevEl: ".investortabs-prev",
    },
    on: {
      click() {
        investorBtnSwiper.slideTo(this.clickedIndex);
      },
    },
    breakpoints: {
      320: {
        slidesPerView: "auto",
      },
      360: {
        slidesPerView: 1.2,
      },
      414: {
        slidesPerView: 1.6,
      },
      567: {
        slidesPerView: "auto",
      },
    },
  });
}

const headerOffset =
  parseInt(
    window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
  ) + 80; // Height of your sticky header
const sections = document.querySelectorAll(".pageWrapper section"); // Assuming each target has a <section> tag
const investorNavLinks = document.querySelectorAll(
  'a.investor-navAnchor[href^="#"]'
);
const navContainer = document.querySelector(".investor-btns");
let windowWidth = window.innerWidth;
//  FOr navigation scroll
document.addEventListener("DOMContentLoaded", () => {
  // Function to check which section is in viewport
  function onScroll() {
    let scrollPosition = window.scrollY + headerOffset;

    sections.forEach((section) => {
      if (
        section.offsetTop <= scrollPosition &&
        section.offsetTop + section.offsetHeight > scrollPosition
      ) {
        investorNavLinks.forEach((link) => {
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
            investorBtnSwiper.slideTo(index);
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
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);
      const header = document.querySelector(".pageWrapper");
      const headerHeight = parseInt(window.getComputedStyle(header).paddingTop);

      const elementPosition =
        targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerHeight;

      // Adjust position after a short delay to ensure correct final position
      setTimeout(() => {
        const finalElementPosition =
          targetElement.getBoundingClientRect().top + window.scrollY;
        const finalOffsetPosition = finalElementPosition - (headerHeight + 60);
        window.scrollTo({
          top: finalOffsetPosition,
          behavior: "smooth",
        });
      }, 500);
    });
  });
});

function isCenterInViewport(el) {
  const rect = el.getBoundingClientRect();
  const viewportHeight =
    window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;

  const center =
    windowWidth < 1400
      ? rect.top + rect.height / 2
      : rect.top + rect.height / 2;

  return center >= 0 && center <= viewportHeight;
}

function updateCenterDiv() {
  sections.forEach((div, index) => {
    if (isCenterInViewport(div)) {
      investorNavLinks.forEach(function (link) {
        link.addEventListener("click", function (e) {
          investorNavLinks.forEach(function (link) {
            link.classList.remove("active");
          });
          link.classList.add("active");
        });
      });
    }
  });
}

window.addEventListener("scroll", updateCenterDiv);
updateCenterDiv();
// ------------------------------- stickynav end ---------------------------------------------------------------

// Investor & Analyst Interactions dropdown
let selectorWrapList = document.querySelectorAll(".selector-wraplist");

window.addEventListener("click", (event) => {
  selectorWrapList.forEach((optionMenu) => {
    if (!optionMenu.contains(event.target)) {
      optionMenu.classList.remove("active");
    }
  });
});

// Function to handle adding 'active' class on Enter key press
var handleEnterKeyPress = (event) => {
  if (event.key === "Enter") {
    const targetElement = event.target;
    if (targetElement.classList.contains("selector-wraplist")) {
      targetElement.classList.add("active");
    }
  }
};

// Add keydown event listeners for elements with tabindex
document.querySelectorAll("[tabindex]").forEach((element) => {
  element.addEventListener("keydown", handleEnterKeyPress);
});

if (selectorWrapList) {
  selectorWrapList.forEach((optionMenu) => {
    const selectBtn = optionMenu.querySelector(".select-btn");
    const options = optionMenu.querySelectorAll(".select-option");
    const sBtn_text = optionMenu.querySelector(".sBtn-text");

    if (selectBtn) {
      selectBtn.addEventListener("click", () => {
        selectorWrapList.forEach((menu) => {
          if (menu !== optionMenu) {
            menu.classList.remove("active");
          }
        });
        // Calculate space below and above the select button
        const rect = selectBtn.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const optionsElement = optionMenu.querySelector(".options");
        const optionsHeight = optionsElement.scrollHeight;
        // Adjust the dropdown position based on available space
        if (spaceBelow < optionsHeight) {
          optionMenu.classList.remove("dropdown-down");
          optionMenu.classList.add("dropdown-up");
          // console.log("Dropdown positioned above.");
        } else {
          optionMenu.classList.remove("dropdown-up");
          optionMenu.classList.add("dropdown-down");
          // console.log("Dropdown positioned below.");
        }
        optionMenu.classList.toggle("active");
      });
    }


    options.forEach((option) => {
      option.addEventListener("click", (e) => {
        try {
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

          let selectedOption = option.querySelector(".option-text").getAttribute('filter-value');
          sBtn_text.innerHTML = `${selectedOption} <span class="icon-arrow"></span>`;
          optionMenu.classList.remove("active");

        } catch (error) {
          console.log(error);
        }
      });
    });
  });

}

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

const tabHeaders = document.querySelectorAll(
  ".general-body-tab .cmp-tabs__tab"
);
tabHeaders.forEach((tab) => {
  tab.addEventListener("click", function () {
    const tabId = this.getAttribute("data-tab");
    const tabContents = document.querySelectorAll(".general-body-tab .tab-box");

    tabHeaders.forEach((tab) => {
      tab.classList.remove("active");
    });
    tabContents.forEach((content) => {
      content.classList.remove("active");
    });

    this.classList.add("active");
    document.getElementById(tabId).classList.add("active");
  });
});

document.addEventListener("DOMContentLoaded", function () {

});

//Reports tab
document.addEventListener("DOMContentLoaded", () => {
  const tabLinks = document.querySelectorAll(".investor-tablink");
  const tabPanels = document.querySelectorAll(".investor-tabpanel");

  const financialDisclosuresTabs = document.querySelectorAll(".financial-disclosures-tabs .cmp-tabs__tab");
  financialDisclosuresTabs.forEach((tabsFD) => {
    tabsFD.addEventListener("click", (element) => {

      var pdfSwiperContainer = document.querySelector(".areportsWrapp.financial-quater-h .swiper-container");
      if (pdfSwiperContainer) {
        if (pdfSwiperContainer.swiper) {
          pdfSwiperContainer.swiper.destroy(true, true);
        }
        initializeSwiper(pdfSwiperContainer);
      }

      try {

        var discloruserTableWrap = document.querySelector(".areportsWrapp.financial-quater-h .disclosure-table .areportsWrapp .kisan-dhan-btns");
        if (discloruserTableWrap) {
          var swiperContainer = document.querySelector(".areportsWrapp.financial-quater-h .disclosure-table .areportsWrapp .kisan-dhan-btns .swiper-container");
          var swiperButtonPrev = swiperContainer?.querySelector(".swiper-button-prev");
          var swiperButtonNext = swiperContainer?.querySelector(".swiper-button-next");
          if (swiperButtonPrev) {
            discloruserTableWrap.insertAdjacentElement("afterend", swiperButtonPrev);
          }
          if (swiperButtonNext) {
            discloruserTableWrap.insertAdjacentElement("afterend", swiperButtonNext);
          }
        }


      } catch (error) { }


      try {

        var tabs = document.querySelectorAll(".areportsWrapp.financial-quater-h .disclosure-table .areportsWrapp .agri-tabs-wrap .swiper-slide");
        var swiperContainer = document.querySelector(".areportsWrapp.financial-quater-h .disclosure-table .areportsWrapp .swiper-container");
        tabs?.forEach(function (tab, tabIndex) {
          tab.setAttribute("tabindex", tabIndex === 0 ? 0 : -1); // Set initial tabindex

          tab.addEventListener("click", function (event) {

            const activeChildM = tab.querySelector('.kd-tab-link');
            tabs.forEach((tabsList)=> {
              const activeChild = tabsList.querySelector('.kd-tab-link');
              if (activeChild) {
                activeChild.classList.remove("cmp-tabs__tab--active");
              }
            })
            if (tabIndex === 0 && activeChildM) { 
              activeChildM.classList.add('cmp-tabs__tab--active');
            }


            tabs.forEach(function (t, i) {
              t.classList.remove('swiper-slide-active');

              const child = t.querySelector('.kd-tab-link');
              if (child) {
                child.classList.remove('cmp-tabs__tab--active');
              }

              t.setAttribute("tabindex", i === tabIndex ? 0 : -1); // Update tabindex for all tabs
            });
            tab.classList.add('swiper-slide-active');

            const activeChild = tab.querySelector('.kd-tab-link');
            if (activeChild) {
              activeChild.classList.add('cmp-tabs__tab--active');
            }

            event.preventDefault();
            tab.focus();

            setTimeout(() => {
              const parentLi = document.querySelector('.areportsWrapp.financial-quater-h .disclosure-table .areportsWrapp .agri-tabs-wrap .swiper-slide.swiper-slide-active');
              const parentContainer = parentLi.parentNode;
              const index = Array.from(parentContainer.children).indexOf(parentLi);
              swiperContainer.swiper.slideTo(index);
            }, 300);

          });
        });

      } catch (error) { }


    });

  })

  document.querySelectorAll('.doubleTable button').forEach(function (each) {
    each.addEventListener('click', function (e) {
      document.querySelectorAll('#qyfyId').forEach(function (each) {
        if(!isNaN(e.target.getAttribute('data-tabs').split('.year')[1])){
          each.textContent = (e.target.getAttribute('data-tabs').split('.year')[1]) % 100;
        }else if(isNaN(e.target.getAttribute('data-tabs').split('.year')[1])){
          var year=e.target.getAttribute('data-tabs').split('.year')[1];
          if(year.includes('-')){
            each.textContent= year.split('-').map((word, index) => { if (index === 0) { return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(); } return word; }) .join(' ');
          }else if(year.includes(' ')){
            each.textContent=year.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
          }
        }
      });
      var selectedYear = e.target.getAttribute('data-tabs').split('.year')[1];
      if (e.target.closest('.annualQuarterTable')) {
        var rootPath = e.target.closest('.annualQuarterTable').getAttribute('rootPath');
        var triggeredBy = e.target.closest('.annualQuarterTable').getAttribute('id');
        getQuarterlyTableReports(rootPath, selectedYear, triggeredBy);
      } else if (e.target.closest('.annualPdfList')) {
        var rootPath = e.target.closest('.annualPdfList').getAttribute('rootPath');
        var triggeredBy = e.target.closest('.annualPdfList').getAttribute('id');
        getYearlyTableReports(rootPath, selectedYear, triggeredBy);
      }
    })
  })
});


document.addEventListener("DOMContentLoaded", function () {
  function discloruserTableSwiper() {
    try {

      var discloruserTableWrap = document.querySelector(".qreportsWrapp .disclosure-table .kisan-dhan-btns");
      if (discloruserTableWrap) {
        // var swiperContainer = document.querySelector(".qreportsWrapp .disclosure-table .kisan-dhan-btns .swiper-container");
        var swiperButtonPrev = discloruserTableWrap?.querySelector(".swiper-button-prev");
        var swiperButtonNext = discloruserTableWrap?.querySelector(".swiper-button-next");
        if (swiperButtonPrev) {
          discloruserTableWrap.insertAdjacentElement("afterend", swiperButtonPrev);
        }
        if (swiperButtonNext) {
          discloruserTableWrap.insertAdjacentElement("afterend", swiperButtonNext);
        }
      }
    } catch (error) { }
  }

  discloruserTableSwiper();


  var tabs = document.querySelectorAll(".qreportsWrapp .disclosure-table .agri-tabs-wrap .swiper-slide");
  var swiperContainer = document.querySelector(".qreportsWrapp .disclosure-table .swiper-container");
  tabs?.forEach(function (tab, tabIndex) {
    tab.setAttribute("tabindex", tabIndex === 0 ? 0 : -1); // Set initial tabindex

    if (tabIndex == 0) {
      const activeChild = tab.querySelector('.kd-tab-link');
      if (activeChild) {
        activeChild.classList.add('cmp-tabs__tab--active');
      }
    }

    tab.addEventListener("click", function (event) {

      tabs.forEach(function (t, i) {
        t.classList.remove('swiper-slide-active');

        const child = t.querySelector('.kd-tab-link');
        if (child) {
          child.classList.remove('cmp-tabs__tab--active');
        }

        t.setAttribute("tabindex", i === tabIndex ? 0 : -1); // Update tabindex for all tabs
      });
      tab.classList.add('swiper-slide-active');

      const activeChild = tab.querySelector('.kd-tab-link');
      if (activeChild) {
        activeChild.classList.add('cmp-tabs__tab--active');
      }

      event.preventDefault();
      tab.focus();

      setTimeout(() => {
        const parentLi = document.querySelector('.qreportsWrapp .disclosure-table .agri-tabs-wrap .swiper-slide.swiper-slide-active');
        const parentContainer = parentLi.parentNode;
        const index = Array.from(parentContainer.children).indexOf(parentLi);
        swiperContainer.swiper.slideTo(index);
      }, 300);

    });
  });



  try {

    var fdBtnWrap = document.querySelector(".financial-container .right-btnwrap .cmp-button-cta");
    if (fdBtnWrap) {
      var fdTabWrap = document.querySelector(".financial-container .financial-disclosures-tabs .cmp-tabs__tablist");
      if (fdTabWrap) {
        fdBtnWrap.insertAdjacentElement("afterend", fdTabWrap);
      }
    }


  } catch (error) { }

});