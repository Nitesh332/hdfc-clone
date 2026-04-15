

document.addEventListener("DOMContentLoaded", function () {
  // function shareIcons () {
  //     try {
  //         var socialShareLink = document.querySelector(".pdf-box .news-content .btn-box");

  //       if(socialShareLink) {
  //         var shareDropDown = document.querySelector('.full-width-pdf .sharedropdown');
  //         socialShareLink.appendChild(shareDropDown)
  //     }
  //     } catch (error) { 
  //         console.log("Error",error)
  //     }
  //   }
  function shareIcons() {
    try {
      var socialShareLinks = document.querySelectorAll(".pdf-box .news-content .btn-box");

      if (socialShareLinks.length > 0) {
        socialShareLinks.forEach(function (socialShareLink) {
          let dropdown = socialShareLink.closest(".full-width-pdf").querySelector(".sharedropdown");
          socialShareLink.appendChild(dropdown)
        })
      }
    } catch (error) {
      console.log("Error", error)
    }
  }
  shareIcons();
});