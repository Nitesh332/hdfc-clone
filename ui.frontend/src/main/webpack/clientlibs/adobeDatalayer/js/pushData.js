export function pushData(eventType, eventObj){
    window?.adobeDataLayer.push({
        "event": eventType,
        "eventInfo": {
            "eventName": eventType
        },
        ...eventObj
    })
}