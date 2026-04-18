// Progress bar
function updateProgressBar() {
  const progressBar = document.querySelector('.progress-bar-container >.cmp-container');
  const section = document.querySelector('.bd-container');
  const pageWrapper = document.querySelector('.pageWrapper');
  const headerHeight = parseInt(window.getComputedStyle(pageWrapper).paddingTop);
  const sectionHeight = section.offsetHeight;
  const sectionTop = section.offsetTop - headerHeight; // Account for header offset
  const sectionBottom = sectionTop + sectionHeight; // Bottom of the section
  const windowHeight = window.innerHeight;
  const scrollPosition = window.scrollY; // Account for fixed header
  let progress;

  if (scrollPosition <= sectionTop) {
    progress = 0;
  } else if (scrollPosition >= sectionBottom - windowHeight) {
    progress = 100;
  } else {
    progress = ((scrollPosition - sectionTop) / (sectionHeight - windowHeight)) * 100;
  }
  progressBar.style.width = progress + '%';
}

updateProgressBar();
window.addEventListener('scroll', updateProgressBar);
window.addEventListener('resize', updateProgressBar);
