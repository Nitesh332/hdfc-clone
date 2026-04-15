
document.addEventListener("DOMContentLoaded", function () {
    let accTriggers = document.querySelectorAll(".pd-features_wrapper .tabs-blocks .cmp-teaser__title");
    let accordionBound = false;

    function bindAccordion() {
        if (!accordionBound) {
            let headerHeight = document.querySelector(".header-mobile")?.offsetHeight || 0;
            let hasActive = Array.from(accTriggers).some(trigger => trigger.classList.contains("active"));
            accTriggers.forEach(function (accTrigger) {
                let firstChild = accTriggers[0];
                if (firstChild && !hasActive) {
                    firstChild.classList.add("active");
                    firstChild.nextElementSibling.classList.add('show-acc');
                }
                accTrigger.addEventListener("click", function () {
                    accTriggers.forEach(function (otherTrigger) {

                        if (otherTrigger !== accTrigger) {
                            otherTrigger.classList.remove('active');
                            otherTrigger.nextElementSibling.classList.remove('show-acc');
                        }
                    });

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

            accordionBound = true;
        }
    }

    function unbindAccordion() {
        accTriggers.forEach(accTrigger => {
            let newEl = accTrigger.cloneNode(true);
            accTrigger.parentNode.replaceChild(newEl, accTrigger);
        });
        accTriggers = document.querySelectorAll(".pd-features_wrapper .tabs-blocks .cmp-teaser__title");
        accordionBound = false;
    }

    function handleResize() {
        try {
            const nowMobile = window.innerWidth <= 991;
            if (nowMobile && !accordionBound) {
                bindAccordion();
            } else if (!nowMobile && accordionBound) {
                unbindAccordion();
            }
        } catch (error) {
            void error
        }
    }

    handleResize(); // initial call
    window.addEventListener("resize", handleResize);
});