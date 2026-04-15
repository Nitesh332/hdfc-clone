import AOS from "aos";
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    AOS.refresh();
  }, 500);
});

const headerOffset = parseInt(
  window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
); // Height of your sticky header
const sections = document.querySelectorAll(".banking-services-wrapper > .cmp-container"); // Assuming each target has a <section> tag
const hniNavLinks = document.querySelectorAll('a.hni-navAnchor[href^="#"]');
const navContainer = document.querySelector(".hni-nav");
let windowWidth = window.innerWidth;
//  FOr navigation scroll
document.addEventListener("DOMContentLoaded", () => {
  // Function to check which section is in viewport
  function onScroll() {
    let scrollPosition = window.scrollY + headerOffset;

    sections?.forEach((section) => {
      if (
        section.offsetTop <= scrollPosition &&
        section.offsetTop + section.offsetHeight > scrollPosition
      ) {
        hniNavLinks?.forEach((link) => {
          if (
            section.querySelector(".cmp-container").getAttribute("id") ===
            link.getAttribute("href").substring(1)
          ) {
            // Center the parent li of the active link in the nav container
            const parentLi = link.parentNode;
            const containerWidth = navContainer?.offsetWidth;
            const parentLiWidth = parentLi?.offsetWidth;
            const parentLiOffset = parentLi?.offsetLeft;
            const scrollPosition =
              parentLiOffset - containerWidth / 2 + parentLiWidth / 2;

            // Scroll the nav container to center the active parent li
            navContainer?.scrollTo({
              left: scrollPosition,
              behavior: "smooth",
              block: "center",
            });
          }
        });
      }
    });
  }

  // Scroll event to trigger the active class update and centering of active parent li
  window.addEventListener("scroll", onScroll);

  // Smooth scroll with offset
  hniNavLinks?.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document
        .querySelector(targetId)
        .closest(".banking-services-wrapper");

      if (targetElement) {
        const elementPosition = targetElement.getBoundingClientRect().top - 35;
        let offsetPosition = elementPosition + window.scrollY - headerOffset;

        if (windowWidth >= 1280 && windowWidth < 1400) {
          offsetPosition = offsetPosition + 20;
        } else if (windowWidth <= 991) {
          offsetPosition = offsetPosition + 10;
        } else {
          if (windowWidth == 1094) {
            offsetPosition = offsetPosition - 10;
          }
        }
        if(windowWidth == 1366){
          offsetPosition-=15;
        }

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
});

function isCenterInViewport(el) {
  const rect = el.getBoundingClientRect();
  let center = 0;
  const viewportHeight =
    window.innerHeight || document.documentElement.clientHeight;
  if (windowWidth < 1400 && windowWidth > 990) {
    center = rect.top + rect.height / 2;
  } else if (windowWidth < 991) {
    center = rect.top / 2 + rect.height / 2;
  } else {
    center = rect.top + rect.height / 1;
  }

  return center > 0 && center < viewportHeight;
}
function updateCenterDiv() {
  sections?.forEach((section, index) => {
    if (isCenterInViewport(section)) {
      hniNavLinks?.forEach(function (link) {
        link.classList.remove("active");
      });
      hniNavLinks[index]?.classList.add("active");
    }
  });
}
window.addEventListener("scroll", updateCenterDiv);
// updateCenterDiv();
