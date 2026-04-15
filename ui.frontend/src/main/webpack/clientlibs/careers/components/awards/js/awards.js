document.addEventListener("DOMContentLoaded" , function() {
  document.querySelectorAll(".awards-card")?.forEach(function(element){
    element.style.setProperty("--awardbgcolor", element.dataset.rightbgcolor);
  });
});
