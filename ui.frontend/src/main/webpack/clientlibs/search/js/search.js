import { searchAutoResultDataLayer, searchResultCountDataLayer, searchNoResultDataLayer, searchResultDataLayer } from './datalayer';

let searchUrl = "/content/housingdevelopmentfinancecorp/api/searchapi.json";

$(document).ready(function () {

  var params = new URLSearchParams(location.search)

  if (params.has('searchedFor')) {
    var searchVal = params.get('searchedFor')

    $('.cmp-search__input').val(searchVal)
    history.pushState({}, null, location.pathname)

    searchResults(searchVal)
  }

    $('.cmp-search__input').on("keyup", function (e) {
        let searchText = $(this).val();
        if (searchText.length > 2) {
            
            e.preventDefault();                
            
            if (e.key === 'Enter' || e.keyCode === 13) {
                searchResults(searchText); //On pressing enter fetching search Data
            }else{
                autoSearch(searchText); //AutoSearch Results
            }
        }
    });

    $('body').on('click', function(e) {
        $(".cmp-search__results").css("display", "none");
    });

    $(".cmp-search__clear").on('click', function(e) {
        e.preventDefault();       
        $('.cmp-search__input').val("");
    })

});

function autoSearch(searchText) {
    $.ajax({
        url: searchUrl+"?fulltext=" + searchText + "&path=/content/housingdevelopmentfinancecorp/in/en",
        type: 'GET',
        success: function (data, status, xhr) {
            
            $(".cmp-search__results").css("display", "none");
            
            if (data.responseJson.length > 0) {

                $(".cmp-search__results").css("display", "block");
                $(".cmp-search__results").html("");
                data.responseJson.forEach(function (searchData) {                    
                    $(".cmp-search__results").append("<a class='cmp-search__item' data-cmp-hook-search='item' role='option' aria-selected='false' href='" + searchData.url + ".html'><span class='cmp-search__item-title' data-cmp-hook-search='itemTitle'>" + searchData.title + "</span></a>");
                });
                searchAutoResultDataLayer();

            }else{
                $(".cmp-search__results").css("display", "none");
            }
        }
    });
}

function searchResults(searchText){

    $.ajax({
        url: searchUrl+"?fulltext=" + searchText + "&path=/content/housingdevelopmentfinancecorp/in/en",
        type: 'GET',
        success: function (data, status, xhr) {
            var searchTerm = searchText.trim().replace(/ /g,"_").toLowerCase()
            if (data.responseJson.length > 0) {

                $(".cmp-search__results, #filterText, .search-tabs").css("display", "none");
                $(".popular-search .title, .popular-search .container").css("display", "block");
                $(".search-flex").css("display", "flex");
                $(".popular-search").css("display", "block");
                $(".search").addClass("searchSpace");

                $("#resultCount p").html("Showing <strong>"+searchText+"</strong> search results ("+data.responseJson.length+")");

                createCard(data.responseJson);
                searchResultCountDataLayer(searchTerm, data.responseJson.length);
                searchResultDataLayer();                
                
            }else{
                
                $("#resultCount p").html("Search home loans, interest rates, calculators, etc., and press <strong>enter</strong> to search");
                $(".search-flex").css("display", "block");
                $(".search-tabs").css("display", "block");
                $("#filterText, .popular-search .title, .popular-search .container").css("display", "none");
                $(".search-wrap").html("<div class='search-no-result'>No result found ! </div>");
                searchNoResultDataLayer(searchTerm);
            }
        }
    });
}

function createCard(response){
    
    var searchRow = '';

    response.forEach(function (searchData, index) { 
        var count = index + 1;
        searchRow += "<div class='search-row'><div class='searchPage-link'><a href='"+searchData.url+".html' data-position='position-"+count+"'>"+searchData.title+"</a></div><p class='search-desc'>"+searchData.description+"</p><div class='searchBtn'><a href='"+searchData.url+".html' data-position='position-"+count+"'>Read More</a></div></div>";

    });

    $(".search-wrap").html(searchRow);
}