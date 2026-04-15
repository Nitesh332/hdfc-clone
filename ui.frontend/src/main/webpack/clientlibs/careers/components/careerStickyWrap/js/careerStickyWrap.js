export let swiperTabContainer = document.querySelector(".csrStickyWrapper .swiper-container");
let headerOffset;

var screenWidth = window.innerWidth;
try {
  if (screenWidth >= 1080 && screenWidth <= 1094) {
    headerOffset = parseInt(window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop) + 12; // Height of your sticky header
  } else if (screenWidth == 1366) {
    headerOffset = parseInt(window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop) + 45; // Height of your sticky header
  } else {
    headerOffset = parseInt(window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop) + 55; // Height of your sticky header
  }
} catch (error) {
  console.log(error)
}

var handleScrolling = document.querySelector(".scroll-handle-tab");
let careerStickyWrapper = document.querySelector(".careers-stickywrapper");
if (careerStickyWrapper) {
  let data = document.querySelectorAll(".tabs-info-data");
  let link = document.querySelectorAll(".careers-navAnchor");
  if (data && link) {
    data.forEach((val, index) => {
      if (val && val.getAttribute("data-tabwithswiperhref")) {
        link[index] && link[index].setAttribute("href", val.getAttribute("data-tabwithswiperhref"));
      }
      if (val && val.getAttribute("data-tabwithswipertargetvalue")) {
        link[index] && link[index].setAttribute("target", val.getAttribute("data-tabwithswipertargetvalue"));
      }
      if (val && val.getAttribute("data-tabwithswiperactiveclass")) {
        link[index] && link[index].classList.add(val.getAttribute("data-tabwithswiperactiveclass"));
      }
    })
  }
}

const hniNavLinks = document.querySelectorAll('.csrStickyWrapper a.careers-navAnchor[href^="#"]');
const navContainer = document.querySelector(".csrStickyWrapper .cmp-tabs__tablist ");

let windowWidth = window.innerWidth;
document.addEventListener("DOMContentLoaded", () => {
  adjustAnchorOffset();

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
  hniNavLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      let offsetPosition = elementPosition - headerOffset;

      if (screenWidth <= 991) {
        offsetPosition = offsetPosition - 5;
      }
      else if (screenWidth == 1280) {
        offsetPosition = offsetPosition - 27;
      }
      else if (screenWidth <= 1366) {
        offsetPosition = offsetPosition - 42;
      }
      else {
        offsetPosition = offsetPosition - 12;
      }
      if (handleScrolling) {
        offsetPosition = offsetPosition + 30;
      }
      hniNavLinks.forEach((link) => {
        link.classList.remove("activeClass");
      })
      const parentLi = anchor.closest(".swiper-slide");
      const parentContainer = parentLi.parentNode;
      const index = Array.from(parentContainer.children).indexOf(parentLi);
      anchor.classList.add("activeClass");
      swiperTabContainer.swiper.slideTo(index);

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

    });
  });
  window.addEventListener("resize", adjustAnchorOffset);
});
function adjustAnchorOffset() {
  const submenu = document.querySelector(".submenu");
  const desktopHeader = document.querySelector(".desktop-header");
  const csrNavAnchor = document.querySelector('.csrStickyWrapper a.careers-navAnchor[href^="#"]');
  if (submenu && desktopHeader && csrNavAnchor) {
    const submenuHeight = submenu.offsetHeight;
    const desktopHeaderHeight = desktopHeader.offsetHeight;
    const totalHeight = submenuHeight + desktopHeaderHeight;
    // Adjust offset based on screen size
    if (window.innerWidth <= 768) {
      csrNavAnchor.style.top = totalHeight + 15 + "px"; // Add extra offset for small screens
    } else {
      csrNavAnchor.style.top = totalHeight + "px";
    }
  }
}

export function onScroll() {
  const sections = document.querySelectorAll(".tab-item-component > .cmp-container"); // Assuming each target has a <section> tag
  let scrollPosition = window.scrollY + headerOffset;
  sections.forEach((section) => {
    if (screenWidth < 768) {
      if ((section.getBoundingClientRect().top + window.scrollY) - 20 <= scrollPosition && (section.getBoundingClientRect().top + window.scrollY) + section.offsetHeight > scrollPosition) {
        Array.from(hniNavLinks).map((link) => {
          link.classList.remove("activeClass");
          if (section.getAttribute("id") === link.getAttribute("href").substring(1)) {
            const parentLi = link.closest(".swiper-slide");
            const parentContainer = parentLi.parentNode;
            const index = Array.from(parentContainer.children).indexOf(parentLi);
            link.classList.add("activeClass");
            swiperTabContainer.swiper.slideTo(index);
            return;
          }
        });
      }
    }
    else {
      let elem = section.closest(".container");
      if (elem.offsetTop - 50 <= scrollPosition && elem.offsetTop + elem.offsetHeight > scrollPosition) {
        hniNavLinks.forEach((link) => {
          link.classList.remove("activeClass");
          if (section.getAttribute("id") === link.getAttribute("href").substring(1)) {
            const parentLi = link.closest(".swiper-slide");
            const parentContainer = parentLi.parentNode;
            const index = Array.from(parentContainer.children).indexOf(parentLi);
            link.classList.add("activeClass");
            swiperTabContainer.swiper.slideTo(index);
          }
        });
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", adjustAnchorOffset);
let scrolltopbtn = document.querySelectorAll('.scroll-top');
scrolltopbtn[0]?.addEventListener("click", function (e) {
  e.preventDefault();
  hniNavLinks.forEach((link) => {
    link.classList.remove("activeClass");
  });
});
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    appendIFSCURL();
  }, 500)
  console.log("Times Executed");
})

//for Specifically Branch Detail Page
function appendIFSCURL() {
  var branchIfscURL = document.querySelector(".branch-specific");

  if (branchIfscURL) {
    let link = branchIfscURL.dataset.branchDetailUrl;
    let type = branchIfscURL.dataset.type || "";

    // Normalize type (remove spaces, underscores, dashes and lowercase it)
    let normalizedType = type.replace(/[\s_-]/g, "").toLowerCase();

    if (link && normalizedType == "hdfcbankatm" && normalizedType=="hdfcbankhomeloan") {
      console.log("Link with the same URL already exists, skipping append.");
    } else if(link && normalizedType !=="hdfcbankatm" && normalizedType!=="hdfcbankhomeloan") {
      let existingAnchors = swiperTabContainer.querySelectorAll(".careers-navAnchor");
      let hasSpecificLink = Array.from(existingAnchors).some(
        anchor => anchor.getAttribute("href") === link
      );
      if (!hasSpecificLink) {
        let linkHTML = `<li role="tab" id="ifsc-link"
                              class="cmp-tabs__tab swiper-slide"
                              aria-controls="ifsc-tabpanel"
                              data-cmp-hook-tabs="tab">
                              <h2 class="careersNav">
                                  <a class="careers-navAnchor" href="${link}" aria-label="IFSC Code" data-labeltext="IFSC Code">IFSC Code</a>
                              </h2>
                         </li>`;

        let wrapperContainer = swiperTabContainer.querySelector(".swiper-wrapper");
        if (wrapperContainer) {
          wrapperContainer.insertAdjacentHTML("beforeend", linkHTML);
        }
      } 
    }
  }
}


