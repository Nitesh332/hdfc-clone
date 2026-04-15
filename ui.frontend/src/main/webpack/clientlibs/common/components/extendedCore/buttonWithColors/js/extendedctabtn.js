document.addEventListener("DOMContentLoaded", function () {
  try {

  var ctaBtns = document.querySelectorAll(".cmp-button-cta");
  ctaBtns?.forEach((btn) => {
    var bgcolor = btn.dataset.bgcolor;
    var textcolor = btn.dataset.textcolor;
    var bordercolor = btn.dataset.bordercolor;
    var hoverBgcolor = btn.dataset.hoverbgcolor;
    var hoverTextColor = btn.dataset.hovertextcolor;
    var iconcolor = btn.dataset.iconcolor;
    var borderColorOnHover = btn.dataset.borderColorOnHover;
    var btnIcon = btn.querySelector(".cmp-button__icon");

    btn.dataset.iconcolor && btnIcon ? btnIcon.style.color = btn.dataset.iconcolor : "";
    
    
    if (bgcolor) {
      btn.style.backgroundColor = bgcolor;
    }
    if (textcolor) {
      btn.style.color = textcolor;
    }
    if (bordercolor) {
      btn.style.border = '1px solid' + bordercolor;
    }

    btn.addEventListener('mouseover', function () {
      
      btn.dataset.iconcolorhover && btnIcon ? btnIcon.style.color = btn.dataset.iconcolorhover : "";
      btn.dataset.borderColorOnHover ? btn.style.color = btn.dataset.borderColorOnHover : "";

      if (hoverBgcolor) {
        btn.style.backgroundColor = hoverBgcolor;
      }
      if (hoverTextColor) {
        btn.style.color = hoverTextColor;
      }
    });

    btn.addEventListener('mouseout', function () {

      btn.dataset.iconcolor && btnIcon ? btnIcon.style.color = btn.dataset.iconcolor : "";

      if (bgcolor) {
        btn.style.backgroundColor = bgcolor;
      }
      if (textcolor) {
        btn.style.color = textcolor;
      }
    });
  });

  
  var ctaBtnsDropDown = document.querySelectorAll(".cmp-button-cta__dropdown");
  ctaBtnsDropDown?.forEach((btn) => {
    var bgcolor = btn.dataset.bgcolor;
    var textcolor = btn.querySelector(".sBtn-text").dataset.textcolor;
    var bordercolor = btn.dataset.bordercolor;
    var hoverBgcolor = btn.dataset.hoverbgcolor;
    var hoverTextColor = btn.querySelector(".sBtn-text").dataset.hovertextcolor;
    var iconcolor = btn.dataset.iconcolor;
    var borderColorOnHover = btn.dataset.borderColorOnHover;
    var btnText = btn.querySelector(".sBtn-text");

    btn.dataset.iconcolor ? btn.style.color = btn.dataset.iconcolor : "";
    
    
    if (bgcolor) {
      btn.style.backgroundColor = bgcolor;
    }
    if (textcolor && btnText) {
      btnText.style.color = textcolor; // Set initial text color
  }
    if (bordercolor) {
      btn.style.border = '1px solid' + bordercolor;
    }

    btn.addEventListener('mouseover', function () {
      
      btn.dataset.iconcolorhover ? btn.style.color = btn.dataset.iconcolorhover : "";
      // btn.dataset.borderColorOnHover ? btn.style.color = btn.dataset.borderColorOnHover : "";

      if (hoverBgcolor) {
        btn.style.backgroundColor = hoverBgcolor;
      }
      if (hoverTextColor && btnText) {
        btnText.style.color = hoverTextColor; // Change text color on hover
    }
    });

    btn.addEventListener('mouseout', function () {

      btn.dataset.iconcolor ? btn.style.color = btn.dataset.iconcolor : "";

      if (bgcolor) {
        btn.style.backgroundColor = bgcolor;
      }
        if (textcolor && btnText) {
            btnText.style.color = textcolor; // Reset text color
        }
    });
  });

  } catch (e) {
    console.log(e);
  }

});
