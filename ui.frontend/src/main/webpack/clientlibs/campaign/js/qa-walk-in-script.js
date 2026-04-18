import getQaWalkInCSV from './get-qa-walk-in-csv';

document.addEventListener('DOMContentLoaded', function () {
    var qrWalkinCity = document.getElementById("qr-walkin-city");
    var qrWalkinVisitedCentre = document.getElementById("qr-walkin-visited-centre");
    var getQaWalkInJSON = getQaWalkInCSV.getQaWalkInJSON();

    var prevQrWalkinCityVal = "";
    var prevQrWalkinVisitedCentreVal = "";
    $(qrWalkinCity).on("change", function (e) {
        var val = this.value;
        prevQrWalkinCityVal = val;
        renderQrWalkinVisitedCentre(qrWalkinVisitedCentre)

    })

    $(qrWalkinVisitedCentre).on("change", function (e) {
        prevQrWalkinVisitedCentreVal = this.value;
    })

    renderQrWalkinCity(qrWalkinCity);
    function renderQrWalkinCity(qrWalkinCity) {
        Object.keys(getQaWalkInJSON).forEach(function (eachCity) {
            $(qrWalkinCity).append(
                getOptionTag({
                    text: eachCity.toUpperCase(),
                    value: eachCity.toUpperCase(),
                    class: "qa-walkin-city-option",
                    selected: prevQrWalkinCityVal,
                })
            );
        })
    }
    function renderQrWalkinVisitedCentre(qrWalkinVisitedCentre) {
        $(".qa-walkin-visited-option").remove();
        if (getQaWalkInJSON[prevQrWalkinCityVal]) {
            getQaWalkInJSON[prevQrWalkinCityVal].forEach(function (eachData) {
                $(qrWalkinVisitedCentre).append(
                    getOptionTag({
                        text: eachData.toUpperCase(),
                        value: eachData.toUpperCase(),
                        class: "qa-walkin-visited-option",
                        selected: prevQrWalkinVisitedCentreVal,
                    })
                );
            });
        }

    }
    function getOptionTag(data) {
        var isSelected = "";
        if (data.selected == data.text) {
            isSelected = "selected";
        }
        return "<option  " + isSelected + ' class="' + data.class + '" value="' + data.value + '">' + data.text + "</option>";
    }
})