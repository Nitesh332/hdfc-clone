var tabs=document.querySelectorAll(".neverMiss-tab ul li")
tabs?.forEach(function (tab, tabIndex) {
    tab.setAttribute("tabindex", tabIndex === 0 ? 0 : -1); // Set initial tabindex
  
    try {
      tab.addEventListener("click", function (event) {
        tabs.forEach(function (t, i) {
          t.setAttribute("tabindex", i === tabIndex ? 0 : -1); // Update tabindex for all tabs
        });
        event.preventDefault();
        tab.focus();
        this.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
        // index = tabIndex;
      });
    } catch (e) { console.log(e) }
});