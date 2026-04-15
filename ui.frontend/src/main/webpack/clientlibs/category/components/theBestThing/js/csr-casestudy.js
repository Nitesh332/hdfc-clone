
document.addEventListener("DOMContentLoaded", function () {
  function dropdownBtn () {
      try {
        var aboutUsNewsRoom = document.querySelector(".about-us-news-room .teaser-imgwrap .cmp-teaser__description");
        if(aboutUsNewsRoom) {
          var selectorWrapList = document.querySelector(".about-us-news-room .selector-wraplist");
          aboutUsNewsRoom.insertAdjacentElement("afterend", selectorWrapList);
      }
      } catch (error) { }
    }
  
    dropdownBtn();
});