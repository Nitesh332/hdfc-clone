import sendAPI from "../../api-event/send-api";
if (location.href.includes("/campaign/middle-east2")) {
    var isApiCalled = false;
    var url = "/content/dam/housingdevelopmentfinancecorp/content-fragments/json-data/middle-east-income-source-with-country-code.json"
    sendAPI("GET", url).then(function (resp) {
        resp = JSON.parse(resp);
        document.querySelectorAll('[name="countryCode"]').forEach(function (eachEl) {
            eachEl.addEventListener("change", function (e) {
                var monthlyincome = document.getElementById("monthly-income")
                var htm = "";
                resp[this.value].forEach(function (each) {
                    htm += getOptionTag(each);
                })
                monthlyincome.innerHTML = htm
            })
        })

        function getOptionTag(data) {
            data.selected = data.selected ? data.selected : "";
            return '<option value="' + data.value + '" ' + data.selected + '> ' + (data.text) + '</option>'

        }
    }).catch(function (error) {
        console.warn(error);
    })
}