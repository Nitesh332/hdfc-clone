document.addEventListener("DOMContentLoaded", function () {
  // moneyChoiceTab();
  // betterMoneySlider();
  // neverMissDealsTab();
  // bankingTab();
  // calculatorTab();
  // toggleImageVisibility();
});

// Counter Animation
const counters = {};

function updateCounter() {
  const hdfcParivahan = document.querySelector(".hdfc-parivahan");
  const growingWithTrust = document.querySelector(".growing-with-trust");

  function checkVisibility(parentElement) {
    if (!parentElement) return;

    const numElements = parentElement.querySelectorAll(".num");
    const rect = parentElement.getBoundingClientRect();
    const windowHeight =
      window.innerHeight || document.documentElement.clientHeight;

    const visibilityThreshold = rect.height / 2;

    if (
      rect.top >= -visibilityThreshold &&
      rect.bottom <= windowHeight + visibilityThreshold
    ) {
      if (!counters[parentElement.classList]) {
        counters[parentElement.classList] = true;

        numElements.forEach((numElement) => {
          if (!numElement.classList.contains("updated")) {
            const dataNum = parseFloat(numElement.getAttribute("data-num"));
            let currentValue = 1; // Set the initial value to 1
            const duration = 2000;
            const startTime = performance.now();

            function updateValue(timestamp) {
              const elapsedTime = timestamp - startTime;
              if (elapsedTime < duration) {
                currentValue = Math.max(dataNum * (elapsedTime / duration), 0);
                const displayValue =
                  dataNum >= 5
                    ? Math.floor(currentValue)
                    : currentValue.toFixed(1);
                numElement.textContent = displayValue;
                requestAnimationFrame(updateValue);
              } else {
                numElement.textContent = dataNum;
                numElement.classList.add("updated");
              }
            }

            requestAnimationFrame(updateValue);
          }
        });
      }
    }
  }

  checkVisibility(hdfcParivahan);
  checkVisibility(growingWithTrust);
}

function handleScroll() {
  updateCounter();
}

// Attach scroll event listener
window.addEventListener("scroll", handleScroll);

// Call the function once when the page loads
window.addEventListener("load", handleScroll);

// Lottie animation added 11-09-2024
// document
//   .getElementById("lottieWhatsapp")
//   .addEventListener("click", function () {
//     var lottiePlayer = document.querySelector(".lottie-player");
//     lottiePlayer.play();
//   });
