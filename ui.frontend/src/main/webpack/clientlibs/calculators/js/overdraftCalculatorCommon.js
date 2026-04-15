document.addEventListener("DOMContentLoaded", function () {
  try {
      const containerEle = document.querySelector(
          ".overdraft-calculator.calculatorsWrapper .cmp-container, .working-capital-calculator.calculatorsWrapper .cmp-container, .cash-credit-calculator.calculatorsWrapper .cmp-container"
      );
      // Check for real screen resolution and 100% scaling
      const isExact1366 = window.screen.width === 1366;
      const isNotScaled = window.devicePixelRatio === 1;
      const isEdge = /Edg/.test(navigator.userAgent);
      if (containerEle && isExact1366 && isNotScaled && isEdge) {
          containerEle.style.zoom = "92%";
          containerEle.style.width = "100%";
      }
  } catch (error) {
  }
});
