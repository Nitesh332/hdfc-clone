export function pushData(eventType, pageName, pageCategory, pageSubCategory, languageSelect, eventObj){
    window.adobeDataLayer.push({
        "event": eventType,
        "eventInfo": {
            "eventName": eventType
        },
        "pageInfo": {
            "pageName": pageName,
            "pageCategory": pageCategory,
            "pageSubCategory": pageSubCategory,
            "language": languageSelect
        },
        ...eventObj
    })
}