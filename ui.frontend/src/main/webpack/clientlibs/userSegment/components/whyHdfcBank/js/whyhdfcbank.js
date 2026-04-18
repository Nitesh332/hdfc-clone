// function updateCounter() {
//   const whyhdfc = document.querySelector(".why-hdfcbank-wrap");
//   // const growingWithTrust = document.querySelector(".growing-with-trust");

//   function checkVisibility(parentElement) {
//     if (!parentElement) return;

//     const numElements = parentElement.querySelectorAll(".num");
//     // const numElements = whyhdfc.querySelectorAll(".why-hdfc-title");

//     const rect = parentElement.getBoundingClientRect();
//     const windowHeight =
//       window.innerHeight || document.documentElement.clientHeight;

//     const visibilityThreshold = rect.height / 2;

//     if (  
//       rect.top >= -visibilityThreshold &&
//       rect.bottom <= windowHeight + visibilityThreshold
//     ) {
//       if (!counters[parentElement.classList]) {
//         counters[parentElement.classList] = true;

//         numElements.forEach((numElement) => {
//           if (!numElement.classList.contains("updated")) {
//             // const dataNum = parseFloat(numElement.getAttribute("data-num"));
//             const dataNum = parseFloat(numElement.innerText);

//             let currentValue = 1; // Set the initial value to 1
//             const duration = 2000;
//             const startTime = performance.now();

//             function updateValue(timestamp) {
//               const elapsedTime = timestamp - startTime;
//               if (elapsedTime < duration) {
//                 currentValue = Math.max(dataNum * (elapsedTime / duration), 0);
//                 const displayValue =
//                   dataNum >= 5
//                     ? Math.floor(currentValue)
//                     : currentValue.toFixed(1);
//                 numElement.textContent = displayValue;
//                 requestAnimationFrame(updateValue);
//               } else {
//                 numElement.textContent = dataNum;
//                 numElement.classList.add("updated");
//               }
//             }

//             requestAnimationFrame(updateValue);
//           }
//         });
//       }
//     }
//   }

//   checkVisibility(whyhdfc);
//   // checkVisibility(growingWithTrust);
// }

function onIntersection(entries, observer) {
  try {

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        updateCounters();
        observer.unobserve(entry.target);
      }
    });

  } catch (error) {

  }
}
console.log("onIntersection");
// Target element to observe
const targetElement = document.querySelector(".why-hdfcbank");
// Options for the IntersectionObserver
if (targetElement) {
  const options = {
    root: null, // Use the viewport as the root
    rootMargin: "0px", // Margin around the root
    threshold: 0.5, // 50% of the target element is visible
  };
  // Create the IntersectionObserver
  const observer = new IntersectionObserver(onIntersection, options);
  // Start observing the target element
  observer.observe(targetElement);
}

function updateCounters() {
  try {

    const elements = document.querySelectorAll(
      ".why-hdfcbank .why-hdfc-title, .why-hdfcbank .num"
    );
    const durations = 1500;
    var initialValues = [];
    var endNumericLetterPair = [];
    var startNumericLetterPair = [];
    const targets = Array.from(elements).map((element) => {
      let startLetter = "";
      if (element.textContent[0].match(/^\D$/) !== null) {
        startLetter =
          element.textContent.match(/\D+/) !== null
            ? element.textContent.match(/\D+/)[0]
            : "";
      } else {
        startLetter = "";
      }
      let endLetter = element.textContent.substring(
        startLetter.length +
        element.textContent.match(/\d+(?:\.\d+)?/)[0].toString().length
      );
      startNumericLetterPair.push(startLetter);
      endNumericLetterPair.push(endLetter);
      return parseFloat(element.textContent.match(/\d+(?:\.\d+)?/)[0]);
    });
    targets.forEach((val) => initialValues.push(0));
    const increments = initialValues.map(
      (value, index) => (targets[index] - value) / ((durations / 1000) * 60)
    );
    let currentValues = [...initialValues];
    const intervalId = setInterval(() => {
      currentValues = currentValues.map(
        (value, index) => value + increments[index]
      );
      elements.forEach((element, index) => {
        let newValue;
        if (Number.isInteger(targets[index])) {
          newValue = Math.round(currentValues[index]);
        } else {
          newValue = currentValues[index].toFixed(1);
        }
        element.textContent =
          startNumericLetterPair[index] + newValue + endNumericLetterPair[index];
      });
      if (currentValues.every((value, index) => value >= targets[index])) {
        clearInterval(intervalId);
        elements.forEach((element, index) => {
          element.textContent =
            startNumericLetterPair[index] +
            targets[index] +
            endNumericLetterPair[index];
        });
      }
    }, 16);
  } catch (error) {

  }
}