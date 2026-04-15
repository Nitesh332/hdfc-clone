
document
  .querySelector(".filter-trigger")
  .addEventListener("click", function () {
    this.classList.toggle("active");

    if (this.classList.contains("active")) {
      this.querySelector(".icon").classList.remove("icon-filter2");
      this.querySelector(".icon").classList.add("icon-close");
      this.querySelector(".cmp-button__text").textContent = "Close";
    } else {
      this.querySelector(".icon").classList.remove("icon-close");
      this.querySelector(".icon").classList.add("icon-filter2");
      this.querySelector(".cmp-button__text").textContent = "Filter";
    }
  });

window.addEventListener("click", (event) => {
  document.querySelectorAll(".filter-container").forEach((optionMenu) => {
    if (!optionMenu.contains(event.target)) {
      document.querySelector(".filter-trigger")?.classList.remove("active");
      optionMenu.querySelector(".icon")?.classList.remove("icon-close");
      optionMenu.querySelector(".icon")?.classList.add("icon-filter2");
      if(document.querySelector(".filter-trigger")){
        document.querySelector(".filter-trigger").querySelector(".cmp-button__text").textContent = "Filter";
      }
    }
  });
});