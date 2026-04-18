
import { initialiseDropdown } from "./preselectdropdown";
// function getCityApi() {
//     try {
//         return new Promise(function (resolve, reject) {
//             if (localStorage.getItem("developerCityData")) {
//                 let response = JSON.parse(localStorage.getItem("developerCityData"));
//                 resolve(response);
//                 return response;
//             } else {
//                 apiUtility.getDeveloperPortalCityMasterFn().then(function (response) {
//                     localStorage.setItem("developerCityData", JSON.stringify(response));
//                     let data = JSON.parse(localStorage.getItem("developerCityData"));
//                     resolve(response);
//                     return data;
//                 }).catch(function (error) {
//                     console.log("Error!!");
//                     reject(error);
//                 })
//             }

//         })
//     } catch (error) {

//     }
// }
function getCityApi() {
    const cachedData = localStorage.getItem("developerCityData");

    if (cachedData) {
        return Promise.resolve(JSON.parse(cachedData));
    }

    return apiUtility.getDeveloperPortalCityMasterFn()
        .then(response => {
            localStorage.setItem("developerCityData", JSON.stringify(response));
            return response;
        })
        .catch(error => {
            console.error("Error fetching city data:", error);
            throw error;
        });
}

export async function renderDropdown(elementId) {
    var element = document.querySelector("#" + elementId);
    if (!element) return;

    let labelText = element.closest(".form-options-extended") ? element.closest(".form-options-extended").querySelector("label").innerText : "Select Option";

    let masterData = await getCityApi(); // Fetch master data

    let storedData = localStorage.getItem("developerData");
    let storedValues = storedData ? JSON.parse(storedData) : {};
    let selectedCity = storedValues.city || null;
    let selectedLocation = storedValues.locality || null;

    let htmlStr = `<option value="NA" disabled selected>${labelText}</option>`;

    if (elementId === "cities_selected") {
        masterData.forEach(cityData => {
            let isSelected = cityData.city === selectedCity ? "selected" : "";
            if (cityData.city) {
                htmlStr += `<option value="${cityData.city}" ${isSelected}>${cityData.city}</option>`;
            }
        });
    } else if (elementId === "locality_selected") {
        if (selectedCity) {
            let cityData = masterData.find(city => city.city === selectedCity);
            if (cityData) {
                cityData.location.forEach(loc => {
                    let isSelected = loc === selectedLocation ? labelText : "";
                    htmlStr += `<option value="${loc}" ${isSelected}>${loc}</option>`;
                });
            }
        }
    }

    element.innerHTML = htmlStr;
    initialiseDropdown(element);
}
document.addEventListener('change', function (event) {
    if (event.target.matches("#cities_selected")) {
        let localityDropdown = document.querySelector("#locality_selected");
        let labelText = localityDropdown.closest(".form-options-extended") ? localityDropdown.closest(".form-options-extended").querySelector("label").innerText : "";
        if (localityDropdown.virtualSelect) {
            localityDropdown.virtualSelect.destroy();
        }
        let selectedCity = event.target.value;
        let storedData = localStorage.getItem("developerData");
        let data = storedData ? JSON.parse(storedData) : {};
        // data.city = selectedCity;
        localStorage.setItem("developerData", JSON.stringify(data));
        if (localityDropdown) {
            let masterData = JSON.parse(localStorage.getItem("developerCityData"));
            let localityArr = [];
            let cityData = masterData.find(city => city.city === selectedCity);
            if (cityData) {
                cityData.location.forEach(loc => {
                    let locationObject = {
                        label: loc,
                        value: loc,
                    }
                    localityArr.push(locationObject);
                });
            }
            localityArr = localityArr.sort((a, b) => a.label.localeCompare(b.label));

            let selectedLocality = data.locality && localityArr.some(loc => loc.value === data.locality) ? data.locality : null;

            VirtualSelect.init({
                ele: localityDropdown,
                search: true,
                options: localityArr,
                selectedValue: selectedLocality,
                placeholder: labelText || '',
                noOptionsText: 'Please select the City.',
            });
        }
    }
});

document.addEventListener("DOMContentLoaded", function () {
    renderDropdown("cities_selected");
    renderDropdown("locality_selected");
})
