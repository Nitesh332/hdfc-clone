import { addCardToPopUp } from "./biz";
document.addEventListener("DOMContentLoaded", function () {
    addCardToPopUp(); 
    setTimeout(function() {
      document.querySelectorAll('input[data-choosencard]:checked').forEach(function (each) {
        each.checked = false;
      })
      dataMapping.cardToCompare.forEach(element => {
        document.querySelectorAll('input[data-choosencard="' + element + '"]').forEach(function (each) {
          each.checked = true
        })
      }); 
  },2000);

  document.querySelector(".compare-redirection")?.addEventListener("click", function (e) {
    e.preventDefault();
    sessionStorage.setItem("compare-back-redirection",window.location.pathname);
    window.location.href=this.href;
  })
  
 });