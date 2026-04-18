document.addEventListener('DOMContentLoaded', function () {
  var callPopup = document.getElementById("trigger-call-popup");
  if (callPopup) {
    callPopup.addEventListener('click', function () {
      var callPopupDiv = document.getElementById('callPopup');
      callPopupDiv.style.display = "block";
      setTimeout(function () {
        callPopupDiv.classList.add('modal-open')
      }, 1)
    })
  }
})