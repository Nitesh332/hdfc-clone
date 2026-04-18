
    let browserUrl = document.location.href;
    let lastSegment = browserUrl.substring(browserUrl.lastIndexOf('/') + 1);
    
    let lsp = $('.view-content').find('.is-active').data('lsp').toLowerCase();

    var apiUrl = "/content/housingdevelopmentfinancecorp/api/lendingServiceProviderApi.json";

    var formData = new FormData();
    formData.append('path', '/content/dam/housingdevelopmentfinancecorp/content-fragments/lending-service-provider/'+lsp);
    
    // if(lastSegment!="lending-service-provider.html"){
        $.ajax({
            url: apiUrl,
            data: formData,
            processData: false,
            contentType: false,
            type: 'POST',
            success: function (response) {
                if (response.data.length > 0) {                                   
                    glossaryData(response.data);
                }
            }
        });
    // }

function glossaryData(data){
    var htmlData = "";    
    data.forEach(function (searchData) {     
        htmlData += "<div class='viewsRow'><h2>"+searchData.title+"</h2>"+searchData.description+"</div>";
    });

    $(".lspContent").html(htmlData);
}