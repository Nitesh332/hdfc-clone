// about blog 

$(".about-blog-rte .rte-wrap .blog-desc").slice(0, 1).show();
$(".readBlog-btn").on('click', function (e) {

    e.preventDefault();
    $(".about-blog-rte .rte-wrap .blog-desc:hidden").slice(0, 1).slideDown();
    if ($(".about-blog-rte .rte-wrap .blog-desc:hidden").length == 0) {
        $(".readBlog-btn").hide();
    }
});

// about blog 
$(".latest-post").slice(0, 9).show();
$(".blue-btn").on('click', function (e) {

    e.preventDefault();
    $(".latest-post:hidden").slice(0, 9).slideDown();

    if ($(".latest-post:hidden").length == 0) {
        $(".blue-btn").hide();
    }
});