export var pageName = document.getElementById('page-name').value.replace(/ /g, "_").toLowerCase();
export var pageCategory = document.getElementById('page-category').value.replace(/ /g, "_").toLowerCase();
if (window.location.href.includes('deposits') && window.location.href.includes('#')) {
    var pageSubCategory = window.location.href.split('#')[1].trim().replace('-', "_").toLowerCase();
} else {
    var pageSubCategory = document.getElementById('page-subcategory').value.replace(/ /g, "_").toLowerCase();
}

export var pageSubCategory;
if (document.querySelector(".region-select .cmp-form-options__field") !== null) {
    var languageSelect = document.querySelector(".region-select .cmp-form-options__field").value;
} else {
    var languageSelect = "english";
}

if (document.querySelector(".label-none .cmp-form-options__field") !== null) {
    var languageSelect = document.querySelector(".label-none .cmp-form-options__field").value;
} else {
    var languageSelect = "english";
}

export var languageSelect;