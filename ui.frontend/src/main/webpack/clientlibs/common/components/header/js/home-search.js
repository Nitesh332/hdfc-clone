document.addEventListener('DOMContentLoaded', function () {
    let desktopDynamicSearch = document.querySelector('.search');
    let mobileDynamicSearch = document.querySelector('.header-mobile .sf-search-wrapper');


    if (window.innerWidth < 991) {
        desktopDynamicSearch?.remove();
    } else {
        mobileDynamicSearch?.remove();
    }

    // if(desktopDynamicSearch || mobileStaticSearch){
    //     removeSearch();
    // }
})
