import { articlesSettings } from "./merger-slider-home-loan";

document.addEventListener('DOMContentLoaded', function () {
    var articlesList = document.querySelector('.container.responsivegrid.articles .cmp-container')
    if (articlesList && articlesList.childElementCount > 4 || screen.width < 1081) {
        $('.articles-teaser:not(.hidden-articles) .container.responsivegrid.articles .cmp-container').slick(articlesSettings);
    }

})