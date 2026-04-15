import lozad from "lozad";

const el = document.querySelectorAll('img, video, iframe');
const observer = lozad(el, {
    // loaded: function (el) {
    //     if (!el.closest('.home-banner')) {
    //         el.classList.add('loaded');
    //     }
    // }
});
observer.observe();
