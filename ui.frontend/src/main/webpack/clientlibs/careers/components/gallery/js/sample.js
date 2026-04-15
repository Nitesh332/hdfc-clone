var containers = document.querySelectorAll(".csr-img-container");

var button = document.querySelector(".gallery-view-all");

containers.forEach((container)=>{
    button.addEventListener("click",()=>{
        if(container.classList.contains("hide")){
            container.classList.remove("hide")
        }
        button.style.display = "none";
    })
})

if(window.innerWidth < 768){
    var sortedPicture = {};
    var allPictures = document.querySelectorAll(".csr-gallery .csr-img-container");
    var masonryColOne = document.querySelector(".csr-gallery .masonry-column-1");
    if(allPictures){
        allPictures.forEach((ele)=>{
            if(ele.querySelector(".cmp-teaser")){
                var getId = ele.querySelector(".cmp-teaser").getAttribute("id");
                sortedPicture[getId] = ele;
            }
        })
    }
    document.querySelector('.csr-gallery .masonry-column-2')?.remove();
    document.querySelector('.csr-gallery .masonry-column-3')?.remove();
    
    for (const item in sortedPicture) {
        masonryColOne.appendChild(sortedPicture[item])
      }
}

