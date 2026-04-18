let showCta = true;
const floatingCta = document.getElementById("floatingCta");
const closeCtaBtn = document.querySelector(".closeCta");

window.onscroll = function () {
  if (floatingCta && showCta) {
    scrollFunction();
  }
};

function scrollFunction() {
  if ( document.body.scrollTop > 250 || document.documentElement.scrollTop > 250){
    floatingCta.classList.add("shown");
  } else {
    floatingCta.classList.remove("shown");
  }
}

if (closeCtaBtn) {
  console.log("closeCtaBtn exists.");
  closeCtaBtn.addEventListener("click", function () {
    floatingCta.classList.toggle("shown");
    showCta = false;
  });
}