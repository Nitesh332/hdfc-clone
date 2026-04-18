use(function () {
    var langHref;
    if(currentPage.getPath().includes('/content/housingdevelopmentfinancecorp/in/en/')) {
        langHref = ""+currentPage.getPath().replace("/content/housingdevelopmentfinancecorp/in/en/","/")
    }else{
        langHref = ""+currentPage.getPath().replace("/content/housingdevelopmentfinancecorp/in/en","/")
    }
    return { langHref: langHref };
});