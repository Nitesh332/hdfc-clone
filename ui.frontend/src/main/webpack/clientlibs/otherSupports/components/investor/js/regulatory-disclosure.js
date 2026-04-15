import { getYearlyReports } from "./api";

document.addEventListener("DOMContentLoaded", function () {
    function discloruserSwiper() {
        try {
            var discloruserWrap = document.querySelector(".regulatory-disclosures .kisan-dhan-btns");
            if (discloruserWrap) {
                var swiperContainer = document.querySelector(".regulatory-disclosures .kisan-dhan-btns");
                var swiperButtonPrev = swiperContainer?.querySelector(".swiper-button-prev");
                var swiperButtonNext = swiperContainer?.querySelector(".swiper-button-next");
                if (swiperButtonPrev) {
                    discloruserWrap.insertAdjacentElement("afterend", swiperButtonPrev);
                }
                if (swiperButtonNext) {
                    discloruserWrap.insertAdjacentElement("afterend", swiperButtonNext);
                }
            }
        } catch (error) { }
    }

    discloruserSwiper();
    document.querySelectorAll('.pdfCompClick button').forEach(function (eachClick) {
        eachClick.addEventListener('click', function (e) {
            if (e.currentTarget.closest('.regulatory-disclosures')) {
                e.currentTarget.closest('.regulatory-disclosures').querySelector('.accordDate').textContent = `January - December ${e.currentTarget.getAttribute('data-tabs').split('.year')[1]}`;
            }
            var selectedYear = e.target.getAttribute('data-tabs').split('.year')[1];
            var rootPath = e.target.closest('.mainDataHolder').getAttribute('rootPath');
            var triggeredBy = e.target.closest('.mainDataHolder').getAttribute('id');
            getYearlyReports(rootPath, selectedYear, triggeredBy)
        })
    })


    var tabs = document.querySelectorAll(".regulatory-disclosures .agri-tabs-wrap .swiper-slide");
    var swiperContainer = document.querySelector(".regulatory-disclosures .swiper-container");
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
                var activateParent= activeChild.closest(".investor-tabpanel").querySelector(".cmp-tabs__tabpanel--active");
                activateParent.querySelector(".accordion-faq-block").classList.add("active");
                activateParent.querySelector(".faq-accordion_item").classList.add("active");
                activateParent.querySelector(".accordion-faq_content").classList.add("active");
            }

            event.preventDefault();
            tab.focus();

            setTimeout(() => {
                const parentLi = document.querySelector('.regulatory-disclosures .agri-tabs-wrap .swiper-slide.swiper-slide-active');
                const parentContainer = parentLi.parentNode;
                const index = Array.from(parentContainer.children).indexOf(parentLi);
                swiperContainer.swiper.slideTo(index);
            }, 300);

        });
    });
});

export function shareDrop(container) {
    if (container.classList.contains('mainDataHolder')) {
        var shareButtons = container.closest('.stakeholder ').querySelector('.news-pdf-section').querySelectorAll(".social-share-links");
    } 
    else if (container.closest(".news-pdf-section")) {
        var shareButtons = container.closest(".news-pdf-section").querySelectorAll(".social-share-links");
    }
    else {
        var shareButtons = container.closest(".share-container").querySelectorAll(".social-share-links");
    }
    // Add click event listener to each share button
    shareButtons.forEach(function (shareButton) {
        shareButton.removeEventListener("click", clickTriggered);
        shareButton.addEventListener("click", clickTriggered);
        function clickTriggered(event) {
            event.preventDefault();
            var dropdown = shareButton.closest(".social-content-wrapper");
            if (dropdown) {
                dropdown = dropdown.querySelector(".sharedropdown");
                dropdown.classList.toggle("show");
            }
        }
    });

    // Close dropdown when clicking outside
    window.addEventListener("click", function (event) {
        shareButtons.forEach(function (shareButton) {
            var dropdown = shareButton.closest(".social-content-wrapper");
            if (dropdown) {
                dropdown = dropdown.querySelector(".sharedropdown");
                if (dropdown && dropdown.classList.contains("show") && !shareButton.contains(event.target) && !dropdown.contains(event.target)) {
                    dropdown.classList.remove("show");
                }
            };

        });
    });
}