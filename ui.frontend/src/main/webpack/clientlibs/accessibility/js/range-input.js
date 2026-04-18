document.addEventListener("DOMContentLoaded", function () {
  // slider widget
  const tpawWidgets = document.querySelectorAll(
    ".tpaw-slider-container .tpaw-widget"
  );
  tpawWidgets.forEach((tpawWidget) => {
    tpawWidget.addEventListener("click", function (e) {
      const allSiblingWidgets =
        e.currentTarget.parentElement.querySelectorAll(".tpaw-widget");
      allSiblingWidgets.forEach((widget) => {
        widget.classList.remove("tpaw-widget--active");
      });
      e.currentTarget.classList.toggle("tpaw-widget--active");

      // hide show the respective range slider
      const targetSliderId = e.currentTarget.dataset.sliderid;
      const targetSlider = document.getElementById(targetSliderId);
      const allSliders = document.querySelectorAll(".tpaw-slider-range");
      allSliders.forEach((slider) => {
        slider.classList.add("dsp-none");
      });
      targetSlider.classList.remove("dsp-none");
    });
  });
  // event to adjust the sizes of both sides of the sliders since those are 2 different elements
  let allRangeSliders = document.querySelectorAll(".tpaw-slider");
  allRangeSliders.forEach((rangeslider) => {
    rangeslider.addEventListener("input", function () {
      let leftPosition = (this.value - this.min) / (this.max - this.min);
      let positionedDiv = this.closest(".tpaw-slider-subwrapper");
      positionedDiv.style.left = leftPosition * 100 + "%";
    });
  });

  const allMutableElements = document.querySelectorAll(
    "h1, h2, h3, h4, h5, h6, p, a, span, label, input[type='text'], button"
  );
  const filteredMutableElements = [];
  // filter out elements that are not inside the accessibility widget
  for (const element of allMutableElements) {
    const isOutsideTpaw = !element.closest("#tpawContainer");
    if (isOutsideTpaw) {
      filteredMutableElements.push(element);
    }
  }
  // save the initial fontsize of all elements in the dataset so that it can be referenced later
  // not the below code will fail for em/rem values. Need to optimize later
  //make sure to set the data-attributes in "px" coz the rest of the code depends on it
  filteredMutableElements.forEach((element) => {
    element.dataset.fontSize = getFontSize(element);
    element.dataset.lineHeight = getLineHeight(element);
    element.dataset.letterSpacing = getLetterSpacing(element);
  });

  // event to change the fontsize on change of slider
  const fontSizeRange = document.querySelector(
    "#bigTextRange"
  );
  fontSizeRange.addEventListener("input", function () {
    filteredMutableElements.forEach((element) => {
      const maxSize = element.dataset.fontSize * 10; // size * 10 because the initial size is 10% of the max size;
      element.style.fontSize = getPercentageOf(this.value, maxSize) + "px";
    });
  });

  // event to change the lineheight on change of slider
  const lineHeightRange = document.querySelector("#lineHeightSlider input[type='range");
  lineHeightRange.addEventListener('input',function(){
    filteredMutableElements.forEach(element => {
        const maxLineHeight = element.dataset.lineHeight * 10;  // height * 10 because the initial height is 10% of the max height;
        const fontSize = getFontSize(element);
        let newLineheight = getPercentageOf(this.value, maxLineHeight);
        newLineheight = newLineheight < fontSize ? fontSize : newLineheight;
        element.style.lineHeight = newLineheight + "px";
    })
  })

  // event to change the letterSpacing on change of slider
  const letterSpacingRange = document.querySelector("#letterSpacingSlider input[type='range");
  letterSpacingRange.addEventListener("input", function () {
    filteredMutableElements.forEach((element) => {
      const initialletterSpacing = element.dataset.letterSpacing;
      const maxLetterSpacing = isNumber(initialletterSpacing) ? initialletterSpacing * 10 : 20;
      element.style.letterSpacing = getPercentageOf(this.value, maxLetterSpacing) + "px";
    });
  });

  const allRangeResetButton = document.querySelectorAll('#bigTextRangeReset, #lineHeightRangeReset');
  allRangeResetButton.forEach((resetButton) => {
    resetButton.addEventListener("click", function (e) {
      const resetAttr = e.currentTarget.dataset.resetattribute;
      filteredMutableElements.forEach((element) => {
        element.style[resetAttr] = element.dataset[resetAttr] + "px";
      });
      const slider = this.closest(".tpaw-slider-range").querySelector("input[type='range']");
      resetRangeSlider(slider);
    });
  });

  const letterSpacingRangeReset = document.querySelector('#letterSpacingRangeReset');
  letterSpacingRangeReset.addEventListener("click", function (e) {
    filteredMutableElements.forEach((element) => {
      const initialletterSpacing = element.dataset.letterSpacing;
      element.style.letterSpacing = isNumber(initialletterSpacing) ?  (initialletterSpacing + "px") : initialletterSpacing;
    });
    const slider = this.closest(".tpaw-slider-range").querySelector("input[type='range']");
    resetRangeSlider(slider);
  });

  function resetRangeSlider(slider){
    slider.value = 10;
    const positionedDiv = slider.closest(".tpaw-slider-subwrapper");
    positionedDiv.style.left = 10 + "%";
  }

  function getLetterSpacing(element){
    const letterSpacing = getComputedStyle(element).letterSpacing;
    if(letterSpacing.includes('px')){
        return Number(letterSpacing.replace('px',''));
    }else{
        return letterSpacing;
    }
  }


  function getLineHeight(element){
    const lineHeight = getComputedStyle(element).lineHeight;
    const NumberLineHeight = Number(lineHeight);
    if(isNaN(NumberLineHeight)){
        if(lineHeight.includes('px')){
            return Number(lineHeight.replace('px',''));
        }else if(lineHeight.includes('em')){
            return Number(lineHeight.replace('em',''))*16;
        }else{
            return 1.2 * getFontSize(element);
        }
    }
    return Number(lineHeight) * getFontSize(element);
  }

  function getFontSize(element){
    return Number(getComputedStyle(element).fontSize.replace("px", ""))
  }

  function getPercentageOf(percent, base) {
    return (percent / 100) * base;
  }

  function isNumber(value){
    return !Number.isNaN(Number(value));
  }
});


