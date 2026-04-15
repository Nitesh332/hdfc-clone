const benefitCardsBtns = document.querySelectorAll(".bf-card-btn");
benefitCardsBtns.forEach((beneCardBtn) => {
  beneCardBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (beneCardBtn.textContent.includes("View More")) {
      beneCardBtn.closest(".cmp-teaser").querySelector(".cmp-teaser__image").classList.add("hideImg");
      beneCardBtn.closest(".cmp-teaser__content").querySelector("ul").classList.add("showList");
      beneCardBtn.parentElement.parentElement.children[1];
      beneCardBtn.textContent = "View Less";
    } else {
      beneCardBtn.closest(".cmp-teaser").querySelector(".cmp-teaser__image").classList.remove("hideImg");
      beneCardBtn.closest(".cmp-teaser__content").querySelector("ul").classList.remove("showList");
      beneCardBtn.innerHTML = "View More";
      beneCardBtn.closest(".cmp-teaser__content").querySelector("ul").scrollTop = 0;
    }
  });
});
