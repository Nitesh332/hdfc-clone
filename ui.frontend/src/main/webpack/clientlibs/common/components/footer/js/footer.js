// footerAccord();
emailSubErrorMsgHide();
quickLinksViewMore();


function toggleAccordion(element) {
  if (window.innerWidth <= 991) {
    // Adjust the threshold as needed
    // Toggle the active class on the clicked element
    element.classList.toggle("active");

    // Collapse all other accordions
    const accordions = document.querySelectorAll(".ft-list-wrap");
    accordions.forEach((acc) => {
      if (acc !== element && acc.classList.contains("active")) {
        acc.classList.remove("active");
      }
    });
  }
}

// Add click event listeners to ft-list-title elements
const accordionTitles = document.querySelectorAll(".ft-list-title");
accordionTitles.forEach((title) => {
  title.addEventListener("click", function () {
    const ftListWrap = this.closest(".ft-list-wrap");
    toggleAccordion(ftListWrap);
  });
});

//Quick links view more
function quickLinksViewMore() {
  var qlViewMoreBtn = document.getElementById("ql-viewmore");
  var quickLinks = document.querySelectorAll(".ql-wrap");
  var hiddenLinks = Array.from(quickLinks).slice(2);

  var allLinksHidden = true;

  hiddenLinks.forEach(function (link) {
    link.style.display = "none";
    link.style.maxHeight = "0";
    link.style.overflow = "hidden";
    link.style.transition = "max-height 0.3s ease";
  });

  qlViewMoreBtn?.addEventListener("click", function (event) {
    event.preventDefault();

    if (qlViewMoreBtn.textContent === "View More") {
      hiddenLinks.forEach(function (link) {
        link.style.display = "flex";
        link.style.maxHeight = link.scrollHeight + "px";
      });

      qlViewMoreBtn.textContent = "View Less";
      qlViewMoreBtn.classList.remove("more");
      qlViewMoreBtn.classList.add("less");
      qlViewMoreBtn.setAttribute("aria-expanded", "true");
      allLinksHidden = false;
    } else {
      quickLinks.forEach(function (link, index) {
        if (index > 1) {
          link.style.maxHeight = "0";
        }
      });

      qlViewMoreBtn.textContent = "View More";
      qlViewMoreBtn.classList.remove("less");
      qlViewMoreBtn.classList.add("more");
      qlViewMoreBtn.setAttribute("aria-expanded", "false");
      allLinksHidden = true;
    }
  });

}

//subscribe email error & success message show hide
function emailSubErrorMsgHide() {
  const emailSubscribe = document.querySelector(".emailsubcribe");
  const emailErrorMsg = document.querySelector(".error_message");
  const successMsg = document.querySelector(".success_message");
  const subBtn = document.querySelector(".subscribe-btn");
  // const emailWrap = document.querySelector("")

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  if (emailSubscribe && !emailSubscribe.closest(".no-msg")) {
    emailSubscribe.addEventListener("keyup", function () {
      const email = emailSubscribe.value;
      if (isValidEmail(email)) {
        emailErrorMsg.style.display = "none";
        emailSubscribe.parentElement.classList.remove("errorInput");
      } else {
        emailSubscribe.parentElement.classList.add("errorInput");
        emailErrorMsg.style.display = "block";
        emailErrorMsg.innerHTML = `<span class="icon-error"></span> Please enter a valid email address.`;
      }
    });

    subBtn?.addEventListener("click", function () {
      const email = emailSubscribe.value;
      if (!emailSubscribe.closest(".no-msg")) {
        if (isValidEmail(email)) {
          emailErrorMsg.style.display = "none";
          emailSubscribe.parentElement.classList.remove("errorInput");
          successMsg.style.display = "block";
          emailSubscribe.value = "";
          setTimeout(function () {
            successMsg.style.display = "none";
          }, 3000);
        } else {
          emailSubscribe.parentElement.classList.add("errorInput");
          emailErrorMsg.style.display = "block";
          emailErrorMsg.innerHTML = `<span class="icon-error"></span> Please enter a valid email address.`;
          successMsg.style.display = "none";
        }
      }
    });

  }
}

document.addEventListener("DOMContentLoaded", function (){
  var footerBg = document.querySelector("#footer");
  var footerBgColor = footerBg?.dataset.bgcolor;
  if (footerBgColor) {
    footerBg.style.backgroundColor = footerBgColor;
  }
} )

function dropRedirection(selectedOption){
  const url = selectedOption.getAttribute('data-href');
  const target = selectedOption.getAttribute('data-target');
  const followIndex = selectedOption.getAttribute('data-follow-index');
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = target;
  anchor.rel=followIndex;
  anchor.click();
}

document.getElementById('hdfcwebsite')?.addEventListener('change', function() {
  const selectedOption = this.options?.[this.selectedIndex];
  if (selectedOption) {
    dropRedirection(selectedOption);
  } 
});

document.getElementById('hdfcgroup')?.addEventListener('change', function() {
  const selectedOption = this.options?.[this.selectedIndex];
  if (selectedOption) {
    dropRedirection(selectedOption);
  } 
});