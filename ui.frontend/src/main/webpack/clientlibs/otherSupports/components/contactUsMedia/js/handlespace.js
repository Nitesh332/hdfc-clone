document.addEventListener("DOMContentLoaded", function () {
    try {
        let containerIcons = document.querySelectorAll(".invite-contact-swiper .icon");
        containerIcons.forEach(function (containerIcon) {
            if (containerIcon.innerHTML.includes("&nbsp;")) {
                containerIcon.innerHTML = containerIcon.innerHTML.replace(/&nbsp;/g, "");
            }
        })
    } catch (error) {
        void error
    }
})  