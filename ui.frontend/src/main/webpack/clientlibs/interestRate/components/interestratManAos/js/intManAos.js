import { addManualAnimation } from "../../../../category/components/whatsNewSwiper/js/ccWhatsNew";

window.addEventListener("scroll", function () {
  try {
    addManualAnimation(
      document.querySelector(".interest-rate-bestthings"),
      ".cmp-container"
    );
    addManualAnimation(
      document.querySelector(".interest-rate-faq"),
      ".cmp-container"
    );
  } catch (e) {}
});
