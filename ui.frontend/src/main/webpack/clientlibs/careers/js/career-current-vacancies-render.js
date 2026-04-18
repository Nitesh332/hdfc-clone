import template from './career-current-vacancies-template'
var render = {};
render.careerCurrentPage = function renderCareerCurrentPage(responseData) {
    var html = '';
    var button = document.querySelector("#vacancy-load-more-btn");

    responseData && responseData.data && responseData.data.forEach(function (eachitem,index) {
            eachitem.count = responseData.start + (index + 1)
        html += template.careerCurrentVacanciesItem(eachitem)

    });
    if (html) {
        document.querySelector(".vacancy-avaiable").style.display = "block";
        document.querySelector(".vacancy-not-avaiable").style.display = "none";
    } else {
        document.querySelector(".vacancy-avaiable").style.display = "none";
        document.querySelector(".vacancy-not-avaiable").style.display = "block";
    }

    document.querySelector(".current-vacancy-card").innerHTML += html;

    var cardCount = responseData.totalCount + " Results";
    document.querySelector("#vacancy-data").innerHTML = cardCount;

    if (responseData.data.length < responseData.end) {
        button.style.display = "none";
    }else{
        button.style.display = "inline-block";
    }
    $(".job-info").unbind();
    $(".job-info").click(function () {
        $(this).parent().parent().siblings().children(".vacancy-content").slideUp();
        $(this).parent().siblings(".vacancy-content").slideToggle();
      });
}
export default render;