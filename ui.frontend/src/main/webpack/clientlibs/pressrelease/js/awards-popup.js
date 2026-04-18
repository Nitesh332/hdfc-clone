document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelectorAll(".award-popup-card").length > 0) {
    var backdrop = document.querySelector(".black-backdrop");
    var popupTargets = document.querySelectorAll(".award-popup-card");
    var profilePopup = document.getElementById("award-popup-id");
    var profilePopupContent = document.getElementById("popup-card-data");
    var closeBtn = document.querySelector(".close-award");

    closeBtn.addEventListener("click", function (e) {
      backdrop.classList.add("backdrop-hidden");
      profilePopup.style.display = "none";
      profilePopupContent.innerHTML = "";
      document.body.style.overflow = 'unset'
    });
    
    profilePopup.addEventListener("click", function (e) {
      if (e.target.closest(".award-popup-wrap")) return;
      backdrop.classList.add("backdrop-hidden");
      profilePopup.style.display = "none";
      profilePopupContent.innerHTML = "";
      document.body.style.overflow = 'unset'
    });

    // Check if there is more than one image
    popupTargets.forEach(function (pop) {
      pop.addEventListener("click", function (event) {
        var target = event.target.closest(".award-popup-card");
        var multiImgs = target.dataset.extraImg && target.dataset.extraImg.split(',')
        var multiStr = ''

        if (multiImgs && multiImgs.length > 0) {
          multiImgs.forEach(function(img) {
            multiStr += '<img src="' + img + '" alt="Award Image">'
          })
        }

        var dataObj = {
          title: target.dataset.title,
          imgPath: target.dataset.img,
          desc: target.dataset.desc ? target.dataset.desc : "",
        };
        var imgStr = '<img src="' + dataObj.imgPath + '" alt="Award Image">';
        var popupContent =
          '<h2 class="awards-accolades-modal-title">' +
          dataObj.title +
          "</h2>" +
          '<div class="awards-images-slick">' +
          (dataObj.imgPath ? imgStr : "") +
          (multiStr ? multiStr : '') +
          "</div>" +
          '<div class="awards-accolades-modal-desc">' +
          dataObj.desc +
          "</div>";
        profilePopupContent.innerHTML = popupContent;
        backdrop.classList.remove("backdrop-hidden");
        profilePopup.style.display = "block";
        document.body.style.overflow = 'hidden'

        var imgCollector = document.querySelectorAll(".awards-images-slick img");

        if (imgCollector.length > 1) {
          setTimeout(function() {
            $(".awards-images-slick").slick({
              dots: false,
              infinite: false,
              slidesToShow: 1,
              slidesToScroll: 1,
              accessibility: false,
              adaptiveHeight: true,
            });

            var prevBtnAwardsy = document.querySelector(".awards-images-slick .slick-prev");
            var nextBtnAwardsy = document.querySelector(".awards-images-slick .slick-next");
            nextBtnAwardsy.innerHTML = "";
            prevBtnAwardsy.innerHTML = "";
            prevBtnAwardsy.style = "";
          }, 200)
        }

      });
    });
  }
});

var loadflag = false;
var loadflagArr = [];
var changeflag = false;
var changeflagArr = [];
var count = 0;

$(function () {
  if (document.querySelector(".options.press-release-dropdown")) {
    var pressDD = document.querySelector(
      ".options.press-release-dropdown select"
    );
    var pressOptions = pressDD.querySelectorAll("option");
    var yearVals = [];
    var optionStr = "";

    pressOptions.forEach(function (year) {
      yearVals.push(year.value);
    });

    var sortedYears = yearVals.sort(function (a, b) {
      return Number(b) - Number(a);
    });

    sortedYears.forEach(function (year) {
      optionStr += '<option value="' + year + '">' + year + "</option>";
    });

    pressDD.innerHTML = "";
    pressDD.innerHTML = optionStr;
  }

  var selectedYear = $(".press-release-dropdown select").val();

  $(".award-popup-card").each(function (index) {
    var cardYear = $(this).attr("data-award-year");

    if (cardYear == selectedYear) {
      $(this).css("display", "block");

      if (count % 2 === 0) {
        $(this).css("background", "#f2f2f2");
        $(this).css("margin-left", "unset");
      } else {
        $(this).css("background", "#fff");
        $(this).css("margin-left", "auto");
        if (window.innerWidth > 768) $(this).css("margin-right", "20px");
      }

      if (window.innerWidth > 768) {
        if (loadflagArr.length === 2) {
          loadflag = !loadflag;
          loadflagArr = [];
        }
        loadflagArr.push("str");

        if (loadflag) {
          $(this).css("background", "#fff");
        } else {
          $(this).css("background", "#f2f2f2");
        }
      }
      count++;
    }
  });
  count = 0;

  $(".press-release-dropdown select").on("change", function () {
    var changeSelected = $(this).val();

    $(".award-popup-card").each(function () {
      var cardYear = $(this).attr("data-award-year");

      if (cardYear == changeSelected) {
        $(this).css("display", "block");
        if (count % 2 === 0) {
          $(this).css("background", "#f2f2f2");
          $(this).css("margin-left", "unset");
        } else {
          $(this).css("background", "#fff");
          $(this).css("margin-left", "auto");
        }

        if (window.innerWidth > 768) {
          if (changeflagArr.length === 2) {
            changeflag = !changeflag;
            changeflagArr = [];
          }
          changeflagArr.push("str");

          if (changeflag) {
            $(this).css("background", "#fff");
          } else {
            $(this).css("background", "#f2f2f2");
          }
        }
        count++;
      } else {
        $(this).css("display", "none");
      }
    });
    count = 0;
    changeflagArr = [];
    changeflag = false;
  });
});