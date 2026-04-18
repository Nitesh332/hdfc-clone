import { inputBlurEvent } from "../../calculators/js/common-calci";
function updateRangeColor(range, input,shouldFormat) {
  const value = ((range.value - range.min) / (range.max - range.min)) * 100;
  var color = "#00334e";
  var backgroundColor = "#cdd6dd";
  range.setAttribute("data-value", value);
  range.style.background = `linear-gradient(to right, ${
    color ? color : "transparent"
  } 0%, ${color ? color : "transparent"} ${value}%, ${
    backgroundColor ? backgroundColor : "transparent"
  } ${value}%, ${backgroundColor ? backgroundColor : "transparent"} 100%)`;
  var inputVal = Number(range.value);
  if(shouldFormat)
  {
    input.value = inputVal.toLocaleString("en-in");
  }else{
    input.value=inputVal
  }
}
function setupSlider(range, input) {
  updateRangeColor(range, input,true);
  range.addEventListener("input", function () {
    range.focus();
    updateRangeColor(range, input,false);
  });
  range.addEventListener("change", function () {
    updateRangeColor(range, input,true);
  });
}
function formSlider() {
  var getQuoteBtn = document.querySelector("#apply-online-sbt-btn");
  var rangeInput = document.querySelector("#apply-online-slider");
  var fieldInput = document.querySelector("#apply-online-inp");
  function initSlider(range, input) {
    setupSlider(range, input);
    inputBlurEvent(input);
    input &&
      input.addEventListener("input", function (e) {

        var minVal = range.getAttribute("min");
        var maxVal = range.getAttribute("max");
        if (Number(e.target.value.replaceAll(",", "")) >= maxVal) {
          input.value = maxVal;
          range.value = input.value;
          updateRangeColor(range, input,false);
          var inputVal = Number(e.target.value.replaceAll(",", ""));
          input.value = inputVal.toLocaleString("en-in");
        }
        if (/[^0-9\,]/.test(e.target.value) || /\,/.test(e.data)) {
          input.value = minVal;
          range.value = input.value;
          updateRangeColor(range, input,false);
          var inputVal = Number(e.target.value.replaceAll(",", ""));
          input.value = inputVal.toLocaleString("en-in");
          
        }
        if (
          (minVal === "0" &&
            Number(e.target.value.replaceAll(",", "")) <= minVal) ||
            Number(e.target.value.replaceAll(",", "")) < minVal
        ) {
          return;
        } else {
          const start = input.selectionStart;
          const end = input.selectionEnd;
          range.value = input.value.replaceAll(",", "");
          updateRangeColor(range, input,false);
          input.setSelectionRange(start, end);
          
        }
      });
    input &&
      input.addEventListener("change", function (e) {
        input.value = e.target.value.replaceAll(',', '')
        if (e.target.value.length === 0 || /\.$/.test(e.target.value)) {
            input.value = range.getAttribute('min')
        }
        range.value=input.value;
        updateRangeColor(range,input);
        var inputVal = Number(e.target.value.replaceAll(',', ''))
        input.value = inputVal.toLocaleString("en-in")
       
      });
  }

  setTimeout(() => {
    if (rangeInput && fieldInput) initSlider(rangeInput, fieldInput);
  }, 100);

  $("#pdp-quote-btn").on("click", function () {
    var fieldInput = document.querySelector("#pdp-quote-inp").value;
    var inputVal = fieldInput.replaceAll(",", "");
    if (inputVal == "") {
      $(this)
        .parent()
        .siblings(".error-txt")
        .text("Please enter valid loan amount");
    } else {
      $(this).append(
        '<span class="ajax-throbber glyphicon-spin icon glyphicon glyphicon-refresh" aria-hidden="true"></span>'
      );
      showModal(modal, backdrop);
    }
  });
}

document.addEventListener("DOMContentLoaded", function (e) {
  formSlider();
});
