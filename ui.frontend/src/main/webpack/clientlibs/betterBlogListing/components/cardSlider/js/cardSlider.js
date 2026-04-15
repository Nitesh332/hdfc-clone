let tabs = document.querySelectorAll(".moneychoice-tab .cmp-tabs__tablist li");
tabs?.forEach(function (tab) {
  try {
    tab.addEventListener("click", function (event) {
      event.preventDefault();
      tab.focus();
      let containerWidth = event.target.closest(".cmp-tabs__tablist")?.clientWidth;
      let tabOffset = event.target.closest(".cmp-tabs__tab").offsetLeft;
      let tabWidth = event.target.closest(".cmp-tabs__tab").clientWidth;
      let scrollPosition = tabOffset - (containerWidth - tabWidth) / 2;
      event.target.closest(".cmp-tabs__tablist")?.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
    });
  } catch (e) { console.log(e); }
});
