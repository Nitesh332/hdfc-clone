document.addEventListener("DOMContentLoaded", function () {
  try {
    var extendedText = document.querySelectorAll(".cmp-extended-text");
    extendedText?.forEach((textItem) => {
      const textcolor = textItem.dataset.textcolor;
      const bgcolor = textItem.dataset.bgcolor;
      const displayProp = textItem.dataset.displayprop;

      if (bgcolor) {
        textItem.style.backgroundColor = bgcolor;
      }
      if (displayProp) {
        textItem.style.display = displayProp;
      }

      function addStyle(element, styles) {
        if (element.children.length === 0) {
          element.style.color = styles;
          return;
        }
        for (const child of element.childNodes) {
          if (child.nodeType === Node.TEXT_NODE) {
            element.style.color = styles;
          }
          else {
            addStyle(child, styles);
          }
        }
      }
      for (const child of textItem.children) {
        if (textcolor) {
          addStyle(child, textcolor);
        }
      }

    });

    var ctaBtns = document.querySelectorAll(".cmp-extended-text-cta");
    ctaBtns?.forEach((btn) => {
      var bgcolor = btn.dataset.bgcolor;
      var textcolor = btn.dataset.textcolor;
      var bordercolor = btn.dataset.bordercolor;
      var hoverBgcolor = btn.dataset.hoverbgcolor;
      var hoverTextColor = btn.dataset.hovertextcolor;
  
      if (bgcolor) {
        btn.style.backgroundColor = bgcolor;
      }
      if (textcolor) {
        btn.childNodes.forEach((childNode) => {
          if (childNode.nodeType === Node.ELEMENT_NODE) {
            childNode.style.color = textcolor;
          }
        });
      }
  
      if (bordercolor) {
        btn.style.border = '1px solid' + bordercolor;
      }
  
      btn.addEventListener('mouseover', function () {
        if (hoverBgcolor) {
          btn.style.backgroundColor = hoverBgcolor;
        }
        if (hoverTextColor) {
          btn.childNodes.forEach((childNode) => {
            if (childNode.nodeType === Node.ELEMENT_NODE) {
              childNode.style.color = hoverTextColor;
            }
          });
        }
      });
  
      btn.addEventListener('mouseout', function () {
        if (bgcolor) {
          btn.style.backgroundColor = bgcolor;
        }
        if (textcolor) {
          btn.childNodes.forEach((childNode) => {
            if (childNode.nodeType === Node.ELEMENT_NODE) {
              childNode.style.color = textcolor;
            }
          });
        }
      });
  
  
    });


  } catch (error) {
    console.log(error);
  }
  
});
