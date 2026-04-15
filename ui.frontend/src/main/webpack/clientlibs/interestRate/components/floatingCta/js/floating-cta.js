let showCta = true;
const floatingCta = document.getElementById("floatingCta");
const closeCtaBtn = document.querySelector(".closeCta");
const sideChamber = document.getElementById("sidebarChamber");
const show = document.querySelector(".shown");
const quickLinkWidget = document.querySelector(".quicklinkwidget .sticky_quickylinks");

function updateCtaAriaLabel() {
  closeCtaBtn?.setAttribute(
    "aria-label",
    floatingCta?.classList.contains("shown")
      ? "Hide financing information"
      : "Show financing information"
  );
}

document.addEventListener("DOMContentLoaded",function(){
  try {
    if(sideChamber && !sideChamber.classList.contains("hideSideChamber")){
      closeCtaBtn.classList.add("closeCtaWithSideChamber")
    }
    if(sideChamber && sideChamber.classList.contains("hideSideChamber")){
      floatingCta.classList.add("shownTwo");
    }
    if(quickLinkWidget && quickLinkWidget.classList.contains("hideNavigation")){
      floatingCta.classList.add("shownNavigation");
    }
    if(quickLinkWidget && !quickLinkWidget.classList.contains("hideNavigation")){
      closeCtaBtn.classList.add("closeCtaWithNavigation")
      floatingCta.classList.add("shownNavigationTwo")
    }
    if(!sideChamber && !quickLinkWidget){
      floatingCta.classList.add("shownNavigation");
    }
    floatingCta.classList.add("shown");
    updateCtaAriaLabel();
  } catch (error) {
    
  }
  
});


function handleCtaButton (ctaClass){
    if(!show){
      closeCtaBtn.classList.add(ctaClass)

    }
    else{
      closeCtaBtn.classList.remove(ctaClass);
    }
  }

if (closeCtaBtn) {
  console.log("closeCtaBtn exists.");
  closeCtaBtn.addEventListener("click", function () {
  floatingCta.classList.toggle("shown");
  updateCtaAriaLabel();
  showCta = false;
  if(window.innerWidth <= 768){
   if(sideChamber && !sideChamber.classList.contains("hideSideChamber")){
     handleCtaButton("closeCtaWithSideChamber");
   }
   else{
    floatingCta.classList.toggle("shownTwo");
   }

   if(quickLinkWidget && !quickLinkWidget.classList.contains("hideNavigation")){
    handleCtaButton("closeCtaWithNavigation")
    if(!show){
      floatingCta.classList.add("shownNavigationTwo")
    }
    else{
      floatingCta.classList.remove("shownNavigationTwo")
    }
   }
   else{
    floatingCta.classList.toggle("shownNavigation");
   }
  }
  });
}