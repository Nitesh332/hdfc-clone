$(document).ready(function () {
    $('.share_social').on('click', function (event) {
        shareonmobile(event);

    })
});

function shareonmobile(event) {
    try {
        var isMobile
        var x = window.matchMedia("(max-width: 768px)");
        if (x.matches) { // If media query matches
            isMobile = true;
        } else {
            isMobile = false;;
        }
        var element = document.getElementById('text');
        var medium = event.currentTarget.getAttribute('data-medium');
        var currentPage = window.location.href;

        var pageTitle = document.title;
        var calculatorName = $('.cal-name').val();

        if (isMobile) {
            var shareData = {
                title: document.title,
                url: currentPage,
            }

            navigator.share(shareData).then(function (e) {
                // resultPara.textContent = 'MDN shared successfully'
            }).catch(function (e) {
                // resultPara.textContent = 'Error: ' + e
            })

        } else {
            shareOnSocialMedia(medium, currentPage, pageTitle);
        }
    } catch (err) { }
}

function shareOnSocialMedia(medium, path, pageTitle) {
    var url;
    var facebookUrl = 'http://www.facebook.com/sharer.php?u=';
    var pinterestUrl = 'https://www.pinterest.com/pin/create/button/?';
    var whatsappUrl = 'https://api.whatsapp.com/send?text=';
    var fbmessenger = 'fb-messenger://share/?';
    var linkedin = 'https://www.linkedin.com/sharing/share-offsite/?';
    var instagramUrl = "https://www.instagram.com/hdfchomeloans/";

    if (medium == "facebook") {
        url = facebookUrl + '' + path;
    } else if (medium == "whatsapp") {
        url = whatsappUrl + pageTitle + path + "&utm_source=whatsapp";
    } else if (medium == "twiteer") {
        url = "https://twitter.com/intent/tweet?" + pageTitle + "&url=" + path;
    } else if (medium == "messenger") {
        url = fbmessenger + "link=" + path + "&utm_source=messenger";;
    } else if (medium == "pinterest") {
        url = pinterestUrl + "media=" + path;
    } else if (medium == "instagram") {
        url = instagramUrl;
    } else if (medium == "email") {
        url = "mailto:?" + pageTitle + "&body=" + path;
    } else if (medium == 'linkedin') {
        url = linkedin + 'url=' + path;
    }

    if (url != '' && url != undefined) {
        window.open(url, '_blank');
    }
}
