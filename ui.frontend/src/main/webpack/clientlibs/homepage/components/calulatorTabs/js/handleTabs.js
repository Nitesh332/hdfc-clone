var tabs=document.querySelectorAll(".calculator-tablist ol li");
tabs?.forEach(function (tab, tabIndex) {
    tab.setAttribute("tabindex", tabIndex === 0 ? 0 : -1); // Set initial tabindex
  
    try {
      tab.addEventListener("click", function (event) {
        tabs.forEach(function (t, i) {
          t.setAttribute("tabindex", i === tabIndex ? 0 : -1); // Update tabindex for all tabs
        });
        event.preventDefault();
        tab.focus();
        var containerWidth = event.target.closest(".cmp-tabs__tablist").clientWidth;
        var tabOffset = event.target.closest(".cmp-tabs__tab").offsetLeft;
        var tabWidth = event.target.closest(".cmp-tabs__tab").clientWidth;
        var scrollPosition = tabOffset - (containerWidth - tabWidth) / 2;
        event.target.closest(".cmp-tabs__tablist")?.scrollTo({
          left: scrollPosition,
        });
        // index = tabIndex;
      });
    } catch (e) { console.log(e); }
});