
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";
import { pushData } from '../../adobeDatalayer/js/pushData';

export function accordionDataLayer(linkName, sectionName){
    //Accordion DataLayer
    let linkType = "link";
    let linkHref = "";

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": sectionName,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
}