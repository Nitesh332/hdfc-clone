document.addEventListener("DOMContentLoaded", function () {
  bannerslider();
});

function bannerslider() {
  var offerSlider = new Swiper(".offer-card_slider", {
    slidesPerView: 1,
    spaceBetween: 30,
    autoHeight: true,
    loop: false,
    speed: 1000,
    // If navigation buttons are required
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });
}
const optionMenus = document.querySelectorAll(".selector-wraplist");

window.addEventListener("click", (event) => {
  optionMenus.forEach((optionMenu) => {
    if (!optionMenu.contains(event.target)) {
      optionMenu.classList.remove("active");
    }
  });
});

// Function to handle adding 'active' class on Enter key press
const handleEnterKeyPress = (event) => {
  if (event.key === "Enter") {
    const targetElement = event.target;
    if (targetElement.classList.contains("selector-wraplist")) {
      targetElement.classList.add("active");
    }
  }
};

// Add keydown event listeners for elements with tabindex
document.querySelectorAll("[tabindex]")?.forEach((element) => {
  element.addEventListener("keydown", handleEnterKeyPress);
});

optionMenus?.forEach((optionMenu) => {
  const selectBtn = optionMenu.querySelector(".unique-select-btn");
  const options = optionMenu.querySelectorAll(".select-option");
  const sBtn_text = optionMenu.querySelector(".sBtn-text");

  selectBtn?.addEventListener("click", () => {
    optionMenus.forEach((menu) => {
      if (menu !== optionMenu) {
        menu.classList.remove("active");
      }
    });
    optionMenu.classList.toggle("active");
  });

  options?.forEach((option) => {
    option.addEventListener("click", () => {
      let selectedOption = option.querySelector(".option-text").innerText;
      sBtn_text.innerText = selectedOption;
      optionMenu.classList.remove("active");

      try {
        optionMenus.forEach((menu) => {
          let btnWrap = menu.closest(".unique-filterlist").querySelectorAll(".btn-wrap .btn");
  
          if (sBtn_text.textContent.includes("Select Category") || sBtn_text.textContent.includes("Select Option 1")) {
  
            btnWrap.forEach((option) => {
              option.classList.add("disabled");
            });
  
          } else {
            if (menu != optionMenu) {
  
              let text = menu.querySelector(".sBtn-text");
             
              if (text.textContent.includes("Select Category") || text.textContent.includes("Select Option 1")) {
                btnWrap.forEach((option) => {
                  option.classList.add("disabled");
                });
              } else {
                btnWrap.forEach((option) => {
                  option.classList.remove("disabled");
                });
              }
  
            }
          }
        });
      } catch (error) {
        
      }

    });
  });
});

// Function to handle removing 'active' class when focusing on another .selector-wraplist
const handleFocusChange = (event) => {
  const focusedElement = event.target;
  optionMenus?.forEach((optionMenu) => {
    if (focusedElement.classList.contains('unique-select-btn') &&
      !optionMenu.classList.contains('active') &&
      !optionMenu.contains(focusedElement)) {
      // Redirect focus to the next element
      const nextElement = focusedElement.nextElementSibling;
      if (nextElement) {
        nextElement.focus();
      }
    } else if (!optionMenu.contains(focusedElement)) {
      optionMenu.classList.remove("active");
    }
  });
};

document.body.addEventListener("focusin", handleFocusChange);
