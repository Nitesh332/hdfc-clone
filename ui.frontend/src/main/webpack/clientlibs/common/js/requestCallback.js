import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

export function requestCallBack(btn) {

    var linkName = btn.find('span:nth-child(2)').text().trim().replace(/ /g, "_").toLowerCase();
    var linkPosition = "side_ribbon"
    var linkType = "link"
    var linkHref = btn.find('a').attr('href')
    var formName = btn.parents('.menu.nav').find('.for-datalayer-formname').val().trim().replace(/ /g, "_").toLowerCase();
    var formId = btn.parents('.menu.nav').find('.for-datalayer-formid').val().trim().replace(/ /g, "_").toLowerCase();

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    }

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

    var eventObjData = {
        "formInfo": {
            "formName": formName,
            "formId": formId,
        }
    }

    localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']));
    setTimeout(() => {
        pushData("formload", pageName + ":" + formName, formName, pageSubCategory + ":" + formName, languageSelect, eventObjData);
    }, 1000)

}