import { channelName } from "./pageParams";
try {
    fetch(window.location.href, { cache: 'no-store' })
        .then(response => {
            // console.log('Status:', response.status);
            if (response.status === 404) {
                try {
                    window?.adobeDataLayer.push({
                        "event": "landed",
                        "eventInfo": {
                            "eventName": "landed"
                        },
                        "page": {
                            "channel": channelName,
                            "error": response.status,
                        }
                    });
                } catch (error) {
                    console.log(error)
                }
            }
            else {
                try {
                    window?.adobeDataLayer.push({
                        "event": "landed",
                        "eventInfo": {
                            "eventName": "landed"
                        },
                        "page": {
                            "channel": channelName
                        }
                    });
                } catch (error) {
                    console.log(error)
                }
            }
        })
        .catch(err => console.error('Fetch failed:', err));
} catch { }
