$(function () {
    $('.boldHead').on('click', function () {
        if (window.innerWidth < 992) {
            $(this).children('.accordianShow').slideToggle();
            $(this).children(".accordianShow").parents('.wrapLists').siblings().find('.accordianShow').slideUp();
            $(this).children(".accordianShow").parent().siblings().find('.accordianShow').slideUp();
            $(this).children(".accordianShow").parents('.wrapLists').siblings().find('.active').removeClass('active');
            $(this).children(".accordianShow").parent().siblings().removeClass('active');
            $(this).toggleClass('active');
        }
    })
})