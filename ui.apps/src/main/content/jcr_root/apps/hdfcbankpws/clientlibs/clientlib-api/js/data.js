
if (!window.localStorage.getItem("storageExpiryTime") == null) {
    window.localStorage.setItem("storageExpiryTime", new Date());
} else if ((new Date(localStorage.getItem("storageExpiryTime")).getTime() + (1000 * 60 * 60 * 12)) < (new Date()).getTime()) {
    window.localStorage.removeItem("recentlyviewdfunds");
    sessionStorage.removeItem("dataMapping");
    window.localStorage.setItem("storageExpiryTime", new Date())
}
var dataMapping = {};
dataMapping.cardDetails = {};
dataMapping.suggestedCard=[];
dataMapping.cardToCompare = [];
dataMapping.compareableCards = [];
dataMapping.bannerProductDetails = {};
dataMapping.bannerServiceDetails = {};
dataMapping.blogs = {};

if (localStorage.hasOwnProperty("dataMapping")) {
    dataMapping = JSON.parse(localStorage.getItem("dataMapping"));
}else if(sessionStorage.hasOwnProperty("dataMapping")) {
    dataMapping = JSON.parse(sessionStorage.getItem("dataMapping"));
}
function updateDataMapping() {
    sessionStorage.setItem("dataMapping", JSON.stringify(dataMapping));
    localStorage.setItem("dataMapping", JSON.stringify(dataMapping));
}

// function getTopPerformingFundsByType(fundType, fundQuery) {
//     toggleLoader(true)
//     var _this = this;
//     return new Promise(function (resolve, reject) {
//         if (!jsHelper.isEmpArr(_this[fundType])) {
//             resolve(_this[fundType]);
//         } else {
//             apiUtility.ExploreGetApi(fundQuery).then(function (response) {
//                 response =
//                     typeof response == "string" ? JSON.parse(response) : response;
//                 var fundsData = jsHelper.isDef(response["results"]["results"])
//                     ? response["results"]["results"]
//                     : [];
//                 if (!jsHelper.isEmpArr(fundsData)) {
//                     _this[fundType] = fundsData;
//                     updateDataMapping();
//                     resolve(fundsData);
//                 } else {
//                     reject(response);
//                 }
//             });
//         }
//     });
// }
// dataMapping.topPerformingFunds.getTopPerformingFundsByType = getTopPerformingFundsByType;

function getCardDetails(rootPath,rootPathParam) {
    var _this = this;
    return new Promise(function (resolve, reject) {
        apiUtility.CardGetApi(rootPath,rootPathParam).then(function (response) {
            response =
                typeof response == "string" ? JSON.parse(response) : response;
            dataMapping.cardDetails = jsHelper.isDef(response["response"]) ? response["response"] : [];
            if (!jsHelper.isEmpArr(dataMapping.cardDetails)) {
                updateDataMapping();
                resolve(dataMapping.cardDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getCardDetails = getCardDetails;

function getBannerProductDetails(rootPath,rootPathParam) {
    var _this = this;
    return new Promise(function (resolve, reject) {
      apiUtility.getBannerProduct(rootPath,rootPathParam).then(function (response) {
            response =
                typeof response == "string" ? JSON.parse(response) : response;
            dataMapping.bannerProductDetails = jsHelper.isDef(response["response"]) ? response["response"] : [];
            if (!jsHelper.isEmpArr(dataMapping.bannerProductDetails)) {
                updateDataMapping();
                resolve(dataMapping.bannerProductDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBannerProductDetails = getBannerProductDetails;

function getBannerServiceDetails(rootPath,rootPathParam) {
    var _this = this;
    return new Promise(function (resolve, reject) {
      apiUtility.getBannerService(rootPath,rootPathParam).then(function (response) {
            response =
                typeof response == "string" ? JSON.parse(response) : response;
            dataMapping.bannerServiceDetails = jsHelper.isDef(response["response"]) ? response["response"] : [];
            if (!jsHelper.isEmpArr(dataMapping.bannerServiceDetails)) {
                updateDataMapping();
                resolve(dataMapping.bannerServiceDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBannerServiceDetails = getBannerServiceDetails;

function getBlogDetails() {
    var _this = this;
    return new Promise(function (resolve, reject) {
      apiUtility.getBlogService().then(function (response) {
            response =
                typeof response == "string" ? JSON.parse(response) : response;
            dataMapping.blogs = jsHelper.isDef(response["data"]["blogsList"]["items"]) ? response["data"]["blogsList"]["items"] : [];
            if (!jsHelper.isEmpArr(dataMapping.blogs)) {
                updateDataMapping();
                resolve(dataMapping.blogs);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBlogDetails = getBlogDetails;

