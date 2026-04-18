document.addEventListener("DOMContentLoaded", function () {

  try {
    var ctaBtn = document.querySelectorAll(".cmp-teaser__action-link");
    ctaBtn?.forEach((btn) => {
      var bgcolor = btn.dataset.bgcolor;
      var textcolor = btn.dataset.textcolor;
      var hoverBgcolor = btn.dataset.hoverbgcolor;
      var hoverTextColor = btn.dataset.hovertextcolor;
      var bordercolor = btn.dataset.bordercolor;
      var btnIcon = btn.querySelector(".cmp-teaser__action-link-icon");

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

    var cmpTeaser = document.querySelectorAll(".cmp-teaser");

    cmpTeaser?.forEach((teaserBg) => {
      var teaserBgColor = teaserBg.dataset.teaserbgcolor;
      var teaserBorderColor = teaserBg.dataset.teaserbordercolor
      if (teaserBgColor) {
        teaserBg.style.backgroundColor = teaserBgColor;
      }
      if(teaserBorderColor)
      {
        teaserBg.style.borderColor = teaserBorderColor;
      }
    });


  } catch (error) { 
    console.log(error);
  }

});
