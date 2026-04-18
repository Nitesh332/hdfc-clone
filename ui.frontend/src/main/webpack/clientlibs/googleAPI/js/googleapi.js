document.addEventListener("DOMContentLoaded", function () {
    var wrapper = document.querySelector(".youtube-wrapper");
    var noOfVideos;
    var target;
    var linkText;
    var noFollow;
    if (wrapper) {
        try {
            noOfVideos = wrapper.dataset.countvideos;
            target=wrapper.dataset.target =='true' ? '_blank' : '_self';
            noFollow=wrapper.dataset.nofollow=='true'?'nofollow':'';
            linkText=wrapper.dataset.linktext?wrapper.dataset.linktext:'Watch Here';
            noOfVideos = noOfVideos ? parseInt(noOfVideos) : 10;
        } catch (error) {
            console.warn("Error",error);
            
        }
    }
    // Replace with your API key
    const apiKey = 'AIzaSyBbABCNEqA4oBiVRe4Lrr0vCNFFnHuti0E';
    // Replace with a specific channel ID or playlist ID
    const channelId = 'UCLI52BcM1TbACU5gH-z1SNw';

    function loadClient() {
        gapi.client.setApiKey(apiKey);
        return gapi.client.load('https://www.googleapis.com/discovery/v1/apis/youtube/v3/rest') //Loads the YouTube API client (YouTube Data API v3) to allow you to make requests.
            .then(() => {
                console.log("GAPI client loaded for API");
                listVideos();
            }, function (err) {
                console.error("Error loading GAPI client for API", err);
            });
    }

    function listVideos() {
        return gapi.client.youtube.search.list({
            part: "snippet",
            channelId: channelId,
            maxResults: noOfVideos,
            type: 'video',
            order: 'date'
        }).then(response => {

            const videoList = document.getElementById('videoList');
            videoList.innerHTML = '';

            const videos = response.result.items;

            videos.forEach(video => {
                const videoId = video.id.videoId;
                const title = video.snippet.title;
                const thumbnailUrl = video.snippet.thumbnails.default.url;
                const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

                // Fetch full video details including full description
                gapi.client.youtube.videos.list({
                    part: 'snippet',
                    id: videoId
                }).then(videoResponse => {
                    const fullDescription = videoResponse.result.items[0].snippet.description == '' ? '-' : videoResponse.result.items[0].snippet.description;

                    // Append video details to the table
                    videoList.innerHTML += `
            <tr>
                <td>${title}</td>
                <td><img src="${thumbnailUrl}" alt="${title}"></td>
                <td>${fullDescription}</td>
                <td><a href="${videoUrl}" target="${target}" rel="${noFollow}">${linkText}</a></td>
            </tr>
        `;
                }).catch(err => console.error("Video details error", err));
            });
        }).catch(err => console.error("Execute error", err));
    }

    gapi.load("client", loadClient);

})