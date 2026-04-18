
export function preselectDropdown() {
    try {
        let storedData = JSON.parse(localStorage.getItem("developerData"));
        if (storedData) {
            let projectName = storedData.projectName ? storedData.projectName : "";
            let cityValue = storedData.city ? storedData.city : "";
            let projectInput = document.querySelector("#project_selected");
            let cityTitle = document.querySelector(".city-title");
            if(cityValue && cityTitle)
            {
                cityTitle.innerText = cityValue;
            }
            if (projectInput) {
                projectInput.value = projectName;
            }
        }
    } catch (error) {

    }
}
export function initialiseDropdown(element) {
    console.log("initialize the dropdown");
    var labelText = element.closest(".form-options-extended") ? element.closest(".form-options-extended").querySelector("label").innerText : "";
    if (element.virtualSelect) {
        element.virtualSelect.destroy();
    }
    VirtualSelect.init({
        ele: element,
        search: true,
        placeholder: labelText || "",
    });

}



