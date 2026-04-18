document.addEventListener("DOMContentLoaded", function () {
    if (window.innerWidth <= 991) {
      let accTriggers = document.querySelectorAll(".cmp-teaser__title");
      let headerHeight = document.querySelector(".header-mobile").offsetHeight;

        accTriggers.forEach(function (accTrigger) {

          if (accTrigger.closest(".cmp-tabs__tabpanel--active")){
            accTrigger.classList.add("active");
            accTrigger.nextElementSibling.classList.add('show-acc');
          }

            accTrigger.addEventListener("click", function () {
                // Remove 'active' class from all triggers
                accTriggers.forEach(function (otherTrigger) {
                    if (otherTrigger !== accTrigger) {
                        otherTrigger.classList.remove('active');
                        otherTrigger.nextElementSibling.classList.remove('show-acc');
                    }
                });

                // Add 'active' class and 'show-acc' class to the clicked trigger
                this.classList.toggle('active');
                this.nextElementSibling.classList.toggle('show-acc');


                setTimeout(() => {
                    let scrollPosition = this.getBoundingClientRect().top + window.scrollY - headerHeight - 15;
                    window.scrollTo({
                        top: scrollPosition,
                        behavior: 'smooth'
                    });
                }, 500);

            });
        });

    }
});
