import { pushData } from "./pushData";

// export var pageName = document.getElementById('page-name').value.trim().replace(/ /g, "").toLowerCase();
export var channelName = document.getElementById('channel-name').value.trim().replace(/ /g, "").toLowerCase();
export const regex = /[-@\n$%^&*:()\'\?,.\s+ ]/g;

export function passDatalayerValue(datalayerParams, icidValue) {
    let existingUrl = datalayerParams.link.getAttribute('href') ? datalayerParams.link.getAttribute('href') : "";
    let tagName = datalayerParams.link.tagName.toLowerCase();
    if (existingUrl.includes('#') || existingUrl === 'javascript:void(0);' || tagName == 'button' || (tagName === 'a' && !datalayerParams.link.hasAttribute("href"))) {
        pushDatalayerObject(datalayerParams)
    } else {
        let clickedLinkUrl;
        if (!existingUrl.includes(window.location.protocol)) {
            clickedLinkUrl = new URL(existingUrl, window.location.origin);
        } else {
            clickedLinkUrl = new URL(existingUrl);
        }
        let newUrlParams = new URLSearchParams(clickedLinkUrl.search);
        if (newUrlParams.size > 0) {
            newUrlParams.set('icid', icidValue)
        } else {
            newUrlParams = new URLSearchParams({
                "icid": icidValue
            })
        }
        clickedLinkUrl.search = newUrlParams.toString().replaceAll('%3A', ':');
        datalayerParams.link.setAttribute('href', clickedLinkUrl.href);
    }
}

function pushDatalayerObject(eventObjData) {
    delete eventObjData.link;
    pushData("click", eventObjData);
}