let windowWidth = window.innerWidth;
document.addEventListener("DOMContentLoaded",()=>{
    updateCounters();
    var dropDownList = document.querySelector(".left-wrap .desktop-dropdown");
    var caseStudyWrapper = document.querySelector(".case-study-card-wrap");

    if(window.innerWidth < 769){
        caseStudyWrapper.insertAdjacentElement('beforebegin', dropDownList);
    }

    document
  .querySelectorAll('.desktop-dropdown li a[href^="#"]')
  .forEach((anchor, index) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);
      const header = document.querySelector(".pageWrapper");
      const headerHeight = parseInt(window.getComputedStyle(header).paddingTop);

      const elementPosition =
        targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerHeight;

      // Smooth scroll to the calculated position
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      // Adjust position after a short delay to ensure correct final position
      setTimeout(() => {
        const finalElementPosition =
          targetElement.getBoundingClientRect().top + window.scrollY;
        const finalOffsetPosition = finalElementPosition - headerHeight - 50;
        window.scrollTo({
          top: finalOffsetPosition,
          behavior: "smooth",
        });
      }, 500); // Adjust the timeout as necessary

      // if (targetElement) {
      //   const elementPosition = targetElement.getBoundingClientRect().top;
      //   const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      //   window.scrollTo({
      //       top: offsetPosition,
      //       behavior: 'smooth'
      //   });
      // }
    });
  });

  //desktop toggle active class
  if(window.innerWidth > 768){
      const headings = document.querySelector(".desktop-dropdown h3");
      headings.addEventListener("click",()=>{
          if(!headings.classList.contains("active")){
              headings.classList.add("active")
          }
          else{
              headings.classList.remove("active")
          }
      });
  }
  else{
      const mobileHeadings = document.querySelector(".right-wrap .desktop-dropdown h4");
      const mobileParentHeading = document.querySelector(".right-wrap .desktop-dropdown .cmp-extended-text");
      const mobileListContainer = document.querySelectorAll(".right-wrap .desktop-dropdown ul li");
      mobileHeadings.addEventListener("click",()=>{
        if(!mobileHeadings.classList.contains("active")){
            mobileParentHeading.classList.add("activeClass");
            mobileHeadings.classList.add("active");
        }
        else{
            mobileParentHeading.classList.remove("activeClass");
            mobileHeadings.classList.remove("active");
        }
      });
      if(mobileListContainer){
        mobileListContainer.forEach((ele)=>{
            ele.addEventListener("click",()=>{
                mobileHeadings.querySelector(".section-title").textContent = ele.textContent;
                mobileParentHeading.classList.remove("activeClass");
                mobileHeadings.classList.remove("active");
            })
        })
      }
      window.addEventListener("click", (event) => {
        if(mobileHeadings.classList.contains("active") && !mobileHeadings.contains(event.target)){
            mobileParentHeading.classList.remove("activeClass");
            mobileHeadings.classList.remove("active");
        }
      });
  }

})

//counter code 
function updateCounters() {
  const elements = document.querySelectorAll(".ruraldevelopment-Container .loan--links");
  const durations = 2500; // Duration in milliseconds
  let initialValues = [];
  let endNumericLetterPair = [];
  let startNumericLetterPair = [];

  const targets = Array.from(elements).map((element) => {
    let startLetter = "";
    if (element.textContent[0].match(/^\D$/) !== null) {
      startLetter = element.textContent.match(/\D+/) !== null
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

    // Extract the numeric value and parse it
    return parseFloat(element.textContent.match(/\d+(?:\.\d+)?/)[0]);
  });

  // Initialize starting values as zero
  targets.forEach(() => initialValues.push(0));

  // Calculate increments based on the duration
  const increments = initialValues.map(
    (value, index) => (targets[index] - value) / ((durations / 1000) * 60)
  );

  let currentValues = [...initialValues];
  const intervalId = setInterval(() => {
    currentValues = currentValues.map(
      (value, index) => value + increments[index]
    );

    elements.forEach((element, index) => {
      let newValue = Math.round(currentValues[index]); // Round to nearest integer
      element.textContent =
        startNumericLetterPair[index] + newValue + endNumericLetterPair[index];
    });

    // Check if all values have reached or exceeded their targets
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
}

document.addEventListener("DOMContentLoaded", function () {
    const e = document.querySelectorAll('.desktop-dropdown li a[href^="#"]');
    const t = document.querySelectorAll(".case-study-card-list .teaser");
    if(window.innerWidth > 768){
        function o() {
          t.forEach((t, o) => {
            (function (e) {
              const t = e.getBoundingClientRect();
              let o = 0;
              const n = window.innerHeight || document.documentElement.clientHeight;
              return (
                (o =
                  windowWidth < 1400
                    ? t.top + t.height / 0.5
                    : t.top + t.height / 0.5),
                o > 0 && o < n
              );
            })(t) &&
              e.forEach(function (t) {
                e.forEach((e) => e.classList.remove("active")),
                  e[o].classList.add("active");
              });
          });
        }
        window.addEventListener("scroll", o), o();
    }
    else{
        let mobileDropDown = document.querySelectorAll(".right-wrap .desktop-dropdown");
        mobileDropDown.forEach((optionMenu) => {
            const selectBtn = optionMenu.querySelector(".des-text");
            const options = optionMenu.querySelectorAll("ul li");
            const sBtn_text = optionMenu.querySelector(".des-text .section-title");
          
            // selectBtn.addEventListener("click", () => {
            //   selectorWrapList.forEach((menu) => {
            //     if (menu !== optionMenu) {
            //       menu.classList.remove("active");
            //     }
            //   });
            //   optionMenu.classList.toggle("active");
            // });
          
            options.forEach((option) => {
              option.addEventListener("click", (e) => {
                console.log("inner")
                e.preventDefault();
                let selectedOption = option.querySelector(".section-title").innerText;
                // sBtn_text.innerText = selectedOption;
                // optionMenu.classList.remove("active");
          
                const targetId = option
                  .querySelector("a")
                  .getAttribute("href");
                const targetElement = document.querySelector(targetId);
                const header = document.querySelector(".pageWrapper");
                const headerHeight = parseInt(window.getComputedStyle(header).paddingTop);
          
                const elementPosition =
                  targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerHeight;
          
                // Smooth scroll to the calculated position
                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth",
                });
          
                setTimeout(() => {
                  const finalElementPosition =
                    targetElement.getBoundingClientRect().top + window.scrollY;
                  const finalOffsetPosition = finalElementPosition - headerHeight - 100;
                  window.scrollTo({
                    top: finalOffsetPosition,
                    behavior: "smooth",
                  });
                }, 500);
              });
            });
          });
    }
  });
