import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";
import { removeUnderscore } from "../../locateUsCards/js/filter-popup";
const currentLat = document.querySelector(".specific-location").dataset.currentLat
const currentLong = document.querySelector(".specific-location").dataset.currentLong
export function initNearByBranch(branchDetails) {
    function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
        const R = 6371; // Radius of Earth in kilometers
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) *
            Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    function filterAndRenderNearbyLocations(referenceLat, referenceLng, radiusKm = 5) {
        const allLocations = branchDetails ? branchDetails : [];

        const nearby = allLocations.filter(loc => {
            const lat = parseFloat(loc.latitude || 0);
            const lng = parseFloat(loc.longitude || 0);
            const dist = getDistanceFromLatLonInKm(referenceLat, referenceLng, lat, lng);

            return dist <= radiusKm && !(lat === parseFloat(referenceLat) && lng === parseFloat(referenceLng)) && dist > 0.1;
        });

        renderLocations(nearby);
        removeUnderscore();
    }
    function renderLocations(locations) {
        const container = document.querySelector(".nearby-card-wrap .swiper-wrapper");
        const mainContainer = container?.closest(".branch-nearby-wrapper");
        const swiperContainer = document.querySelector(".nearby-card-wrap .swiper-container")
        let htmlStr = "";
        container.innerHTML = "";

        if (locations.length === 0) {
            mainContainer.style.display = "none";
            return;
        }

        locations.forEach(loc => {
            let categoryHTML = "";
            let tagHTML = "";
            const colorClasses = ["color-one", "color-two", "color-three", "color-four", "color-five"];

            loc.categoriesTags?.forEach(function (category) {
                categoryHTML += `<span class="tag">${category}</span>`
            })
            loc.tags?.forEach(function (tag, index) {
                let colorClass = colorClasses[index % colorClasses.length];
                tagHTML += `<span class="service ${colorClass}">${tag}</span>`
            })

            htmlStr += `<div class="bank-card-wrap swiper-slide">
                <div class="bank-card" role="group" aria-labelledby="branch-${loc.branchName.replaceAll("_", " ")}-name" aria-describedby="branch-${loc.branchName.replaceAll("_", " ")}-details">
                    ${categoryHTML ? `<div class="top-tags">
                        ${categoryHTML || ''}
                    </div>` : ''}
                    <h3 class="bank-name" aria-label="${loc.type.replaceAll("_", " ") || ''}">${loc.type.replaceAll("_", " ") || ''}</h3>
                    <hr class="divider" />

                    <div class="text-wrapper">
                        <div class="card-text-wrapper">
                            <p class="card-city">${loc.branchName.replaceAll("_", " ") || ''}</p>
                            <div class="card-address">
                                <img src="/content/dam/hdfcbankpws/in/en/branch-locator/location.svg" alt="HDFC Bank" aria-hidden="true">
                                <div class="address-text">${loc.branchAddress || ''} ${loc.pincode || ''}</div>
                            </div>
                        </div>
                         ${loc.directionUrl ? `<a href="${loc.directionUrl || ""}"
                            class="direction-wrapper direction-office"
                            target="_blank" 
                            data-lat="${loc.latitude}"
                            data-lng="${loc.longitude}">
                            <img src="/content/dam/hdfcbankpws/in/en/branch-locator/direction.svg" alt="">
                    
                        
                            </a>` : ""
                        }
                    </div>
                     ${tagHTML ? ` <div class="services">
                        ${tagHTML || ''}
                    </div>` : ''}
                    <hr class="divider" />
                    <a href="${loc.pagePath}" title="${loc.branchName.replaceAll("_", " ") || ''}" class="more-detail-cta">More Details<span class="icon icon-arrow-right-bold"></span></a>
                </div>
            </div>`;

        });
        container.innerHTML = htmlStr;

        if (swiperContainer.swiper) {
            swiperContainer.swiper.destroy(true, true);
        }
        try {
            swiperContainer.querySelector(".swiper-button-prev").style.display="flex";
            swiperContainer.querySelector(".swiper-button-next").style.display="flex";
        } catch (error) {
            console.warn(error);
        }
        setTimeout(function () {
            initializeSwiper(swiperContainer);
        },150)
    }
    filterAndRenderNearbyLocations(currentLat, currentLong, 5)
}