import AOS from "aos";
import 'aos/dist/aos.css';
import { aosApply } from "../../../../common/components/aos/js/aos";
import { addManualAnimation } from "../../../../category/components/whatsNewSwiper/js/ccWhatsNew";

const INITIAL_VISIBLE_COUNT = 7;
const ITEMS_PER_CLICK = 3;

// document.addEventListener("DOMContentLoaded", function () {

//   let panels = document.querySelectorAll('.detailed-accordion .cmp-accordion__panel');
  
//   panels.forEach((panel, index) => {
//     panel.setAttribute('aria-hidden', index === 0 ? 'false' : 'true');
//     if(index === 0){
//       panel.closest(".cmp-accordion__item").querySelector(".cmp-accordion__button").setAttribute('aria-expanded', 'true');
//     }
//   });
// });


document.addEventListener("DOMContentLoaded", function () {

  setTimeout(() => {
    let items = document.querySelectorAll('.detailed-accordion .cmp-accordion__item');
    
    items.forEach((item, index) => {
      const panel = item.querySelector('.cmp-accordion__panel');
      const btn = item.querySelector('.cmp-accordion__button');

      const isFirst = index === 0;

      // ✅ Panel state
      panel.setAttribute('aria-hidden', isFirst ? 'false' : 'true');

      // ✅ Button state
      btn.setAttribute('aria-expanded', isFirst ? 'true' : 'false');
    });

  }, 300); // try 0 first

});

function getVisibleCount(items) {
  return Array.from(items).filter((item) => !item.classList.contains("hidden")).length;
}

function revealAccordionItemsInBatches(detailedAccordion, targetItem) {
  if (!detailedAccordion || !targetItem) {
    return;
  }

  const allItems = detailedAccordion.querySelectorAll(".cmp-accordion__item");
  const itemIndex = Array.from(allItems).indexOf(targetItem);
  if (itemIndex === -1) {
    return;
  }

  let requiredVisibleCount = INITIAL_VISIBLE_COUNT;
  const targetPosition = itemIndex + 1;
  if (targetPosition > INITIAL_VISIBLE_COUNT) {
    requiredVisibleCount = INITIAL_VISIBLE_COUNT + Math.ceil((targetPosition - INITIAL_VISIBLE_COUNT) / ITEMS_PER_CLICK) * ITEMS_PER_CLICK;
  }
  requiredVisibleCount = Math.min(requiredVisibleCount, allItems.length);

  allItems.forEach((item, index) => {
    if (index < requiredVisibleCount) {
      item.classList.remove("hidden");
      item.classList.add("visible");
    } else {
      item.classList.remove("visible");
      item.classList.add("hidden");
    }
  });

  const viewMoreBtn = detailedAccordion.querySelector(".loadmore-item");
  const textSpan = viewMoreBtn?.querySelector(".cmp-button-cta__text");
  if (viewMoreBtn && textSpan) {
    if (requiredVisibleCount >= allItems.length) {
      textSpan.textContent = "View Less";
      viewMoreBtn.classList.remove("more");
      viewMoreBtn.classList.add("less");
    } else {
      textSpan.textContent = "View More";
      viewMoreBtn.classList.remove("less");
      viewMoreBtn.classList.add("more");
    }
  }

  detailedAccordion.setAttribute("data-current-index", String(requiredVisibleCount));
}


var heightHeader = parseInt(

  window?.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
);
let detailAccordions = document.querySelectorAll(".more-detail-accordion");
if (detailAccordions.length > 0) {
  moreAccordionLoadMore(detailAccordions);
} else {
  accordionLoadmore();
}

let cmpAccordion = document.querySelectorAll(".cmp-accordion");
let flag = false;
cmpAccordion.forEach((elem) => {
  let accClass = elem.classList.contains('accOptimize');
  if (accClass) {
    const handleMouseMove = (event) => {
      if (window.innerWidth <= 768) {
        if (event.target.closest(".cmp-accordion__button,.cmp-title__text") != null) {
          flag = true;
        }
      } 
      accordion();
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("pointermove", handleMouseMove);
      document.removeEventListener("touchstart", handleMouseMove);

    };

    if (window.innerWidth > 768) {
      setTimeout(() => {
        document.addEventListener("mousemove", handleMouseMove);
      }, 1000);
    } else {
      setTimeout(() => {
        document.addEventListener("pointermove", handleMouseMove);
      }, 1000);
      setTimeout(() => {
        document.addEventListener("touchstart", handleMouseMove);
      }, 1000);
    }


  } else {
    accordion();
  }
});

function accordion() {
  const accordions = document.querySelectorAll('.accordion');
  accordions.forEach(function (accordion) {
    const triggers = accordion.querySelectorAll('.cmp-accordion__item .cmp-accordion__button');
    let activeToggle;
    const accordionItems = accordion.querySelectorAll('.cmp-accordion__item');

    if (!flag) {
      let isCheckeBoxTrue = accordion?.querySelector("[data-accordion-checkbox]")?.getAttribute('data-accordion-checkbox')==='true';
      // const firstItem = window.location.hash && isCheckeBoxTrue? accordion.querySelector(window.location.hash) : accordionItems[0]

      const firstItem = (() => {
          if (!window.location.hash || !isCheckeBoxTrue) {
            return accordionItems[0];
          }
        const hashTarget = accordion.querySelector(window.location.hash);
          if (!hashTarget) return accordionItems[0];

        const targetItem = hashTarget.closest('.cmp-accordion__item');
        
        // Make sure the item is visible before opening it
        if (targetItem && targetItem.classList.contains('hidden')) {
          targetItem.classList.remove('hidden');
          targetItem.classList.add('visible');
          
          // Expand view more section if accordion is in hidden area
          const detailedAccordion = targetItem.closest('.detailed-accordion, .more-detail-accordion');
          revealAccordionItemsInBatches(detailedAccordion, targetItem);
        }
        
        return targetItem || accordionItems[0];
      })();


      if(isCheckeBoxTrue){
        document.querySelectorAll('[data-aos]').forEach(el => {
      // el.style.opacity = '1';
      el.classList.add("aos-animate");
      });
      }
      if (firstItem && !accordion.classList.contains("accordion-sticky")) {
        const firstHeaderButton = firstItem.querySelector('.cmp-accordion__button');
        const firstPanel = firstItem.querySelector('.cmp-accordion__panel');
        if (firstPanel.classList.contains('cmp-accordion__panel--hidden')) {
          firstPanel.classList.remove('cmp-accordion__panel--hidden');
        }
        firstHeaderButton.parentElement.classList.add('active');
        firstHeaderButton.classList.add('active');
        firstPanel.classList.add('active');
        firstHeaderButton.setAttribute('aria-expanded', 'true');
        // firstPanel.setAttribute('aria-hidden', 'false');
        
        // Scroll to the accordion item if it was opened from hash
        if (window.location.hash && isCheckeBoxTrue) {
          const scrollToTarget = () => {
            requestAnimationFrame(() => {
              let scrollviewport = document.querySelector('.stickyWrapper');
              if (scrollviewport) {
                var scrollPositionTop =
                  firstHeaderButton.getBoundingClientRect().top +
                  (window.pageYOffset - heightHeader) - scrollviewport.offsetHeight - 10;
              } else {
                var scrollPositionTop =
                  firstHeaderButton.getBoundingClientRect().top +
                  (window.pageYOffset - heightHeader) - 5;
              }
              window.scrollTo(0, scrollPositionTop);
            });
          };
          
          // Wait for page to fully load including images
          if (document.readyState === 'complete') {
            setTimeout(scrollToTarget, 300);
          } else {
            window.addEventListener('load', () => {
              setTimeout(scrollToTarget, 300);
            });
          }
        }
      }
    }
    triggers &&
      triggers.forEach((trigger) => {
        trigger.collapseTarget = trigger.parentElement.nextElementSibling;

        trigger.collapseTarget &&
          trigger.collapseTarget.classList.contains("active") &&
          (activeToggle = trigger);

        const isExpanded = trigger.collapseTarget.classList.contains('active');
        trigger.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');

        trigger.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopImmediatePropagation();

          toggle(trigger);
        });

        trigger.addEventListener("keydown", (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            event.stopImmediatePropagation();
            toggle(trigger);
          }
        });
      });
    function toggle(trigger) {
      console.log("Toggle Fucntion worked!!");
      if (trigger.collapseTarget.classList.contains("active")) {
        close(trigger);
        activeToggle = null;
      } else {
        if (activeToggle && activeToggle.collapseTarget) {
          var newActive = trigger.closest('.accordion').querySelectorAll(".cmp-accordion__button.active");
          newActive.forEach(function (elem) {
            close(elem)
          })
        }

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
      trigger.setAttribute('aria-expanded', 'false');
      trigger.collapseTarget.setAttribute('aria-hidden', 'true');

      setTimeout(() => {
        trigger.collapseTarget.style.height = null;
      }, 0);

      let viewMoreBtn = trigger.closest('.detailed-accordion')?.querySelector('.btn-viewmore .cmp-button-cta');
      if (viewMoreBtn) {
        viewMoreBtn.setAttribute("data-aos-offset", -400);
      }
      aosApply();
      AOS.refresh();

    }

    function open(trigger) {
      trigger.collapseTarget.classList?.remove("cmp-accordion__panel--hidden")
      trigger.classList.add("active");
      trigger.parentElement.classList.add("active");
      trigger.setAttribute('aria-expanded', 'true');
      trigger.collapseTarget.setAttribute('aria-hidden', 'false');
      
      // Check if the accordion being opened is in the hidden section
      const accordionItem = trigger.closest('.cmp-accordion__item');
      if (accordionItem && accordionItem.classList.contains('hidden')) {
        accordionItem.classList.remove('hidden');
        accordionItem.classList.add('visible');
        
        // Expand view more section
        const detailedAccordion = accordionItem.closest('.detailed-accordion, .more-detail-accordion');
        revealAccordionItemsInBatches(detailedAccordion, accordionItem);
      }

      setTimeout(() => {
        setHeight(trigger.collapseTarget);
        trigger.collapseTarget.classList.add("active");
      }, 0);

      // Remove height when end open transition
      trigger.collapseTarget.addEventListener("transitionend", ({ target }) => {
        AOS.refresh();
        if (!target.classList.contains("active")) return;
        target.style.height = null;
        let scrollviewport = document.querySelector('.stickyWrapper');
        if (scrollviewport) {
          var scrollPositionTop =
            trigger.getBoundingClientRect().top +
            (window.pageYOffset - heightHeader) - scrollviewport.offsetHeight - 10;
        } else {
          var scrollPositionTop =
            trigger.getBoundingClientRect().top +
            (window.pageYOffset - heightHeader) - 5;
        }
        window.scrollTo(500, scrollPositionTop);
      });
      let viewMoreBtn = trigger.closest('.detailed-accordion')?.querySelector('.btn-viewmore .cmp-button-cta');
      if (viewMoreBtn) {
        viewMoreBtn.setAttribute("data-aos-offset", 550);
      }
      aosApply();
      AOS.refresh();
    }

    

    function setHeight(target) {
      target.style.height = target.scrollHeight + "px";
    }
  })
  flag = false;
}



function toggleReadMore(event) {
  event.preventDefault();
  const content = event.target.parentElement.previousElementSibling.querySelector(".accordion-description");
  content?.classList.toggle("expanded");
  event.target.textContent = content.classList.contains("expanded")
    ? "Read Less"
    : "Read More";
}

function focusFirstFaqAccordionButton(referenceElement) {
  const faqButtons = Array.from(
    document.querySelectorAll(".faq-accordion .cmp-accordion__header .cmp-accordion__button")
  ).filter((button) => button.offsetParent !== null);

  if (!faqButtons.length) {
    return false;
  }

  const referenceTop = referenceElement?.getBoundingClientRect().top || 0;
  const nextFaqButton = faqButtons.find(
    (button) => button.getBoundingClientRect().top >= referenceTop
  ) || faqButtons[0];

  nextFaqButton.focus();
  return true;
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
  const detailedAccordionContainer = document.querySelector(".detailed-accordion");
  const accordionButtons = document.querySelectorAll(".detailed-accordion .cmp-accordion__header .cmp-accordion__button");
  var initiallyVisibleCount = INITIAL_VISIBLE_COUNT;
  var currentIndex = initiallyVisibleCount;
  var itemsPerClick = ITEMS_PER_CLICK;

  accloadMoreBtn?.classList.remove("less");
  accloadMoreBtn?.classList.add("more");

  accordionItems.forEach((item, index) => {
    if (!item.closest(".detailed-accordion-inner")) {
      item.classList.add(index < initiallyVisibleCount ? "visible" : "hidden");
    } else {
      item.classList.add("visible")
    }
  });


  const updateFocusAfterTab = (button, index) => {
    currentIndex = getVisibleCount(accordionItems);
    const lastVisibleIndex = currentIndex - 1;
    if (index === lastVisibleIndex) {
      if ((!accloadMoreBtn || accloadMoreBtn.offsetParent === null) && focusFirstFaqAccordionButton(button)) {
        return true;
      }
      if (accloadMoreBtn && typeof accloadMoreBtn.focus === "function") {
        accloadMoreBtn.focus();
        return true;
      } else {
        const nextButton = accordionButtons[index + 1];
        if (nextButton) {
          nextButton.focus();
          return true;
        } else {
          return focusFirstFaqAccordionButton(button);
        }
      }
    } else {
      const nextButton = accordionButtons[index + 1];
      if (nextButton) {
        nextButton.focus();
        return true;
      }
    }

    return false;
  };

  accordionButtons?.forEach((button, index) => {
    button.addEventListener("keydown", function (event) {
      if (event.key === "Tab") {
        if (event.shiftKey) {
          return;
        }

        const isActive = button.classList.contains("active");
        const isLastItem = index === accordionButtons.length - 1;
        if (isActive) {
          // let content = button.nextElementSibling;
          let content = button.closest(".cmp-accordion__item").querySelector(".cmp-accordion__panel");
          let nextFocusable = content.querySelector('[tabindex="0"]');
          if (nextFocusable) {
            event.preventDefault();
            nextFocusable.focus();
          }
        } else if (!isActive || (isActive && isLastItem)) {
          const focusHandled = updateFocusAfterTab(button, index);
          if (focusHandled) {
            event.preventDefault();
          }
        }
      }
    });
  });

  accloadMoreBtn?.addEventListener("click", function (event) {
    event.preventDefault();
    currentIndex = getVisibleCount(accordionItems);
    const isLessState = accloadMoreBtn.classList.contains('less') || currentIndex >= accordionItems.length;
    
    // Check if button is in "less" state (all items are visible)
    if (isLessState) {
      // Collapse to initial state
      accordionItems.forEach((item, index) => {
        if (index >= initiallyVisibleCount)
          item.classList.replace("visible", "hidden");
      });
      currentIndex = initiallyVisibleCount;
      detailedAccordionContainer?.setAttribute("data-current-index", String(currentIndex));
      textSpan.textContent = "View More";
      accloadMoreBtn.classList.remove("less");
      accloadMoreBtn.classList.add("more");
      accordionButtons[initiallyVisibleCount - 1]?.focus();

      let header = document.querySelector('.desktop-header');
      let headerLevel2 = document.querySelector('.desktop-header .submenu');
      let stickyBar = document.querySelector('.sticky-bar');
      let mobileHeader = document.querySelector('.header-mobile');

      const headerHeight = header ? header.offsetHeight : 0;
      console.log(headerHeight);
      const headerInnerHeight = headerLevel2 ? headerLevel2.offsetHeight : 0;
      console.log(headerInnerHeight);

      const stickyBarHeight = stickyBar ? stickyBar.offsetHeight : 0;
      console.log(stickyBarHeight);

      const mobileHeaderHeight = mobileHeader ? mobileHeader.offsetHeight : 0;
      console.log(mobileHeaderHeight);

      const detailedAccordion = event.currentTarget.closest(".detailed-accordion, .more-detail-accordion");
      if (detailedAccordion) {
        const sectionTop = detailedAccordion.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight);
        window.scrollTo({ top: sectionTop, behavior: "smooth" });
      }
    } else if (currentIndex < accordionItems.length) {
      // Show more items
      var itemsToShow = Math.min(
        itemsPerClick,
        accordionItems.length - currentIndex
      );
      for (let i = 0; i < itemsToShow; i++) {
        accordionItems[currentIndex++].classList.replace("hidden", "visible");
      }
      detailedAccordionContainer?.setAttribute("data-current-index", String(currentIndex));
      if (currentIndex >= accordionItems.length) {
        textSpan.textContent = "View Less";
        accloadMoreBtn.classList.remove("more");
        accloadMoreBtn.classList.add("less");
      }
      accordionButtons[currentIndex - itemsToShow].focus();
    }
  });

}

function moreAccordionLoadMore(children) {
  children.forEach(function (child) {

    const accloadMoreBtn = child.querySelector(".loadmore-item");
    const textSpan = accloadMoreBtn?.querySelector(".cmp-button-cta__text") ? accloadMoreBtn.querySelector(".cmp-button-cta__text") : '';
    const accordionItems = child.querySelectorAll(".cmp-accordion__item");
    const accordionButtons = child.querySelectorAll(".cmp-accordion__header .cmp-accordion__button");
    var initiallyVisibleCount = INITIAL_VISIBLE_COUNT;
    var currentIndex = initiallyVisibleCount;
    var itemsPerClick = ITEMS_PER_CLICK;

    accloadMoreBtn?.classList.remove("less");
    accloadMoreBtn?.classList.add("more");

    accordionItems.forEach((item, index) => {
      if (!item.closest(".detailed-accordion-inner")) {
        item.classList.add(index < initiallyVisibleCount ? "visible" : "hidden");
      } else {
        item.classList.add("visible")
      }
    });


    const updateFocusAfterTab = (button, index) => {
      currentIndex = getVisibleCount(accordionItems);
      const lastVisibleIndex = currentIndex - 1;
      if (index === lastVisibleIndex) {
        if ((!accloadMoreBtn || accloadMoreBtn.offsetParent === null) && focusFirstFaqAccordionButton(button)) {
          return true;
        }
        // Last visible item, focus the load more button
        if (accloadMoreBtn && typeof accloadMoreBtn.focus === "function") {
          accloadMoreBtn.focus();
          return true;
        } else {
          return focusFirstFaqAccordionButton(button);
        }
      } else {
        // Otherwise, focus the next accordion item
        const nextButton = accordionButtons[index + 1];
        if (nextButton) {
          nextButton.focus();
          return true;
        }
      }

      return false;
    };

    accordionButtons?.forEach((button, index) => {
      button.addEventListener("keydown", function (event) {
        if (event.key === "Tab") {
          if (event.shiftKey) {
            return;
          }

          const isActive = button.classList.contains("active");
          const isLastItem = index === accordionButtons.length - 1;
          if (isActive) {
            // Handle forward tab within active accordion content
            // let content = button.nextElementSibling;
            let content = button.closest(".cmp-accordion__item").querySelector(".cmp-accordion__panel");
            let nextFocusable = content.querySelector('[tabindex="0"]');
            if (nextFocusable) {
              event.preventDefault();
              nextFocusable.focus();
            }
          } else if (!isActive || (isActive && isLastItem)) {
            // Handle tabbing out of accordion for non-active items or the last item
            const focusHandled = updateFocusAfterTab(button, index);
            if (focusHandled) {
              event.preventDefault();
            }
          }
          // Allow default behavior for Shift + Tab and other cases
        }
      });
    });

    accloadMoreBtn?.addEventListener("click", function (event) {
      event.preventDefault();
      currentIndex = getVisibleCount(accordionItems);
      const isLessState = accloadMoreBtn.classList.contains('less') || currentIndex >= accordionItems.length;
      
      // Check if button is in "less" state (all items are visible)
      if (isLessState) {
        // Showing less items (resetting to initial state)
        accordionItems.forEach((item, index) => {
          if (index >= initiallyVisibleCount)
            item.classList.replace("visible", "hidden");
        });
        currentIndex = initiallyVisibleCount;
        child.setAttribute("data-current-index", String(currentIndex));
        textSpan.textContent = "View More";
        accloadMoreBtn.classList.remove("less");
        accloadMoreBtn.classList.add("more");
        accordionButtons[initiallyVisibleCount - 1]?.focus();

        let header = document.querySelector('.desktop-header');
        let headerLevel2 = document.querySelector('.desktop-header .submenu');
        let stickyBar = document.querySelector('.sticky-bar');
        let mobileHeader = document.querySelector('.header-mobile');

        const headerHeight = header ? header.offsetHeight : 0;
        console.log(headerHeight);
        // Get the height of the sticky bar if it exists
        const headerInnerHeight = headerLevel2 ? headerLevel2.offsetHeight : 0;
        console.log(headerInnerHeight);

        const stickyBarHeight = stickyBar ? stickyBar.offsetHeight : 0;
        console.log(stickyBarHeight);

        const mobileHeaderHeight = mobileHeader ? mobileHeader.offsetHeight : 0;
        console.log(mobileHeaderHeight);

        const detailedAccordion = event.currentTarget.closest(".detailed-accordion, .more-detail-accordion");
        if (detailedAccordion) {
          const sectionTop = detailedAccordion.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight);
          window.scrollTo({ top: sectionTop, behavior: "smooth" });
        }
      } else if (currentIndex < accordionItems.length) {
        // Showing more items
        var itemsToShow = Math.min(
          itemsPerClick,
          accordionItems.length - currentIndex
        );
        for (let i = 0; i < itemsToShow; i++) {
          accordionItems[currentIndex++].classList.replace("hidden", "visible");
        }
        child.setAttribute("data-current-index", String(currentIndex));
        if (currentIndex >= accordionItems.length) {
          textSpan.textContent = "View Less";
          accloadMoreBtn.classList.remove("more");
          accloadMoreBtn.classList.add("less");
        }
        accordionButtons[currentIndex - itemsToShow].focus();
      }
    });
  })
}

window.addEventListener('scroll', function () {
  try {
    addManualAnimation(document.querySelector(".btn-viewmore"), ".loadmore-item", 768)
  } catch (e) {

  }
});
