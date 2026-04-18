/* Select dropdown on banner*/

const optionMenus = document.querySelectorAll(".bmc-selector-wraplist");

window.addEventListener("click", (event) => {
  optionMenus.forEach((optionMenu) => {
    if (!optionMenu.contains(event.target)) {
      optionMenu.classList.remove("active");
    }
  });
});

optionMenus.forEach((optionMenu) => {
  const selectBtn = optionMenu.querySelector(".select-btn");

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



// document.body.addEventListener("focusin", handleFocusChange);
