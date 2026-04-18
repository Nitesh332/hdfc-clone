
window.initMap = function initMap() {
    try {
        const dataContainer = document.querySelector('#current-branch-location,#current-branch-location-map');
        if (dataContainer) {
            const latData = parseFloat(dataContainer?.getAttribute('data-latitude'));
            const lngData = parseFloat(dataContainer?.getAttribute('data-longitude'));
            if (isNaN(latData) || isNaN(lngData)) {
                console.error("Invalid latitude or longitude values.");
                return;
            }
            const latlng = { lat: latData, lng: lngData };
            const map = new google.maps.Map(dataContainer, {
                center: latlng,
                zoom: 12
            });
            new google.maps.Marker({
                position: latlng,
                map: map,
                title: "Location"
            });
        }
    } catch (error) {
        console.error("Error initializing the map:", error);
    }
}
document.addEventListener("DOMContentLoaded", function () {
    var mapScript = document.createElement("script")
    mapScript.setAttribute('src', "https://maps.googleapis.com/maps/api/js?v=3.exp&signed_in=false&sensor=false&key=AIzaSyALl-AfWbo3HaW7L0sVnPHtWfilXcBe238&libraries=geometry&callback=initMap")
    mapScript.setAttribute("async", "async")
    document.body.appendChild(mapScript);
    var stateAnchor = document.querySelector(".state-anchor");
    var branchAnchor = document.querySelector(".branch-anchor");
    stateAnchor?.addEventListener("click", function (e) {
        let branchObj = [{ state: e.currentTarget?.dataset?.stateDetail,country:e.currentTarget?.dataset?.countryDetail,city:e.currentTarget?.dataset?.cityDetail }];
        localStorage.setItem("branchDetails", JSON.stringify(branchObj));
    });
     branchAnchor?.addEventListener("click", function (e) {
        localStorage.removeItem("branchDetails");
    });

})
