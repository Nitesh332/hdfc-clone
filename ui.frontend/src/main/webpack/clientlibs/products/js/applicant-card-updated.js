function applicantCard() {
    $(document).find('.applicant-card .teaser:first-child').addClass('active');
    $('.cmp-teaser__pretitle').on('click', function () {
      $(this).parents('.teaser').addClass('active');
      $(this).parents('.teaser').siblings().removeClass('active');
    })
}
document.addEventListener("DOMContentLoaded",function()
{
    applicantCard();
})