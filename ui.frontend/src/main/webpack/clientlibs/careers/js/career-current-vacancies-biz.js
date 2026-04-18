import api from './career-current-vacancies-api'
import render from './career-current-vacancies-render'

document.addEventListener("DOMContentLoaded", function () {
    var cityName = "na";
    var jobProfile = "na";
    var start = 0;
    var step = 8;
    var end = step;
    var cityNameval = document.getElementById("location-vacancy");
    var jobProfileVal = document.getElementById("jobprofile-vacancy");
    var button = document.querySelector("#vacancy-load-more-btn");

    if (button) {
        $(button).on("click", function (e) {

            e.preventDefault()
            start = step + 1;
            end = start + step;

            api.getCurrentVacancies(cityName, jobProfile, start, end, function (resp) {
                resp.end = end;
                resp.start = start;
                render.careerCurrentPage(resp);
            });
        })
    }

    if(cityNameval){
        cityNameval.addEventListener("change", function () {
            cityName = (this.value).toLowerCase();
            jobProfile = jobProfileVal.value;
            start = 0, end = 9;
            api.getCurrentVacancies(cityName, jobProfile, start, end, function (responseData) {
                document.querySelectorAll(".vacancy-item").forEach(function (el) {
                    el.remove();
                });
                responseData.end = end;
                responseData.start = start;
                render.careerCurrentPage(responseData);
            });
        });
    }

    if(jobProfileVal){
        jobProfileVal.addEventListener("change", function () {
            jobProfile = (this.value).toLowerCase();
            cityName = cityNameval.value;
            start = 0, end = 9;
            api.getCurrentVacancies(cityName, jobProfile, start, end, function (responseData) {
                document.querySelectorAll(".vacancy-item").forEach(function (el) {
                    el.remove();
                });
                responseData.end = end;
                render.careerCurrentPage(responseData);
                
            });
        });
    }
})