

document.addEventListener("DOMContentLoaded", function () {
    try {
        var container = document.querySelector(".corporate-bank-service");
        var swiperBtn = container?.querySelector(".swiper-btn-wrap");
        if (!container.classList.contains("kisanLoans")) {
            if (swiperBtn) {
                container.querySelector(".cbs--box-container .container .grid-left .cmp-container")?.insertAdjacentElement("afterend", swiperBtn);
            }
        }


    } catch (error) {

    }
    var tabs = document.querySelectorAll(".corTrade-tab_slider .cmp-tabs__tablist .cmp-tabs__tab")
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
})
