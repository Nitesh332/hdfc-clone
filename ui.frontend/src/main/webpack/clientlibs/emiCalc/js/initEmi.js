import { pushData } from "../../adobeDatalayer/js/pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";
import { calculatorDataLayer } from '../../calculators/js/data-layer';
import { initEmiCal, emiResultDataLayer, userObj } from "./emi-calc";

document.addEventListener('DOMContentLoaded', function () {
  initEmiCal(pushData, pageName, pageCategory, pageSubCategory, languageSelect, calculatorDataLayer, emiResultDataLayer, userObj, true)
})