import { registerEvent } from "./locate-us-cards";
const container = document.querySelector(".card-wrapper");
export function renderBranches(branches) {
    container.innerHTML = "";

    container.innerHTML = branches.map((branch, index) => `
        <div class="card-content locate-us-cards ${branch.geographicalState}-${branch.city}"
            data-branch-title="${branch.branchName}"
            data-branch-type="${branch.type}"
            data-branch-id="branch-${index + 1}"
            data-branch-address="${branch.branchAddress}"
            data-branch-name="${branch.branchName}"
            data-pincode="${branch.pincode}"
            id="locn-${branch.latitude}-${branch.longitude}" 
            role="region" 
            tabindex="0"
            aria-labelledby="branch-${branch.branchName}"
            data-branch-state="${branch.geographicalState}"
            data-branch-city="${branch.city}" 
            style="display:flex">

            <div class="card-text-wrapper">
                <p class="card-title">
                    <img src="${branch.type === 'HDFC_Bank'
            ? '/content/dam/hdfcbankpws/in/en/branch-locator/building.svg'
            : '/content/dam/hdfcbankpws/in/en/branch-locator/atm.svg'}"
                        alt="HDFC Bank Icons" aria-hidden="true">
                    ${branch.type.replaceAll("_", " ")}
                </p>
                <p class="card-city">${branch.branchName.replaceAll("_", " ")}</p>
                <div class="card-address">
                    <img src="/content/dam/hdfcbankpws/in/en/branch-locator/location.svg"
                        alt="HDFC Bank" aria-hidden="true">
                    <div class="address-text">${branch.branchAddress} ${branch.pincode}</div>
                </div>
                <a class="view-detail-cta cmp-button-cta popup-link _view-details" href="${branch.pagePath || "#"}" role="button"
                    aria-label="View details for ${branch.branchName.replaceAll("_", " ")}">
                    View Details 
                    <span class="icon icon-arrow-right-bold" aria-hidden="true"></span>
                </a>
            </div>
            ${branch.directionUrl ? `<a href="${branch.directionUrl || ""}"
                class="direction-wrapper direction-office"
                target="_blank" 
                data-lat="${branch.latitude}"
                data-lng="${branch.longitude}">
                <img src="/content/dam/hdfcbankpws/in/en/branch-locator/direction.svg" alt="">
                <span class="direction-txt">Direction</span>
                <!-- <span class="km-text">${branch.distanceOfBranch || ""} km away</span> -->
            </a>` : ""}
        </div>`).join("");
    // registerEvent();
}