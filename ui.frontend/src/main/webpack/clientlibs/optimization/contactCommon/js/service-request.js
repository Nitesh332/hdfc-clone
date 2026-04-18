import getSRData from './get-sr-csv';

document.addEventListener("DOMContentLoaded", function () {
    if (location.href.includes("/service-request")) {
        var getSRJson = {};
        var prevCityNameVal = "",prevStateNameVal = "",prevReprtingcityNameVal = "";
        var getIndiaMasterJson = {};
        var getReporitngCityJson = {};
        var homeLoanForm = document.querySelectorAll("#home-loan-form");

        if (homeLoanForm && homeLoanForm.length) {
            getSRJson = getSRData.getSRJson();
            getIndiaMasterJson = getSRData.getIndiaMasterJson();
            getReporitngCityJson = getSRData.getReporitngCityJson();
        }
        homeLoanForm.forEach(function (eachhomeloanform) {
            var prevCatgeoryVal = "";
            var requestQuery = $(eachhomeloanform).find('[name="hdfc_dash_case_type_c"]');
            var existingCustomer = $(eachhomeloanform).find('[name="existing-customer"]'),
                existingCustomerVal = "yes";
            var inquiryType = $(eachhomeloanform).find('[name="hdfc_dash_category_c"]');
            var subCategory = $(eachhomeloanform).find('[name="hdfc_dash_sub_category__c"]');
            var name = $(eachhomeloanform).find('[name="name"]');
            var namePr = $(eachhomeloanform).find('[name="name"]').parents(".form-text-extended");
            var email = $(eachhomeloanform).find('[name="email"]');
            var emailPr = $(eachhomeloanform).find('[name="email"]').parents(".form-text-extended");
            var mobile = $(eachhomeloanform).find('[name="mobileNo"]');
            var mobilePr = $(eachhomeloanform).find('[name="mobileNo"]').parents(".form-text-extended");
            var country = $(eachhomeloanform).find('[name="countryName"]');
            var countryPr = $(eachhomeloanform).find('[name="countryName"]').parents(".form-options-extended");
            var stateName = $(eachhomeloanform).find('[name="stateName"]');
            var stateNamePr = $(eachhomeloanform).find('[name="stateName"]').parents(".form-options-extended");
            var cityName = $(eachhomeloanform).find('[name="cityName"]');
            var cityNamePr = $(eachhomeloanform).find('[name="cityName"]').parents(".form-options-extended");
            var reportingBranch = $(eachhomeloanform).find('[name="reporting_branch"]');
            var reportingBranchPr = $(eachhomeloanform).find('[name="reporting_branch"]').parents(".form-options-extended");
            var occupation = $(eachhomeloanform).find('[name="occupation"]');
            var occupationPr = $(eachhomeloanform).find('[name="occupation"]').parents(".form-options-extended");
            var address = $(eachhomeloanform).find('[name="address"]');
            var addressPr = $(eachhomeloanform).find('[name="address"]').parents(".form-text-extended");
            var query = $(eachhomeloanform).find('[name="description"]');
            var fileNo = $(eachhomeloanform).find('[name="hdfc_dash_file_numbertext_c"]');
            var fileNoPr = $(eachhomeloanform).find('[name="hdfc_dash_file_numbertext_c"]').parents(".form-text-extended");

            var loanData = getSRJson.LOAN;

            $(namePr).addClass("dsp-none");
            $(mobilePr).addClass("dsp-none");
            $(countryPr).addClass("dsp-none");
            $(addressPr).addClass("dsp-none");
            $(emailPr).addClass("dsp-none");
            $(occupationPr).addClass("dsp-none");
            $(stateNamePr).addClass("dsp-none");
            $(cityNamePr).addClass("dsp-none");
            $(reportingBranchPr).addClass("dsp-none");

            $(existingCustomer).on("change", function () {
                if ($(this).val() == existingCustomerVal) {
                    $(namePr).addClass("dsp-none");
                    $(mobilePr).addClass("dsp-none");
                    $(countryPr).addClass("dsp-none");
                    $(addressPr).addClass("dsp-none");
                    $(emailPr).addClass("dsp-none");
                    $(occupationPr).addClass("dsp-none");
                    $(fileNoPr).removeClass("dsp-none");
                } else {
                    $(namePr).removeClass("dsp-none");
                    $(mobilePr).removeClass("dsp-none");
                    $(countryPr).removeClass("dsp-none");
                    $(addressPr).removeClass("dsp-none");
                    $(emailPr).removeClass("dsp-none");
                    $(occupationPr).removeClass("dsp-none");
                    $(fileNoPr).addClass("dsp-none");
                }
            });

            $(requestQuery).on("change", function () {
                requestQueryData = loanData[this.value];
                renderSRCategory();
                renderSRSubCategory();
            });

            var inquiryType = eachhomeloanform.querySelector('[name="hdfc_dash_category_c"]');
            var subCategoryOption = eachhomeloanform.querySelector('[name="hdfc_dash_sub_category__c"]');
            var subCategoryOptionPr = subCategoryOption.closest(".form-options-extended");
            var requestQueryData = loanData[$(requestQuery).val()];

            renderSRCategory();
            subCategoryOptionPr.classList.add("dsp-none");

            inquiryType.addEventListener("change", function () {
                var selectedCategory = inquiryType.options[inquiryType.selectedIndex].value;
                if (selectedCategory == 'NA') {
                  subCategoryOptionPr.classList.add("dsp-none");
                } else {
                  prevCatgeoryVal = selectedCategory;
                  subCategoryOptionPr.classList.remove("dsp-none");
                  renderSRSubCategory();
                }
            });

            $(country).on("change", function (e) {
                if (this.value.toUpperCase() == "INDIA") {
                    $(stateNamePr).removeClass("dsp-none");
                    $(cityNamePr).removeClass("dsp-none");
                    $(reportingBranchPr).removeClass("dsp-none");

                } else {
                    $(stateNamePr).addClass("dsp-none");
                    $(cityNamePr).addClass("dsp-none");
                    $(reportingBranchPr).addClass("dsp-none");
                }
            });
            $(stateName).on("change", function (e) {
                prevStateNameVal = this.value;
                renderIndiaCityJson(cityName, this.value)
            })
            $(cityName).on("change", function (e) {
                prevCityNameVal = this.value;
                renderReporitngCityJson(reportingBranch, this.value)
            })
            $(reportingBranch).on("change", function (e) {
                prevReprtingcityNameVal = this.value;
            })

            function renderSRCategory() {
                $(eachhomeloanform).find("option.hl-category").remove();
                Object.keys(requestQueryData).forEach(function (eachData) {
                    $(inquiryType).append(
                        getOptionTag({
                            text: eachData.toUpperCase(),
                            value: eachData.toUpperCase(),
                            class: "hl-category",
                            selected: prevCatgeoryVal,
                        })
                    );
                });
                sortTheOption(inquiryType);
            }

            function renderSRSubCategory() {
                $("option.hl-sub-category").remove();
                requestQueryData[prevCatgeoryVal].forEach(function (eachData) {
                    subCategory.append(
                        getOptionTag({
                            text: eachData.toUpperCase(),
                            value: eachData.toUpperCase(),
                            class: "hl-sub-category",
                        })
                    );
                });
                sortTheOption(subCategory);
            }
            renderIndiaStateJson(stateName);
        });
        function sortTheOption(selectElement) {
            var options = Array.from($(selectElement).find("option"));
            options.sort(function(a, b) { 
                var sa = $(a).html().toLowerCase(), sb = $(b).html().toLowerCase();
                 return sb > sa ? -1 : sb > sa ? 1 : 0;
                // return a.text > (b.text) 
            } ); // sort options alphabetically
            selectElement.innerHTML = ""; // remove existing options
            options.forEach( function(option) {
                $(selectElement).append(option); // add sorted options back to select element
            });
        }
        
        function renderIndiaStateJson(stateName) {
            var stateHtm = "";
            Object.keys(getIndiaMasterJson) && Object.keys(getIndiaMasterJson).forEach(function (eachState) {
                stateHtm += getOptionTag({
                    text: eachState,
                    value: eachState,
                    selected: prevStateNameVal,
                })
            })
            $(stateName).append(stateHtm);
        }
        function renderIndiaCityJson(cityName, val) {
            var cityHtm = "";
            $(".sr-city-temp").remove();
            (getIndiaMasterJson[val]) && (getIndiaMasterJson[val]).forEach(function (eachCity) {
                cityHtm += getOptionTag({
                    text: eachCity,
                    value: eachCity,
                    selected: prevCityNameVal,
                    class: "sr-city-temp"
                })
            })
            $(cityName).append(cityHtm);
        }
        function renderReporitngCityJson(reportingBranch, val) {
            var cityHtm = "";
            $(".sr-report-city-temp").remove();
            if(getReporitngCityJson[val]){
                (getReporitngCityJson[val]).forEach(function (eachCity) {
                    cityHtm += getOptionTag({
                        text: eachCity,
                        value: eachCity,
                        selected: prevReprtingcityNameVal,
                        class: "sr-report-city-temp"
                    })
                })
            }
            $(reportingBranch).append(cityHtm);
        }
    }
    function getOptionTag(data) {
        var isSelected = "";
        if (data.selected == data.text) {
            isSelected = "selected";
        }
        return "<option  " + isSelected + ' class="' + data.class + '" value="' + data.value + '">' + data.text + "</option>";
    }
});