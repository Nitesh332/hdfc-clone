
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