

const pageWrapper = document.querySelector(".pageWrapper");
const popup = document.querySelector(".branch-details-card");
const mapWrapper = document.querySelector(".locateUsCards");
const closeBtn = document.querySelector(".close-popup-btn");
const heightHeader = parseInt(getComputedStyle(pageWrapper)?.paddingTop) || 0;
const detailCard = document.querySelector(".detailCard");
const contactDetailCard = document.querySelector(".contactDetailCard .contact-us-container");
const filterBtn = document.querySelector(".locateUsCards .filter-btn");
const scrollBox = document.querySelector(".inner-filter-wrapper");
const scrollBoxPopup = document.querySelector(".details-section");
let popupOverlay = document.querySelector("#overlay-body");

let contactTitle = document.querySelector(".contact-title");
let lastBranchId = null;

if (detailCard) {
    try {
        let openStatusElement = detailCard.querySelector(".open-status");
        let type = detailCard.querySelector(".basic-detail-container").dataset.type;
        // Normalize type (remove spaces, underscores, dashes and lowercase it)
        let normalizedType = type.replace(/[\s_-]/g, "").toLowerCase();
        let holidayTextEle = detailCard.querySelector(".holiday-status");
        if (holidayTextEle) {
            let holidayLabel = (normalizedType === "hdfcbank" || normalizedType === "hdfcbankhomeloan") ? holidayTextEle?.dataset?.holidayStatus : ""
            holidayTextEle.innerHTML = "<br/>" + holidayLabel;
        }
        let timing = detailCard.querySelector(".branch-timing") ? detailCard.querySelector(".branch-timing").textContent : '';
        getTimingStatus(openStatusElement, timing);
    } catch (error) {
        console.log(error)
    }
}
function setField(selector, value, useHTML = true) {
    const el = popup.querySelector(selector);
    if (!el) return;
    if (value) {
        el.innerHTML = value;
        el.closest(".text-wrapper").style.display = "flex";
    } else {
        el.closest(".text-wrapper").style.display = "none";
    }
}

function populatePopUp(data) {

    if (!data || !popup) return;
    const openStatusEl = popup.querySelector(".open-status");
    getTimingStatus(openStatusEl, data.branchTiming);
    // popup.querySelector(".branch-title").innerHTML = data.branchName || popup.querySelector(".branch-title").closest(".text-wrapper").style.display="none";
    // popup.querySelector(".address-content").innerHTML = data.branchAddress || popup.querySelector(".address-content").closest(".text-wrapper").style.display="none";
    // popup.querySelector(".ifsc-text").textContent = data.ifsc || popup.querySelector(".ifsc-text").closest(".text-wrapper");

    // const phoneLink = popup.querySelector(".phone-no");
    // const phoneBtn = popup.querySelector(".phone-btn");
    // // if (phoneBtn) {
    // //     phoneBtn.setAttribute("href", `tel:${data.contactNumber || ""}`);
    // // }
    // if (phoneLink) {
    //     // phoneLink.setAttribute("href", `tel:${data.contactNumber || ""}`);
    //     if(data.contactNumber)
    //     {
    //         phoneLink.querySelector(".desc-text").textContent = data.contactNumber;
    //     }else{
    //         phoneLink.querySelector(".desc-text").closest(".text-wrapper").style.display="none";
    //     }
    // }
    const detailBtn = popup.querySelector(".branch-btn");
    if (detailBtn) {
        detailBtn?.setAttribute("href", `${data.pagePath}`);
        detailBtn?.setAttribute("target", `_blank`);

    }
    let fullAddress = "";
    if (data.pincode && data.pincode !== "N/A") {
        fullAddress = data.branchAddress + " " + data.pincode
    } else {
        fullAddress = data.branchAddress
    }

    if (!data.zonalHeadEbfsName && !data.clusterstateHead && !data.branchBankingHeadBbh && !data.branchManager) {
        contactTitle.style.display = "none";

    } else {
        contactTitle.style.display = "block";

    }
    const anchorLink = popup.querySelector(".direction-url-link");
    if (data.directionUrl) {
        anchorLink.setAttribute("href", data.directionUrl);
        anchorLink.setAttribute("target", "_blank");
        anchorLink.style.display = "flex";
    } else {
        anchorLink.style.display = "none";
    }
    const holidayText = popup.querySelector(".holiday-status");
    setField(".branch-manager", data.branchManager);
    setField(".cluster-head", data.clusterstateHead);
    setField(".circle-zonal-head", data.zonalHeadEbfsName);
    setField(".branch-banking-head", data.branchBankingHeadBbh);
    setField(".branch-title", data.branchName.replaceAll("_", " "));
    setField(".address-content", fullAddress);
    setField(".ifsc-text", data.ifsc);
    setField(".branch-timing", data.branchTiming);
    if (holidayText) {
        let normalizedType = data.type.replace(/[\s_-]/g, "").toLowerCase();
        let holidayLabel = (normalizedType === "hdfcbank" || normalizedType === "hdfcbankhomeloan") ? holidayText?.dataset?.holidayStatus : ""
        popup.querySelector(".holiday-status").innerHTML = "<br/>" + holidayLabel;
    }


}
filterBtn?.addEventListener("click", function () {
    scrollBox.scrollTop = 0;
})
function getTimingStatus(openStatusEl, timeStr) {
    if (!timeStr.toLowerCase().includes("opens")) {
        const statusText = getOpenStatus(timeStr)
        const statusTextRaw = getOpenStatus(timeStr)?.trim().toLowerCase();
        const isOpen = statusTextRaw?.trim() === "open now";

        openStatusEl.classList.remove("open-now", "close-now");
        openStatusEl.classList.add(isOpen ? "open-now" : "close-now");
        openStatusEl.textContent = `(${statusText})`;
    }
}
//Using esc Key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" || event.keyCode == 27) {
        if (document.querySelector(".popup-show")) {
            document.querySelector(".popup-show").classList.remove("popup-show");
            popupOverlay.classList.add("hidden");
            popupOverlay.classList.remove("show");
            document.body.classList.remove("noScroll");
        }
    }
});
function showPopup(event) {
    event.preventDefault();
    if (!popup?.closest(".popup-container")?.classList.contains("popup-show")) {
        popup?.closest(".popup-container")?.classList.add("popup-show");
    }
    popupOverlay.classList.remove("hidden");
    popupOverlay.classList.add("show");
    document.body.classList.add("noScroll");
    scrollBoxPopup.scrollTop = 0;
    const button = event.currentTarget;
    const data = button?.dataset?.branchDetails && JSON.parse(button.dataset.branchDetails);
    if (!data) return;


    populatePopUp(data);
    // setTimeout(function () {
    //     popup.classList.add("popup-show");
    // }, 400);

    // if (event.currentTarget) {
    //     const scrollTop = event.currentTarget.closest(".locate-us-cards").getBoundingClientRect().top + window.pageYOffset - heightHeader - 5;
    //     window.scrollTo({ top: scrollTop, behavior: "smooth" });
    // }
}



closeBtn?.addEventListener("click", () => {
    if (document.querySelector(".popup-show")) {
        document.querySelector(".popup-show").classList.remove("popup-show");
        popupOverlay.classList.add("hidden");
        popupOverlay.classList.remove("show");
        document.body.classList.remove("noScroll");
    }
});
popup?.addEventListener("click", (e) => {
    e.stopPropagation();
});

document.querySelectorAll(".copy-content .view-icon")?.forEach(copyEle => {
    copyEle?.addEventListener("click", (event) => {
        event.stopPropagation();
        const text = copyEle.closest(".copy-content").querySelector(".copy-text").textContent.trim();
        if (text) {
            navigator.clipboard.writeText(text).then(() => {
                console.log("Copied:", text);
                // document.querySelector(".copy-wrapper").classList.add("active");
                copyEle.classList.remove("icon-copy");
                copyEle.innerHTML = "Copied!"
                setTimeout(function () {
                    // document.querySelector(".copy-wrapper").classList.remove("active");
                    copyEle.classList.add("icon-copy");
                    copyEle.innerHTML = ""
                }, 1000)
            }).catch(err => {
                console.warn("Clipboard copy failed:", err);
            });
        }
    });

});

function getOpenStatus(timingStr) {
    // Example format: "10:00 AM - 04:00 PM"
    const [openStr, closeStr] = timingStr.split(" - ");

    const today = new Date();
    const openTime = new Date(today);
    const closeTime = new Date(today);

    // Convert time strings to 24-hour Date objects
    const [openHours, openMinutes, openPeriod] = parseTime(openStr);
    const [closeHours, closeMinutes, closePeriod] = parseTime(closeStr);

    openTime.setHours(convertTo24(openHours, openPeriod));
    openTime.setMinutes(openMinutes);
    openTime.setSeconds(0);

    closeTime.setHours(convertTo24(closeHours, closePeriod));
    closeTime.setMinutes(closeMinutes);
    closeTime.setSeconds(0);

    const now = new Date();

    const isOpen = now >= openTime && now <= closeTime;
    return isOpen ? "Open Now" : "Closed Now";
}

function parseTime(timeStr) {
    const [time, period] = timeStr.trim().split(" ");
    const [hours, minutes] = time.split(":").map(Number);
    return [hours, minutes, period];
}

function convertTo24(hours, period) {
    if (period.toLowerCase() === "pm" && hours < 12) return hours + 12;
    if (period.toLowerCase() === "am" && hours === 12) return 0;
    return hours;
}
// document.addEventListener("click", function (event) {
//     popup.classList.remove("show-popup");
// });
const checkboxes = document.querySelectorAll("input[type='radio'][name='servicesOption']");
const backBtn = document.querySelector(".back-btn");

checkboxes.forEach(cb => {
    cb.addEventListener("change", () => {
        let anyChecked = Array.from(checkboxes).some(c => c.checked);
        backBtn.style.display = anyChecked ? "block" : "none";
    });
});

export function registerEvent() {
    document.querySelectorAll(".view-detail-cta").forEach(btn => {
        btn.addEventListener("click", showPopup);
    });
}

document.addEventListener('keyup', handleVsSearch, true);
document.addEventListener('input', handleVsSearch, true);
document.addEventListener('change', handleVsSearch, true);

function handleVsSearch(e) {
    const el = e.target;
    if (el && el.classList && el.classList.contains('vscomp-search-input')) {
        el.value = el.value.replace(/[^&a-zA-Z0-9 -]/g, '');
    }
}
const MAX_LENGTH = 25;

const observer = new MutationObserver(() => {
    const inputs = document.querySelectorAll('.vscomp-search-input');

    inputs.forEach(input => {
        if (input && !input.hasAttribute('maxlength')) {
            input.setAttribute('maxlength', MAX_LENGTH);
        }
        
    });
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});
