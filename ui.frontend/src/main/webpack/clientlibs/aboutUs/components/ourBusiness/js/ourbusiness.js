let readMoreButton = document.querySelectorAll(".our-businesses .badge");
  readMoreButton?.forEach(function (e) {
  e.addEventListener("click", function (e) {
    let hiddenText = e.target.closest(".cmp-teaser__content").querySelectorAll(".smalltext ,.cmp-teaser__description li");
    hiddenText.forEach(function (item) {
      item.classList.toggle("show");
    });

    if (e.target.textContent == "Read More") {
      e.target.textContent = "Read Less";
      e.target.closest(".cmp-teaser__content .cmp-teaser__description").style.overflow = "auto";
    } else {
      e.target.textContent = "Read More";
      e.target.closest(".cmp-teaser__content .cmp-teaser__description").style.overflow = "hidden";
    }
  });
});

  if (window.innerWidth <= 991) { 
    let accTriggers = document.querySelectorAll(".our-businesses .cmp-teaser__title");

    accTriggers?.forEach(function (elem) {
      elem.addEventListener("click" , function (e) {
        e.stopImmediatePropagation();
      });
    });

  }
