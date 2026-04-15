import { callStateCityApi } from "./api";
import { initBranchLocator } from "./branch-locator";

document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelector(".locateUsCards")) {
    const loader = document.querySelector(".loader-wrapper");
    loader.style.display="flex";
    callStateCityApi()
      .then(function (data) {
        initBranchLocator(data);
      })
      .catch(function (error) {
        console.log(error, "Error");
      });
  }

});
