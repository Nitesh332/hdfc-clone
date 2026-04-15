try {
  addAriaLabel(".cmp-teaser__description , .cmp-extended-text, .cmp-button-cta, .cmp-teaser__action-container, .trust-cards-wrap, .whatsnew-card, .parivahan-well-being-card, .right-block, .uniqueCardsSection, .ourcardSuits-sec");
  
} catch (error) {
  
}

function removeAttributes (array , elementName) {
  array.forEach(function (attribute) {
    attribute.removeAttribute(elementName);
  });
}

export function addAriaLabel (element) {
  try {
    let rteElements = document.querySelectorAll(element);

    rteElements.forEach(function (rte) {
      let elements = rte.querySelectorAll('*');
      let ariaLabelNotRequired = [];

      elements.forEach(function (element) {
        let textContent = element.textContent.trim();
        if (textContent && !element.ariaLabel) {

          if (element.children.length === 0 && !element.parentElement.ariaLabel) {
            element.setAttribute('aria-label', textContent);

          } else if (element.children.length <= 2) {
            Array.from(element.children).forEach(function (child) {
              let iconClass = Array.from(child.classList).some(className => className.includes("icon"));
              if (iconClass || child.tagName == "SPAN" && !element.ariaLabel) {
                element.setAttribute('aria-label', textContent);
              }
            });
          }
        }

        if (element.ariaLabel === element.parentElement.ariaLabel) {
          ariaLabelNotRequired.push(element);
        }

      });

      removeAttributes(ariaLabelNotRequired, 'aria-label');

    });
  } catch (error) {
    console.error("Error : ", error);
  }
}
