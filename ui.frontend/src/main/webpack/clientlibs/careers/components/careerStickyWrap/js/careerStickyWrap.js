

const headerOffset = parseInt(
    window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
); // Height of your sticky header
const sections = document.querySelectorAll('.tab-item-component > .cmp-container');
var hniNavLinks = document.querySelectorAll('.csrStickyWrapper a.careers-navAnchor[href^="#"]');
var swiperTabContainer=document.querySelector(".csrStickyWrapper .swiper-container");
const navContainer = document.querySelector('.csrStickyWrapper .cmp-tabs__tablist');
let windowWidth = window.innerWidth;
//  FOr navigation scroll 
document.addEventListener('DOMContentLoaded', () => {
    let careerStickyWrapper = document.querySelector(".careers-stickywrapper");



    if (careerStickyWrapper) {
        let data = document.querySelectorAll(".tabs-info-data");
        let link = document.querySelectorAll(".careers-navAnchor");

        if (data && link) {
            data.forEach((val, index) => {
                if (val.getAttribute("data-tabwithswiperhref")) {
                    link[index].setAttribute("href", val.getAttribute("data-tabwithswiperhref"));
                }
                if (val.getAttribute("data-tabwithswipertargetvalue")) {
                    link[index].setAttribute("target", val.getAttribute("data-tabwithswipertargetvalue"));
                }
                if (val.getAttribute("data-tabwithswiperactiveclass")) {
                    link[index].classList.add(val.getAttribute("data-tabwithswiperactiveclass"));
                }
            })
        }
    }
    hniNavLinks = document.querySelectorAll('.csrStickyWrapper a.careers-navAnchor[href^="#"]');

    // Function to check which section is in viewport
    function onScroll() {
        let scrollPosition = window.scrollY + headerOffset;

        sections.forEach((section) => {
            if (
                section.offsetTop <= scrollPosition &&
                (section.offsetTop + section.offsetHeight) > scrollPosition
            ) {
                hniNavLinks.forEach((link) => {
                    if (section.getAttribute('id') === link.getAttribute('href').substring(1)) {

                        // Center the parent li of the active link in the nav container
                        const parentLi = link.closest('.swiper-slide');
                        const parentContainer = parentLi.parentNode;
                        const index = Array.from(parentContainer.children).indexOf(parentLi);
                        swiperTabContainer.swiper.slideTo(index);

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

    window.addEventListener('scroll', debounceOnScroll);

    // Smooth scroll with offset
    hniNavLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const targetElement = document.querySelector(targetId);
            const header = document.querySelector('.pageWrapper');
            const headerHeight = parseInt(window.getComputedStyle(header).paddingTop);

            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - headerHeight;

            // Smooth scroll to the calculated position
            // window.scrollTo({
            //   top: offsetPosition,
            //   behavior: 'smooth'
            // });

            // Adjust position after a short delay to ensure correct final position
            setTimeout(() => {
                const finalElementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const finalOffsetPosition = finalElementPosition - (headerHeight + 60);
                window.scrollTo({
                    top: finalOffsetPosition - 20,
                    behavior: 'smooth'
                });
            }, 500);
        });
    });
    // updateCenterDiv();
});


function isCenterInViewport(el) {
    const rect = el.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;

    const center = windowWidth < 1400 ?
        rect.top:
        rect.top;

    return center >= 0 && center <= viewportHeight;
}

function updateCenterDiv() {
    sections.forEach((div, index) => {
        if (isCenterInViewport(div)) {
            hniNavLinks.forEach(function (link) {
                hniNavLinks.forEach((otherLink) =>
                    otherLink.classList.remove("activeClass")
                );
                hniNavLinks[index].classList.add("activeClass");
            });
        }
    });
}


window.addEventListener("scroll", updateCenterDiv);