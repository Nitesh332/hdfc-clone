document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".manualRedirect")?.forEach(function (item) {
    manualRedirection(item);
  });
});

function manualRedirection(element) {
  element.addEventListener("click", function (event) {
    event.preventDefault();
    let id = element.getAttribute("href").split("#")[1];
    if (id) {
      let elem = document.getElementById(id);
      if (elem) {
        const redirectionPosition = elem.getBoundingClientRect().top + window.scrollY - 85;
        window.scroll({
          top: redirectionPosition,
          behavior: 'smooth'
        });
      }
    }

  });
}
