import AOS from "aos";
import 'aos/dist/aos.css';
import { aosApply } from "../../../../common/components/aos/js/aos";
import { addManualAnimation } from "../../../../category/components/whatsNewSwiper/js/ccWhatsNew";

var heightHeader = parseInt(
  window?.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
);

accordionLoadmore();
// accreadmoreBtn();
accordion();
function accordion() {
  const accordions = document.querySelectorAll('.accordion');
  accordions.forEach(function (accordion) {
    const triggers = accordion.querySelectorAll('.cmp-accordion__item .cmp-accordion__button');
    let activeToggle;
    const accordionItems = accordion.querySelectorAll('.cmp-accordion__item');
    const firstItem = accordionItems[0];
    if (firstItem) {
      const firstHeaderButton = firstItem.querySelector('.cmp-accordion__button');
      const firstPanel = firstItem.querySelector('.cmp-accordion__panel');
      if (firstPanel.classList.contains('cmp-accordion__panel--hidden')) {
        firstPanel.classList.remove('cmp-accordion__panel--hidden');
      }
      firstHeaderButton.parentElement.classList.add('active');
      firstHeaderButton.classList.add('active');
      firstPanel.classList.add('active');
    }

    triggers &&
      triggers.forEach((trigger) => {
        trigger.collapseTarget = document.getElementById(trigger.parentElement.nextElementSibling.id)

        trigger.collapseTarget &&
          trigger.collapseTarget.classList.contains("active") &&
          (activeToggle = trigger);

        trigger.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          toggle(trigger);

        });
      });
    function toggle(trigger) {
      if (trigger.collapseTarget.classList.contains("active")) {
        close(trigger);
        activeToggle = null;
      } else {
        activeToggle &&
          activeToggle.collapseTarget &&
          close(activeToggle);

        trigger.collapseTarget && (activeToggle = trigger);

        open(trigger);
      }
    }

    function close(trigger) {
      trigger.collapseTarget.classList?.remove("cmp-accordion__panel--hidden")
      setHeight(trigger.collapseTarget);

      trigger.parentElement.classList.remove("active");
      trigger.classList.remove("active");
      trigger.collapseTarget.classList.remove("active");

      setTimeout(() => {
        trigger.collapseTarget.style.height = null;
      }, 0);

      let viewMoreBtn = trigger.closest('.detailed-accordion')?.querySelector('.btn-viewmore .cmp-button-cta');
      if(viewMoreBtn){
        viewMoreBtn.setAttribute("data-aos-offset", -400);
      }
      // trigger.closest('.detailed-accordion')?.querySelector('.btn-viewmore .cmp-button-cta').setAttribute("data-aos-offset", -400);
      aosApply();
      AOS.refresh();

    }

    function open(trigger) {
      trigger.collapseTarget.classList?.remove("cmp-accordion__panel--hidden")
      trigger.classList.add("active");
      trigger.parentElement.classList.add("active");

      setTimeout(() => {
        setHeight(trigger.collapseTarget);
        trigger.collapseTarget.classList.add("active");
      }, 0);

      // Remove height when end open transition
      trigger.collapseTarget.addEventListener("transitionend", ({ target }) => {

        if (!target.classList.contains("active")) return;

        target.style.height = null;
        var scrollPositionTop =
          trigger.getBoundingClientRect().top +
          (window.pageYOffset - heightHeader);
        window.scrollTo(500, scrollPositionTop);
      });
      let viewMoreBtn = trigger.closest('.detailed-accordion')?.querySelector('.btn-viewmore .cmp-button-cta');
      if(viewMoreBtn){
        viewMoreBtn.setAttribute("data-aos-offset", 550);
      }
      // trigger.closest('.detailed-accordion')?.querySelector('.btn-viewmore .cmp-button-cta').setAttribute("data-aos-offset", 550);
      aosApply();
      AOS.refresh();
    }

    function setHeight(target) {
      target.style.height = target.scrollHeight + "px";
    }
  })

}

function toggleReadMore(event) {
  event.preventDefault();
  const content = event.target.parentElement.previousElementSibling.querySelector(".accordion-description");
  content?.classList.toggle("expanded");
  event.target.textContent = content.classList.contains("expanded")
    ? "Read Less"
    : "Read More";
}

// Add event listeners to all read more buttons
const readMoreButtons = document.querySelectorAll(".rmaccordion-link");
readMoreButtons.forEach((button) => {
  button.addEventListener("click", toggleReadMore);
});


function accordionLoadmore() {

  const accloadMoreBtn = document.querySelector(".loadmore-item");
  const textSpan = accloadMoreBtn?.querySelector(".cmp-button-cta__text") ? accloadMoreBtn.querySelector(".cmp-button-cta__text") : '';
  const accordionItems = document.querySelectorAll(".detailed-accordion .cmp-accordion__item");
  const accordionButtons = document.querySelectorAll(".detailed-accordion .cmp-accordion__header .cmp-accordion__button");
  var initiallyVisibleCount = 7;
  var currentIndex = initiallyVisibleCount;
  var itemsPerClick = 3;

  accordionItems.forEach((item, index) => {
    item.classList.add(index < initiallyVisibleCount ? "visible" : "hidden");
  });

  const updateFocusAfterTab = (button, index) => {
    const lastVisibleIndex = currentIndex - 1;
    if (index === lastVisibleIndex) {
      // Last visible item, focus the load more button
      accloadMoreBtn.focus();
    } else {
      // Otherwise, focus the next accordion item
      const nextButton = accordionButtons[index + 1];
      nextButton?.focus();
    }
  };

  accordionButtons.forEach((button, index) => {
    button.addEventListener("keydown", function (event) {
      if (event.key === "Tab") {
        const isActive = button.classList.contains("active");
        const isLastItem = index === accordionButtons.length - 1;
        if (isActive && !event.shiftKey) {
          // Handle forward tab within active accordion content
          event.preventDefault();
          let content = button.nextElementSibling;
          let nextFocusable = content.querySelector('[tabindex="0"]');
          if (nextFocusable) {
            nextFocusable.focus();
          }
        } else if (!isActive || (isActive && isLastItem)) {
          // Handle tabbing out of accordion for non-active items or the last item
          event.preventDefault();
          updateFocusAfterTab(button, index);
        }
        // Allow default behavior for Shift + Tab and other cases
      }
    });
  });

  accloadMoreBtn?.addEventListener("click", function (event) {
    event.preventDefault();
    if (currentIndex < accordionItems.length) {
      // Showing more items
      var itemsToShow = Math.min(
        itemsPerClick,
        accordionItems.length - currentIndex
      );
      for (let i = 0; i < itemsToShow; i++) {
        accordionItems[currentIndex++].classList.replace("hidden", "visible");
      }
      if (currentIndex >= accordionItems.length) {
        textSpan.textContent = "View Less";
        accloadMoreBtn.classList.replace("more", "less");
      }
      accordionButtons[currentIndex - itemsToShow].focus();
    } else {
      // Showing less items (resetting to initial state)
      accordionItems.forEach((item, index) => {
        if (index >= initiallyVisibleCount)
          item.classList.replace("visible", "hidden");
      });
      currentIndex = initiallyVisibleCount;
      textSpan.textContent = "View More";
      accloadMoreBtn.classList.replace("less", "more");
      accordionButtons[initiallyVisibleCount - 1]?.focus();
    }
  });

}


window.addEventListener('scroll', function () {
  try {
    addManualAnimation(document.querySelector(".btn-viewmore"), ".loadmore-item", 768)
  } catch (e) {

  }
});

