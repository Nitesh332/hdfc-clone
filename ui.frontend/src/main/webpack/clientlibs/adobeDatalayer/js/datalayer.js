import { channelName } from "./pageParams";
try {
    window.addEventListener('DOMContentLoaded', function () {

        window.adobeDataLayer.push({
            "event": "landed",
            "eventInfo": {
                "eventName": "landed"
            },
            "page": {
                "channel": channelName
            }
        });

    });
} catch { }
