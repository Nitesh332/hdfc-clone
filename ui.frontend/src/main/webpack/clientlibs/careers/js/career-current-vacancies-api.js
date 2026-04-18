var api = {};
api.getCurrentVacancies = function apiGetCurrentVacancies(cityName, jobProfile, start, end, callBack) {
    var xhr = new XMLHttpRequest();
    xhr.withCredentials = true;
    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            if (this.status == 200) {
                try {
                    var responseData = JSON.parse(this.response);
                    callBack(responseData);
                } catch (error) {
                    console.warn(error);
                    callBack([]);
                }
            } else {
                callBack([]);
            }
        }
    });
    
    var url = "/content/housingdevelopmentfinancecorp/api/careerCurrentApl." + cityName + "." + jobProfile + "." + start + "." + end + ".json";
    xhr.open("GET", url);
    xhr.send();
}

export default api