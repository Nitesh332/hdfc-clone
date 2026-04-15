import { callBranchLocatorStateCityApi, callBranchLocatorPincodeApi, callBranchLocatorSearchCityApi } from "./api";
import { renderBranches } from "./render";
import { removeUnderscore } from "./filter-popup";
import 'virtual-select-plugin/dist/virtual-select.min.css';
import 'virtual-select-plugin/dist/virtual-select.min.js';

// ─── Constants ────────────────────────────────────────────────────────────────
const BRANCH_TYPE_PRIORITY = { HDFC_Bank: 1, HDFC_Bank_ATM: 2, HDFC_Bank_Home_Loan: 3 };
const TRUTHY_VALUES = new Set([true, "Yes", "Y", "yes"]);
const PINCODE_RE = /^\d{6}$/;
const DIGITS_RE = /^\d+$/;
const ALPHA_RE = /^[A-Za-z\s_]+$/;
const SANITIZE_RE = /[^a-zA-Z0-9\s]/g;

// ─── DOM Cache ─────────────────────────────────────────────────────────────────
const branchStateEl = document.querySelector("#branch-state");
const branchCityEl = document.querySelector("#branch-city");
const searchInput = document.querySelector(".ct-outside-search-bar");
const branchBtn = document.querySelector(".search-btn");
const noResult = document.querySelector(".no-result");
const popupOverlay = document.querySelector("#overlay-body");
const checkboxes = document.querySelectorAll(".filter-popup input[type='checkbox']");
const submitBtn = document.querySelector(".submit-btn");
const container = document.querySelector(".card-wrapper");
const loader = document.querySelector(".loader-wrapper");
const popup = document.querySelector(".branch-details-card");
const popupCloseBtn = document.querySelector(".filter-close-btn");
const popupBtn = document.querySelector(".content-card-wrapper .filter-btn");
const resetBtn = document.querySelector(".reset-btn");
let masterData = [];

// ─── Pure Helpers ─────────────────────────────────────────────────────────────
const formatText = text => text.replace(/_/g, ' ');
const toKey = text => text.replaceAll(" ", "_").trim();

function debounce(fn, delay) {
    let timer;
    return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
}

function throttle(fn, limit) {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) { fn(...args); inThrottle = true; setTimeout(() => inThrottle = false, limit); }
    };
}

function highlightMatch(text, query) {
    return text.replace(new RegExp(`(${query})`, "gi"), "<strong>$1</strong>");
}

function getSelectedCheckboxValues(name) {
    return [...document.querySelectorAll(`input[name='${name}']:checked`)].map(cb => cb.value);
}

function getFormValues() {
    return {
        selectedState: branchStateEl.value.trim(),
        selectedCity: branchCityEl.value.trim(),
        searchQuery: searchInput?.value.trim()
    };
}

function isValidCombination({ selectedState, selectedCity, searchQuery }) {
    const hasState = selectedState && selectedState !== "State";
    const hasCity = selectedCity && selectedCity !== "City";
    const hasSearch = !!searchQuery;
    return !((hasSearch && hasState && hasCity) || (!hasSearch && !hasState && !hasCity) || (!hasSearch && hasState && !hasCity));
}

// ─── Module ───────────────────────────────────────────────────────────────────
export function initBranchLocator(branchDetails) {
    const branchData = branchDetails ?? [];
    let selectedLookOptions = [];
    let selectedServices = [];
    let isSuggestionSelected = false;

    // Build flat city->state lookup once
    const cityStateList = branchData.flatMap(item => {
        const stateKey = Object.keys(item)[0];
        if (!stateKey || stateKey === "jcr:content") return [];
        return (item[stateKey] || []).map(city => ({
            city: formatText(city),
            state: formatText(stateKey)
        }));
    });

    // ── Autocomplete ──────────────────────────────────────────────────────────
    const suggestionBox = document.getElementById("suggestion-list");
    let currentFocus = -1;

    function setActive(items) {
        items.forEach(item => item.classList.remove("active"));
        if (currentFocus >= 0) {
            items[currentFocus].classList.add("active");
            items[currentFocus].scrollIntoView({ block: "nearest" });
        }
    }

    function hideSuggestions() {
        suggestionBox.innerHTML = "";
        suggestionBox.style.display = "none";
        currentFocus = -1;
    }

    const handleSearch = debounce(function () {
        isSuggestionSelected = false;
        const query = searchInput.value.trim().toLowerCase();
        if (!query || DIGITS_RE.test(query) || query.length < 2) return hideSuggestions();

        const filtered = cityStateList
            .filter(item => item.city.toLowerCase().includes(query))
            .slice(0, 10);

        if (!filtered.length) return hideSuggestions();

        suggestionBox.innerHTML = filtered.map((item, index) => `
            <li class="suggestion-item" data-index="${index}" data-value="${item.city}" data-parent="${item.state}">
                ${highlightMatch(item.city, query)}<span>(${item.state})</span>
            </li>
        `).join("");
        suggestionBox.style.display = "block";
        currentFocus = -1;
    }, 300);

    // Merged: sanitize + disable button + reset dropdowns + trigger autocomplete — single listener
    searchInput?.addEventListener("input", e => {
        e.target.value = e.target.value.replace(SANITIZE_RE, "");

        branchBtn.classList.toggle("disabled", !DIGITS_RE.test(e.target.value.trim()));
        branchStateEl.setValue("");
        branchCityEl.setOptions([]);
        branchCityEl.setValue("");
        handleSearch();
    });

    searchInput?.addEventListener("keydown", e => {
        const items = suggestionBox.querySelectorAll(".suggestion-item");
        if (!items.length) return;
        if (e.key === "ArrowDown") { e.preventDefault(); currentFocus = (currentFocus + 1) % items.length; setActive(items); }
        if (e.key === "ArrowUp") { e.preventDefault(); currentFocus = (currentFocus - 1 + items.length) % items.length; setActive(items); }
        if (e.key === "Enter") { e.preventDefault(); if (currentFocus > -1) items[currentFocus].click(); }
    });

    suggestionBox.addEventListener("click", e => {
        const li = e.target.closest(".suggestion-item");
        if (!li) return;
        searchInput.value = li.getAttribute("data-value").replaceAll(/_/g, " ");
        isSuggestionSelected = true;
        hideSuggestions();
        branchBtn.classList.remove("disabled");
    });

    document.addEventListener("click", e => {
        if (!e.target.closest(".ct-search-input-text")) hideSuggestions();
    });

    // ── Dropdowns ─────────────────────────────────────────────────────────────
    function populateCities(state, defaultCity = "Mumbai") {
        const stateObj = branchData.find(item => Object.keys(item)[0] === state);
        const cities = stateObj ? [...new Set(stateObj[state])].map(formatText).sort() : [];
        VirtualSelect.init({
            ele: branchCityEl,
            options: cities,
            search: true,
            placeholder: "City",
            selectedValue: formatText(defaultCity),
            noOptionsText: "Please Select State!",
            noSearchResultsText: "No City Found!"
        });
    }

    function populateDropdowns(defaultState, defaultCity) {
        const states = [...new Set(
            branchData.map(item => Object.keys(item)[0]).filter(s => s && s !== "jcr:content")
        )].map(formatText).sort();

        VirtualSelect.init({
            ele: branchStateEl,
            options: states,
            search: true,
            placeholder: "State",
            selectedValue: defaultState,
            noSearchResultsText: "No State Found!",
        });
        populateCities(toKey(defaultState), defaultCity);
    }

    function resetVsSearchOnClose(el) {
        el?.addEventListener("afterClose", e => {
            if (!e.currentTarget.value) return;
            const search = e.currentTarget.querySelector('.vscomp-search-input');
            if (!search) return;
            search.value = '';
            search.dispatchEvent(new Event('input', { bubbles: true }));
            const bothEmpty = (branchStateEl.value.trim() === "" || branchStateEl.value.trim() === "State") &&
                (branchCityEl.value.trim() === "" || branchCityEl.value.trim() === "City");
            if (!bothEmpty && searchInput.value.trim() === '') branchBtn.classList.remove("disabled");
        });
    }

    // ── Init defaults ─────────────────────────────────────────────────────────
    populateDropdowns("Maharashtra", "Mumbai");
    filterCards("Maharashtra", "Mumbai");
    branchStateEl.setValue("Maharashtra");
    branchCityEl.setValue("Mumbai");

    const bothEmpty = (branchStateEl.value.trim() === "" || branchStateEl.value.trim() === "State") &&
        (branchCityEl.value.trim() === "" || branchCityEl.value.trim() === "City");
    if (bothEmpty) branchBtn.classList.add("disabled");

    resetVsSearchOnClose(branchStateEl);
    resetVsSearchOnClose(branchCityEl);

    let previousState = branchStateEl.value;
    let currentFlag = false;
    branchStateEl?.addEventListener("change", e => {
        const currentState = e.currentTarget.value?.trim();
        if (!currentState || currentState === previousState && !currentFlag) return;
        previousState = currentState;
        const stateKey = toKey(currentState);
        const stateObj = branchData.find(item => Object.keys(item)[0] === stateKey);
        const cities = stateObj ? [...new Set(stateObj[stateKey])].map(formatText).sort() : [];
        branchCityEl.setOptions(cities);
        branchCityEl.setValue(cities[0]);
        searchInput.value = "";
        currentFlag = true;
    });
    document.addEventListener("click", function (e) {
        if (e.target.closest(".vscomp-option")) {
            const currentState = e.currentTarget.value?.trim();
            if ((!currentState || currentState === previousState) && currentFlag) return;
            previousState = currentState;
            const stateKey = toKey(currentState);
            const stateObj = branchData.find(item => Object.keys(item)[0] === stateKey);
            const cities = stateObj ? [...new Set(stateObj[stateKey])].map(formatText).sort() : [];
            branchCityEl.setOptions(cities);
            branchCityEl.setValue(cities[0]);
            searchInput.value = "";
            currentFlag = true;
        }
    })
    function filterCardsByFilter(lookFilters = [], serviceFilters = []) {
        if (!masterData.length) {
            alert("No branches found to apply filters. Please perform a search first.");
            return;
        }
        let filtered = [...masterData];

        if (lookFilters.length || serviceFilters.length) {
            filtered = filtered.filter(ele => {
                const matchesLook = !lookFilters.length || lookFilters.includes(ele.type);
                const matchesServices = !serviceFilters.length || serviceFilters.some(s => TRUTHY_VALUES.has(ele[s]));
                return matchesLook && matchesServices;
            });
        }

        renderBranches(filtered);
    }


    // ── Filter / API ──────────────────────────────────────────────────────────
    async function filterCards(state, city, lookFilters = [], serviceFilters = [], query = "") {
        container.innerHTML = "";
        loader.style.display = "flex";
        noResult.style.display = "none";

        const isNumber = DIGITS_RE.test(query);

        try {
            let filtered = [];
            if (query && isNumber) filtered = await callBranchLocatorPincodeApi(query);
            else if (query) filtered = await callBranchLocatorSearchCityApi(toKey(query));
            else if (toKey(state) !== "All" && toKey(city) !== "City")
                filtered = await callBranchLocatorStateCityApi(toKey(state), toKey(city));

            // Primary sort: branch type priority, secondary: name
            filtered.sort((a, b) => {
                const pa = BRANCH_TYPE_PRIORITY[a.type] ?? 99;
                const pb = BRANCH_TYPE_PRIORITY[b.type] ?? 99;
                return pa !== pb ? pa - pb : a.branchName.localeCompare(b.branchName);
            });

            if (!filtered.length) {
                noResult.style.display = "flex";
                container.innerHTML = "";
            } else {
                noResult.style.display = "none";
                masterData = filtered; // store API response
                renderBranches(filtered);
            }
        } catch (error) {
            console.error("Error filtering branches:", error);
            noResult.style.display = "flex";
        } finally {
            loader.style.display = "none";
            removeUnderscore();
        }
    }

    // ── Input Validation ──────────────────────────────────────────────────────
    function validateCityInput(input) {
        if (!ALPHA_RE.test(input)) return { isValid: false, error: "Only alphabets are allowed." };
        const allDistricts = branchDetails.flatMap(s => Object.values(s).flat());
        const match = allDistricts.find(d =>
            d.toLowerCase().replace(/_/g, " ") === input.toLowerCase().replace(/_/g, " ")
        );
        return match ? { isValid: true, value: match } : { isValid: false };
    }

    // Validates form and normalises searchQuery in-place. Returns error string or null.
    function validateAndNormalise(formValues) {
        if (!isValidCombination(formValues))
            return "To proceed, Kindly search city or pincode OR select State and City.";

        const { searchQuery } = formValues;
        if (!searchQuery) return null;

        if (DIGITS_RE.test(searchQuery)) {
            if (!PINCODE_RE.test(searchQuery)) return "Please enter a valid 6-digit pincode.";
        } else {
            const { isValid, value, error } = validateCityInput(searchQuery);
            if (!isValid) return error || "Please enter a valid city name.";
            formValues.searchQuery = value;
            searchInput.value = value.replaceAll(/_/g, " ");
        }
        return null;
    }

    // ── UI State Helpers ──────────────────────────────────────────────────────
    function toggleClearBtn() {
        resetBtn.classList.toggle("disabled", !selectedLookOptions.length && !selectedServices.length);
    }

    function closePopup() {
        const fp = document.querySelector(".filter-popup.popup-show");
        if (fp) {
            fp.classList.remove("popup-show");
            popupOverlay.classList.replace("show", "hidden");
            document.body.classList.remove("noScroll");
        }
        submitBtn.classList.add("disabled");
    }

    function resetFilter() {
        selectedLookOptions = [];
        selectedServices = [];
        checkboxes.forEach(cb => cb.checked = false);
        submitBtn.classList.add("disabled");
        toggleClearBtn();
    }

    // ── Event Handlers ────────────────────────────────────────────────────────
    function handleFormSearch() {
        const formValues = getFormValues();
        const err = validateAndNormalise(formValues);
        if (err) { alert(err); return; }
        resetBtn.style.display = "none";
        throttledSearch(formValues.searchQuery);
    }

    const throttledSearch = throttle(query => {
        const { selectedState, selectedCity } = getFormValues();
        filterCards(selectedState, selectedCity, [], [], query);
        resetFilter();
    }, 2000);

    branchBtn?.addEventListener("click", e => {
        e.preventDefault();
        popup.classList.remove("show-popup");
        handleFormSearch();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Enter") { e.preventDefault(); handleFormSearch(); }
    });

    checkboxes.forEach(cb => {
        cb?.addEventListener("change", () => {
            submitBtn.classList.toggle("disabled", ![...checkboxes].some(c => c.checked));
        });
    });

    submitBtn?.addEventListener("click", () => {
        selectedLookOptions = getSelectedCheckboxValues("lookingOptions");
        selectedServices = getSelectedCheckboxValues("serviceOptions");
        const branchDetailsElements = container.querySelectorAll(".view-detail-cta");
        if (branchDetailsElements.length <= 0) {
            alert("No branches found to apply filters. Please perform a search first.");
            return;
        };
        filterCardsByFilter(selectedLookOptions, selectedServices);
        closePopup();
        toggleClearBtn();
        resetBtn.style.display = "block";
    });

    resetBtn?.addEventListener("click", () => {
        renderBranches(masterData);
        closePopup();
        toggleClearBtn();
        resetBtn.style.display = "none";
    });

    popupCloseBtn?.addEventListener("click", closePopup);

    popupBtn?.addEventListener("click", () => {
        [...document.querySelectorAll(`input[name="lookingOptions"]`)].forEach(cb => cb.checked = selectedLookOptions.includes(cb.value));
        [...document.querySelectorAll(`input[name="serviceOptions"]`)].forEach(cb => cb.checked = selectedServices.includes(cb.value));
        toggleClearBtn();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".reset-btn").style.display = "none";
});