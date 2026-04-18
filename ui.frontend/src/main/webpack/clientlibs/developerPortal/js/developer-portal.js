import DataTable from "../js/datatable";
// import { showModal } from "../../common/js/get-web-to-call";
import { showModal } from "./modal";
import { preselectDropdown } from "./preselectdropdown";
const developerPortalForm = document.getElementById("developer-portal-form");
const errorElements = developerPortalForm.querySelectorAll(".error-txt");
let flag = false;
let encryptFlag = itemTwoFlag == "true" ? true : false;

document.querySelector("input[name='projectName']")?.addEventListener("input", function (event) {
    event.target.value = event.target.value.replace(/[<>&;,'"]/g, '').replace(/--/g, '');
});
const input = document.querySelector("input[name='projectName']");

function sanitize(e) {
    e.target.value = e.target.value
        .replace(/[<>&;,'"]/g, '')
        .replace(/--/g, '');
}

if (input) {
    input.addEventListener("input", sanitize);
    input.addEventListener("keyup", sanitize);
    input.addEventListener("change", sanitize);
}
function handleFormSubmit(event, submitText) {
    event.preventDefault();
    const cityElement = document.querySelector("[name='city']");
    const localityElement = document.querySelector("[name='locality']");
    const projectElement = document.querySelector(" input[name='projectName']");
    var submit = event.currentTarget.querySelector('[type=submit]');
    let city = cityElement?.value?.trim();
    let locality = localityElement?.value?.trim();
    let project = projectElement?.value?.trim();
    const isProjectEmpty = !project || project === "NA";
    const isCityEmpty = !city || city === "NA";
    const isLocalityEmpty = !locality || locality === "NA";
    if (isProjectEmpty && isCityEmpty && isLocalityEmpty) {
        errorElements.forEach(function (ele) {
            const msg = ele.closest(".form-options-extended, .form-text-extended")
                ?.querySelector(".cmp-error")
                ?.dataset?.errormsg;

            if (msg) ele.innerText = msg;
        });
        return;
    }
    if (!isCityEmpty && isLocalityEmpty) {
        const localityErrorEl = document.querySelector("#locality_selected")
            ?.closest(".form-options-extended")
            ?.querySelector(".error-txt");

        if (localityErrorEl) {
            localityErrorEl.innerText = localityErrorEl.closest(".form-options-extended, .form-text-extended")
                ?.querySelector(".cmp-error")
                ?.dataset?.errormsg;
        }
        return;
    }

    city = city === "NA" ? "" : city;
    locality = locality === "NA" ? "" : locality;
    project = project === "NA" ? "" : project;

    const formData = new FormData();
    const requestData = JSON.stringify({ LOCATION: locality, PROJECTNAME: project, STATE: "", CITY: city.toLowerCase() })
    if (encryptFlag) {
        formData.append('data', AesUtil.ed(requestData));
    } else {
        formData.append('data', requestData);
    }
    // formData.append('data', JSON.stringify({ LOCATION: locality, PROJECTNAME: project, STATE: "", CITY: city.toLowerCase()}));
    addLoader(submit, submitText);
    fetch('/content/housingdevelopmentfinancecorp/api/developer.json', {
        method: 'POST',
        body: formData,
    })
        .then(response => {
            if (!response.ok) {
                errorHandler(submit);
                throw new Error(`Network response was not ok: ${response.statusText}`);
            }
            return response.text();
        })
        .then(responseData => {
            let data;
            try {
                data = JSON.parse(AesUtil.dd(responseData));
            } catch (error) {
                console.error("Error parsing response data:", error);
                errorHandler(submit);
                return;
            }
            if (data.status !== "FAILURE") {
                const developerData = {
                    city: city,
                    locality: locality,
                    projectName: project ? project : "",
                    projects: data.responseJson.data.project
                };
                localStorage.setItem("developerData", JSON.stringify(developerData));
                window.location.href = "/content/housingdevelopmentfinancecorp/in/en/project-listing.html";
            } else if (data.responseJson.title == "Bad Request" && data.responseJson.errors[0].code == "102") {
                const developerData = {
                    city: city,
                    locality: locality,
                    projectName: project ? project : "",
                    projects: {},
                };
                localStorage.setItem("developerData", JSON.stringify(developerData));
                window.location.href = "/content/housingdevelopmentfinancecorp/in/en/project-listing.html";

            } else {
                preselectDropdown();
                errorHandler(submit);
            }

        })
        .catch(error => {
            console.warn(error, "Error!");
            errorHandler(submit);
        });

}
function addLoader(submit, submitText) {
    submit.style.opacity = 0.3;
    submit.disabled = true;
    submit.innerHTML = '<div class="loader"></div>';
    setTimeout(function () {
        submit.innerHTML = submitText;
        submit.style.opacity = 1;
        submit.disabled = false;
    }, 3000);

}
function errorHandler(submit) {
    var popUp = document.querySelector(".something-went-wrong-popup");
    var backdrop = document.querySelector('.loan-modal-backdrop')
    showModal(popUp, backdrop);
    submit.disabled = false;
    submit.style.opacity = 1;

}
function renderTableRows(data) {
    return data.map((item, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${item.projectname}</td>
            <td>${item.city}</td>
            <td>${item.location}</td>
            
        </tr>
    `).join('');
}

function renderTable(responseData) {
    responseData = Array.from(
        new Map(responseData.map(item => [item.projectname, item])).values()
    );
    const tableBody = document.querySelector("#developer-info tbody");
    const resultsCount = document.getElementById("no-of-result");

    if (resultsCount) {
        resultsCount.innerText = responseData.length ? responseData.length : 0;
    }

    if (tableBody) {
        tableBody.innerHTML = renderTableRows(responseData);
    }
}

function initialiseTable() {

    if (!flag) {
        try {
            const storedData = localStorage.getItem("developerData");
            if (!storedData) return;
            preselectDropdown();
            const responseData = JSON.parse(storedData);
            var htmlData = "";
            if (responseData) {
                if (responseData.projects.length > 0) {
                    renderTable(responseData.projects);
                    new DataTable('#developer-info', {
                        dom: '<"table-wrapper"t><"page-wrapper"<"table-info"li><"pagination-wrapper"p>>',
                        searching: false,
                        pagingType: "simple_numbers",
                        autoWidth: false,
                        language: {
                            paginate: { next: " ", previous: " " },
                            info: " _START_-_END_ of _TOTAL_ Items",
                            lengthMenu: "Items Per Page _MENU_"
                        }
                    });
                } else {
                    htmlData = "<h2 class='no-record'>No Record Found !</h2>";
                    document.querySelector("#response-div").innerHTML = htmlData;
                }
            }
        } catch (error) {
            console.log("Error:", error);
        }
        flag = false;
    }

}

if (developerPortalForm) {
    var submit = developerPortalForm.querySelector('[type=SUBMIT]');
    const submitText = submit.innerHTML;
    developerPortalForm.addEventListener("submit", function (event) {
        handleFormSubmit(event, submitText)
    });

}
document.addEventListener("DOMContentLoaded", function () {
    preselectDropdown();
    initialiseTable();

    document.addEventListener('change', function (event) {
        const target = event.target;
        const value = target.value?.trim();
        const isCity = target.matches("#cities_selected");
        const isLocality = target.matches("#locality_selected");

        const clearError = (selector) => {
            const errorEl = document.querySelector(selector)
                ?.closest(".form-options-extended")
                ?.querySelector(".error-txt");
            if (errorEl) errorEl.innerText = "";
        };


        if ((isCity || isLocality) && value && value !== "NA") {
            const projectErrorEl = document.querySelector("input[name='projectName']")
                ?.closest(".form-text-extended")
                ?.querySelector(".error-txt");
            if (projectErrorEl) projectErrorEl.innerText = "";
        }


        if (isCity) {
            if (value && value !== "NA") {
                clearError("#cities_selected");
            } else {
                clearError("#locality_selected");
            }
        }

        if (isLocality && value && value !== "NA") {
            clearError("#locality_selected");
        }
    });



    document.querySelector("#project_selected")?.addEventListener("input", function (event) {
        const value = event.target.value?.trim();
        if (value && value !== "NA") {
            errorElements.forEach(each => each.innerText = "");
        }
    });

    document.querySelector("#project_selected").addEventListener("change", function (event) {
        if (event.currentTarget.value == "" || event.currentTarget.value == null) {
            resetData(event)
        }
    })
    document.addEventListener('click', function (event) {
        if (event.target.classList.contains("vscomp-clear-button") || event.target.classList.contains("vscomp-clear-icon")) {
            resetData(event);
        }
    });
});
function resetData(event) {
    const storedData = JSON.parse(localStorage.getItem("developerData"));
    if (!storedData) return;
    const closestElement = event.target.closest(".cmp-input__field");
    if (closestElement.id == "cities_selected" && (closestElement.value == "" || closestElement.value == "NA")) {
        storedData.city = "";
        storedData.locality = "";
    }
    if (closestElement.id == "locality_selected" && (closestElement.value == "" || closestElement.value == "NA")) {
        storedData.locality = "";
    }
    if (closestElement.id == "project_selected" && (closestElement.value == "" || closestElement.value == "NA")) {
        storedData.projectName = "";
    }
    localStorage.setItem("developerData", JSON.stringify(storedData));
}


