document.addEventListener("DOMContentLoaded", function () {
    const viewDetailButton = document.querySelector(".js_collapse");
    const calcAmtInnerWrap = document.querySelectorAll(".calc-amt-wrap");
    if (viewDetailButton) {
      viewDetailButton.addEventListener("click", function (e) {
        e.target.classList.toggle('active');
        calcAmtInnerWrap.forEach(function (element) {
          element.classList.toggle("show");
        });
      });
    }
  });