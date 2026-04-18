$(document).ready(function() {

    var cityName;

    const paramsString = new URL(window.location);
    const searchParams = new URLSearchParams(paramsString.search.slice(1));

    const apiUrl = "/content/housingdevelopmentfinancecorp/api/sarfaesi.json";
    const urlParams = searchParams.get("field_sarfaesi_offices_value");

    if(urlParams){
        const urlSpilt = urlParams.split('#')
        cityName = urlSpilt[0];
    }
    createDropDownList(apiUrl);
    
    if(cityName){
        const cityUrlName = {"path":"/content/dam/housingdevelopmentfinancecorp/pdf/sarfaesi-sale-notices","city":cityName}

        let formDatawithCity = new FormData();
        formDatawithCity.append('data', JSON.stringify(cityUrlName));

        $.ajax({
            url: apiUrl,
            data: formDatawithCity,
            processData: false,
            contentType: false,
            type: 'POST',
            success: function (response) {

                $(".view-content tbody").html("");   

                if (response.responce.length > 0) {

                    createTableStructure(response.responce);
                    paginationRender();
                }
            }
        });

    }else{
        const dataVar = {"path":"/content/dam/housingdevelopmentfinancecorp/pdf/sarfaesi-sale-notices","city":""}

        let formData = new FormData();
        formData.append('data', JSON.stringify(dataVar));    
        
        $.ajax({
            url: apiUrl,
            data: formData,
            processData: false,
            contentType: false,
            type: 'POST',
            success: function (response) {
    
                $(".view-content tbody").html("");   
                           
                if (response.responce.length > 0) { 
                    createTableStructure(response.responce);
                    paginationRender();
                }
            }
        });
    }

   
   $("#filterBtn").on("click", function(e) {

    let selectCity = $("#sarfaesi-offices-value").val();

    const filterData = {"path":"/content/dam/housingdevelopmentfinancecorp/pdf/sarfaesi-sale-notices","city":selectCity};
    
    let formData = new FormData();
    formData.append('data', JSON.stringify(filterData));

        $.ajax({
            url: apiUrl,
            data: formData,
            processData: false,
            contentType: false,
            type: 'POST',
            success: function (response) {
                        
                if (response.responce.length > 0) { 
                    
                    createTableStructure(response.responce);
                    
                    if(response.responce.length > 20){
                        paginationRender();
                    }else{
                        $("#pagination-container").hide();
                    }
                }
            }
        });
   })
});

function createDropDownList(apiUrl){

    const dataVar = {"path":"/content/dam/housingdevelopmentfinancecorp/pdf/sarfaesi-sale-notices","city":""}

        let formData = new FormData();
        formData.append('data', JSON.stringify(dataVar));    
        
        $.ajax({
            url: apiUrl,
            data: formData,
            processData: false,
            contentType: false,
            type: 'POST',
            success: function (response) {
                               
                if (response.responce.length > 0) { 
                    let categories = [];

                    $.each(response.responce, function(index, value) {
                        if ($.inArray(value.cityName, categories)==-1) {
                            categories.push(value.cityName);
                        }
                    });       
                    categories.sort();         

                    $.each(categories, function (index,value){
                        $("#sarfaesi-offices-value").append("<option value='"+value+"'>"+value.toUpperCase()+"</option>")
                    })
                }
            }
        });    
}

function createTableStructure(data){
    var htmlData = "";  
    var indexNo = 1;
    
    data.forEach(function (searchData) {     
        htmlData += "<tr><td headers='view-counter-table-column' class='views-field views-field-counter'>"+indexNo+" </td><td headers='view-field-sarfaesi-offices-table-column' class='views-field views-field-field-sarfaesi-offices'>"+searchData.cityName+" </td> <td headers='view-nothing-table-column' class='views-field views-field-nothing'> <a href='"+searchData.urlPath+"' title='Open file in new window' target='_blank'>"+searchData.name+"</a></td></tr>";

        indexNo++;
    });

    $(".view-content tbody").html(htmlData);
}

function paginationRender(){
    var items = $(".view-content tbody tr");
    var numItems = items.length;
    var perPage = 20;
    var pageEdges = 2;
    var pagesDisplayed = 3;

    if (screen.width < 768) {
      pageEdges = 1
      pagesDisplayed = 1
    }

    items.slice(perPage).hide();
    
    $("#pagination-container").show();

    $('#pagination-container').pagination({
        items: numItems,
        itemsOnPage: perPage,
        prevText: "Prev",
        nextText: "Next",
        displayedPages: pagesDisplayed,
        edges: pageEdges,
        onPageClick: function (pageNumber) {
            var showFrom = perPage * (pageNumber - 1);
            var showTo = showFrom + perPage;
            items.hide().slice(showFrom, showTo).show();
            window.scrollTo(0, 0);
        }
    });
}