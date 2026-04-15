import { pushData } from "./pushData";

// export var pageName = document.getElementById('page-name').value.trim().replace(/ /g, "").toLowerCase();
let channelVar = document.getElementById('channel-name');
export var channelName = channelVar?.value.trim().replace(/ /g, "").toLowerCase();
export const regex = /[-@\n$%/^'&₹*:!()\'\?,.\s+ ]/g;

export function passDatalayerValue(datalayerParams, icidValue) {
    try {
        const linkEle = datalayerParams.link;
        if (!linkEle || typeof linkEle.tagName !== 'string') return;
        const tagName = linkEle.tagName.toLowerCase();
        const href = linkEle.href || "";
        const isInternal = href.includes(window.location.host);
        const isJavaScriptVoid = href.includes('javascript:void(0);');
        const fileExtensionRegex = /\.(pdf|docx?|xlsx?|jpg|jpeg|png|gif|zip|rar|txt)$/i;
        // Invalid elements or non-navigational links
        const pushDirectly =
            tagName === 'button' ||
            tagName === 'select' ||
            !href ||
            href.startsWith('#') ||
            href.startsWith('tel:') ||
            href.startsWith('mailto:') ||
            isJavaScriptVoid ||
            fileExtensionRegex.test(href) ||
            (tagName === 'a' && (!linkEle.hasAttribute("href") || linkEle.hasAttribute("download")));
        // Push Datalayer early for invalid or fragment-only internal links
       const isCalculatorLink = linkEle?.closest(".e-vehicle-calculator, .emi_loan_individual_page_calc, .tab_calculator");

        // Get the excluded URL
        let content = document.querySelector('.datalayer-exclude-url');
        let metaTag = content.getAttribute("data-datalayerexcludeurl")

        // Get the content and convert to array
        var excludeUrls = [];   

         if (metaTag) {
            excludeUrls = metaTag.split(",").map(function(url) {
                return url.trim();
            });
        }

        const isMatchedUrl = excludeUrls.some(url => href.includes(url));

       if (datalayerParams.link.classList.contains('compare-redirection') ||
           isMatchedUrl ||
            (pushDirectly || (isInternal && href.includes('#')) || isCalculatorLink)
        ) {
            pushDatalayerObject(datalayerParams);
            return;
        }

        if (!isInternal && !isJavaScriptVoid) {
            pushDatalayerObject(datalayerParams);
        }

        // Parse and update URL
        const existingUrl = href;
        const clickedLinkUrl = new URL(existingUrl, window.location.origin);
        const newUrlParams = new URLSearchParams(clickedLinkUrl.search);
        // Skip if 'icid' already exists
        if (newUrlParams.has('icid')) return;
        newUrlParams.set('icid', icidValue);
        // Reconstruct URL with visible colons and hash preserved
        const cleanedSearch = newUrlParams.toString().replace(/%3A/g, ':').replace(/%7C/g, '|');
        const finalHref =
            clickedLinkUrl.origin +
            clickedLinkUrl.pathname +
            '?' +
            cleanedSearch +
            clickedLinkUrl.hash;
        linkEle.setAttribute('href', finalHref);
        setTimeout(() => {
            linkEle.setAttribute('href', existingUrl);
        }, 1000);
    } catch (error) {
    }
}

function pushDatalayerObject(eventObjData) {
    delete eventObjData.link;
    pushData("click", eventObjData);
}