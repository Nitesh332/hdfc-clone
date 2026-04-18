import { getFilterList, getPopData, getSelectedCardDetails } from "./biz";

document.addEventListener("DOMContentLoaded", function () {
    getSelectedCardDetails();
    getPopData();
    getFilterList();
 });