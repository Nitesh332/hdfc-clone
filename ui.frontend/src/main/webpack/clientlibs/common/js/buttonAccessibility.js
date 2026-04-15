
export function buttonAriaLabel(elements) {
  let element = document.querySelectorAll(elements);

  element.forEach((el) => {
    let closestContainer = el.closest(".swiper-slide, .banking-fast-easy, .box-container, .branch-locator, .agri-payment, .searchbox, .card-subtitle, .cta-content");

    if (closestContainer) {

      let heading = closestContainer.querySelector("h1, h2, h3, h4, h5, h6, .teaser-title, .listTitle, .msme-li-title, .cmp-extended-text p");


      if (heading) {
        let ariaLabel = heading.textContent.trim();
        let concateText = el.textContent.trim() + " " + ariaLabel;
          // .replace(/\s*\(opens in a new tab\)/gi, "")
        el.setAttribute("aria-label", concateText);
      }
    }
  });
}

buttonAriaLabel(
  ".cmp-teaser__action-link, .bfebadge, .badgeBtn, .reverse-btn, .what-link-wrap > .btn, .what-link-wrap > .btn-link, .cmp-button-cta, .searchbox p a, .xpressway-wrap .card-subtitle a"
);


// Never Miss Component 

export function neverMissAccessibility(element) {
  // Make sure element is a DOM node, not a selector string
  let container = typeof element === 'string' ? document.querySelector(element) : element;

  if (!container) return; // if the container is not found, exit

  let heading = container.querySelector("h1, h2, h3, h4, h5, h6");
  if (!heading) return; // if no heading is found, exit

  let elements = container.querySelectorAll(".cmp-teaser__action-link");

  elements.forEach((el) => {
    let textValue = el.textContent + " " + heading.textContent.trim();
    el.setAttribute("aria-label", textValue);
  });
}

// Call the function with the selector
neverMissAccessibility(".never-miss-container");










