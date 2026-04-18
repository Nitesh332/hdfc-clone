// For Category-Listing page - Quick link section scroll behaviour

document
  .querySelectorAll(
    ".cl-quicklinks ul li a , .pd-millennia_cashbackList .view-more #list-c4be94eba2"
  )
  .forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const offsetTop = 80; // Set the offset here
        const elementPosition =
          targetElement.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - offsetTop;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
