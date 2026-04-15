// get header height
const desktoph = document.getElementById("desktop-header");
const headermobile = document.querySelector(".header-mobile");
const navLevel2Wrapp = document.querySelector(".navLevel2Wrapp");
const desktophHeight = desktoph.offsetHeight;
const headermobileHeight = headermobile.offsetHeight;
const navLevel2WrappHeight = navLevel2Wrapp.offsetHeight;
const headerHeight = parseInt(
  window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
);
let windowWidth = window.innerWidth;

// on scroll add/remove sticky class
// document.addEventListener("DOMContentLoaded", function () {
//     const stickyComponent = document.querySelector(".js_categoryLoan");
//     const stickyClass = "sticky";
//     const boundingBox = stickyComponent.getBoundingClientRect();

//     const offsetleft = boundingBox.left;
//     const offsetTop = (boundingBox.top + window.scrollY) - headerHeight;
//     const stickysectionWrap = document.querySelector(".stickysectionWrap");

//     window.addEventListener("scroll", function () {
//         if (window.scrollY >= offsetTop) {
//             stickyComponent.classList.add(stickyClass);
//             if (windowWidth > 991) {
//                 stickyComponent.style.left = offsetleft + 'px';
//             }
//             else{
//                 stickyComponent.removeAttribute('style');
//             }
//         }
//         else {
//             stickyComponent.classList.remove(stickyClass);
//             stickyComponent.style.left = '0';
//         }
//         if (stickysectionWrap.getBoundingClientRect().bottom <= window.innerHeight - 200) {
//             stickyComponent.classList.remove(stickyClass);
//             stickyComponent.style.left = '0';
//         }
//     });
//     window.addEventListener('resize', function () {
//         windowWidth = window.innerWidth;
//         if (window.matchMedia('(orientation: portrait)').matches || window.matchMedia('(orientation: landscape)').matches) {
//             this.setTimeout(function () {

//                 if (windowWidth > 991) {
//                     stickyComponent.style.left = offsetleft + 'px';
//                 }
//                 else{
//                     stickyComponent.removeAttribute('style');
//                 }
//             },200)
//         }
//     });

// });

console.log("stickhy")

// on click sticky nav move to perticylar element
document.addEventListener("DOMContentLoaded", function () {
  // Get all anchor links with the class "scroll-link"
  const scrollLinks = document.querySelectorAll('.js_clicktoScroll[href^="#"]');

  // Add click event listeners to each anchor link
  scrollLinks.forEach(function (scrollLink) {
    scrollLink.addEventListener("click", function (event) {
      event.preventDefault();
      window.removeEventListener("scroll", updateCenterDiv);
      // Get the target element ID from the href attribute
      const targetId = scrollLink.getAttribute("href").substring(1);
      // Find the target element
      const targetElement = document.getElementById(targetId);
      let targetPosition =
        targetElement.getBoundingClientRect().top +
        window.scrollY -
        headerHeight;
      if (targetElement) {
        // Scroll to the target element
        if(windowWidth == 1366){
          targetPosition = targetPosition - 73;
        }else if(windowWidth < 768){
          targetPosition = targetPosition - 120;
        }
        window.scrollTo({ top: targetPosition, behavior: "smooth" });
        scrollLinks.forEach((link) => link.classList.remove("active"));
        scrollLink.classList.add("active");
        // Detach the scroll event listener

        // Re-enable the scroll event listener after 2 seconds (2000 milliseconds)
        setTimeout(function () {
          window.addEventListener("scroll", updateCenterDiv);
        }, 1000);
      }
    });
  });

  const divs = document.querySelectorAll(".ll-pannel-Outer");

  function isCenterInViewport(el) {
    const rect = el.getBoundingClientRect();
    let center = 0;
    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight;
    if (windowWidth < 1400) {
      center = rect.top + rect.height / 1.5;
    } 
    else {
      center = rect.top + rect.height / 1;
    }

    return center > 0 && center < viewportHeight;
  }
  function updateCenterDiv() {
    divs.forEach((div, index) => {
      if (isCenterInViewport(div)) {
        scrollLinks.forEach(function (link) {
          // scrollLinks.forEach((otherLink) =>
          // );
          link.classList.remove("active")
          scrollLinks[index].classList.add("active");
        });
      }
    });
  }
  window.addEventListener("scroll", updateCenterDiv);
  updateCenterDiv();
});
