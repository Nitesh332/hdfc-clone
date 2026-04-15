/* Select dropdown on banner*/
import AOS from "aos";
import { aosApply } from "../../../../common/components/aos/js/aos";
import { addManualAnimation } from "../../../../category/components/whatsNewSwiper/js/ccWhatsNew";

const optionMenus = document.querySelectorAll(".bmc-selector-wraplist");

window.addEventListener("click", (event) => {
  optionMenus.forEach((optionMenu) => {
    if (!optionMenu.contains(event.target)) {
      optionMenu.classList.remove("active");
    }
  });
});

optionMenus.forEach((optionMenu) => {
  const selectBtn = optionMenu.querySelector(".bmc-selector-wraplist .bmc-select-btn");

  selectBtn.addEventListener("click", () => {
    optionMenus.forEach((menu) => {
      if (menu !== optionMenu) {
        menu.classList.remove("active");
      }
    });
    optionMenu.classList.toggle("active");
  });

  // options.forEach((option) => {
  //   option?.addEventListener("click", () => {
  //     let selectedOption = option.querySelector(".option-text")?.innerText;
  //     sBtn_text.innerText = selectedOption;
  //     optionMenu.classList.remove("active");
  //   });
  // });
});



document.addEventListener('DOMContentLoaded', function () {
  const checkboxes = document.querySelectorAll('.helpUsCb');

  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function () {
      const checkedMatches = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.closest('.custom-checkbox').dataset.match);

      const allContainers = document.querySelectorAll('.money-choice-main-container');

      allContainers.forEach(container => {
        const cmpEl = container.querySelector(".cmp-container[id]");
        if (!cmpEl) return; // skip if no component found

        const compId = cmpEl.id;

        // ✅ If no checkbox is checked, show all
        if (checkedMatches.length === 0 || checkedMatches.includes(compId)) {
          container.style.display = 'block';
        } else {
          container.style.display = 'none';
        }

        if (typeof AOS !== "undefined") {
          aosApply();
          AOS.refresh();
        }

      });

      // Toggle "active" class on <li>
      checkboxes.forEach(cb => {
        const li = cb.closest('li.select-option');
        if (li) {
          li.classList.toggle('active', cb.checked);
        }
      });
    });
  });
});





// document.body.addEventListener("focusin", handleFocusChange);
