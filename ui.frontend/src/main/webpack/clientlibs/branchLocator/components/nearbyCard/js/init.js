import { callBranchLocatorStateCityApi } from "../../locateUsCards/js/api";
import { initNearByBranch } from "./nearby";

function scrollEvent() {
  const specificLocation = document.querySelector(".specific-location");
  const nearbyWrapper = document.querySelector(".branch-nearby-wrapper");

  if (!specificLocation || !nearbyWrapper) return;

  const rect = nearbyWrapper.getBoundingClientRect();

  // ✅ Check if the section is visible in viewport
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    const currentState = specificLocation.dataset.state;
    const currentCity = specificLocation.dataset.city;

    try {
      callBranchLocatorStateCityApi(currentState, currentCity).then(function (data) {
        initNearByBranch(data);
      });
    } catch (error) {
      console.log(error, "Error");
    }

    // ✅ Remove listener after triggering once
    window.removeEventListener("scroll", scrollEvent);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  // ✅ Trigger once on load (in case section is already visible)
  scrollEvent();

  // ✅ Add scroll listener (passive for better performance)
  window.addEventListener("scroll", scrollEvent, { passive: true });
});
