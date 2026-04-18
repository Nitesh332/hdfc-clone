document.addEventListener('DOMContentLoaded', function () {
    if (window.innerWidth < 992) {
        var notFirstGrayText = document.querySelectorAll('.not-in-mobile .cmp-text')
        notFirstGrayText.forEach(function (ele) {
            var nextAccUl = ele.children[1];

            var nestedAccordion = document.querySelector('.first-item-gray .cmp-text');
            nestedAccordion.appendChild(nextAccUl);
            ele.parentElement.remove()
        })

    }
})

$(function () {
    if($(window).innerWidth() < 992){
        $('.sitemap-container .cmp-container .text h2').on('click', function () {
            if ($(this).hasClass('active-heading')) {
                $(this).removeClass('active-heading');
                $(this).siblings('ul').removeClass('active-ul');
                $(this).siblings('ul').slideUp();
            }
            else {
                $(this).siblings('ul').addClass('active-ul');
                $(this).addClass('active-heading');
                $(this).siblings('ul').slideDown();
                $(this).parents('.text').siblings('.text').children('.cmp-text').children('h2').removeClass();
                $(this).parents('.text').siblings('.text').children('.cmp-text').children('ul').removeClass();
                $(this).parents('.text').siblings('.text').children('.cmp-text').children('ul').slideUp();
                $(this).parents().siblings('.common-flex').find('.cmp-text').children('ul').removeClass();
                $(this).parents().siblings('.common-flex').find('h2').removeClass();
                $(this).parents().siblings('.common-flex').find('.cmp-text').children('ul').slideUp();
                $('.first-item-gray ul li:first-child').siblings().hide();
                $('.first-item-gray ul li:first-child').removeClass();
            }
        })

        $('.first-item-gray ul li:first-child').on('click', function(){
            $(this).siblings().slideToggle();
            $(this).toggleClass('inner-list-active')
            $(this).parent().siblings('ul').children('li:not(:first-child)').slideUp();
            $(this).parent().siblings('ul').children('.inner-list-active').removeClass();
        })
    }
})