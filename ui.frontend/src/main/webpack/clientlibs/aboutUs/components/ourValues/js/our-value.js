document.addEventListener("DOMContentLoaded", function () {
  if (window.innerWidth <= 991) {
    let accTriggers = document.querySelectorAll(".our-values-tabs .cmp-teaser__action-container");
    let headerHeight = document.querySelector(".header-mobile").offsetHeight;

    accTriggers?.forEach(function (accTrigger) {

      if (accTrigger.closest(".cmp-tabs__tabpanel--active")) {
        accTrigger.classList.add("active");
        accTrigger.closest(".cmp-teaser__content ").querySelector(".cmp-teaser__description").classList.add('show-acc');
      }

      accTrigger.addEventListener("click", function () {

        if(!accTrigger.classList.contains("active")){

          // Remove 'active' class from all triggers
          accTriggers.forEach(function (otherTrigger) {
          if (otherTrigger !== accTrigger) {
            otherTrigger.classList.remove('active');
            otherTrigger.closest(".cmp-teaser__content ").querySelector(".cmp-teaser__description").classList.remove('show-acc');
          }
        });
        
        // Add 'active' class and 'show-acc' class to the clicked trigger
        this.classList.toggle('active');
        this.closest(".cmp-teaser__content ").querySelector(".cmp-teaser__description").classList.toggle('show-acc');
      }
        
      });
    });

  }
});
