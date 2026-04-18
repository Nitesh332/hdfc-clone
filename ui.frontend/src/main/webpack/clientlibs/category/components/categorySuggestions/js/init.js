import { checkAllSelectedCardForCompare, registerCompareCardCheckBoxEvent } from "../../compare-product-common/js/biz";

document.addEventListener("DOMContentLoaded", function () {
    registerCompareCardCheckBoxEvent();
    checkAllSelectedCardForCompare();
});