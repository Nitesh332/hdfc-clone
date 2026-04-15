
if (!window.localStorage.getItem("storageExpiryTime") == null) {
    window.localStorage.setItem("storageExpiryTime", new Date());
} else if ((new Date(localStorage.getItem("storageExpiryTime")).getTime() + (1000 * 60 * 60 * 1)) < (new Date()).getTime()) {
    window.localStorage.removeItem("recentlyviewdfunds");
    sessionStorage.removeItem("dataMapping");
    window.localStorage.setItem("storageExpiryTime", new Date())
}
var dataMapping = {};
dataMapping.cardDetails = {};
dataMapping.suggestedCard = [];
dataMapping.cardToCompare = [];
dataMapping.compareableCards = [];
dataMapping.bannerProductDetails = {};
dataMapping.bannerServiceDetails = {};
dataMapping.blogs = {};
dataMapping.branchLocators = {};
dataMapping.dynamicFaq = [];
dataMapping.dynamicFaqCategory = [];

if (localStorage.hasOwnProperty("dataMapping")) {
    dataMapping = JSON.parse(localStorage.getItem("dataMapping"));
} else if (sessionStorage.hasOwnProperty("dataMapping")) {
    dataMapping = JSON.parse(sessionStorage.getItem("dataMapping"));
}
function updateDataMapping() {
    sessionStorage.setItem("dataMapping", JSON.stringify(dataMapping));
    localStorage.setItem("dataMapping", JSON.stringify(dataMapping));
}
function getCardDetails(rootPath, rootPathParam) {
    var _this = this;
    return new Promise(function (resolve, reject) {
        apiUtility.CardGetApi(rootPath, rootPathParam).then(function (response) {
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

function getBannerProductDetails(rootPath, rootPathParam) {
    return new Promise(function (resolve, reject) {
        apiUtility.getBannerProduct(rootPath, rootPathParam).then(function (response) {
            try {
                response =
                    typeof response == "string" && response.length > 0 ? JSON.parse(response) : response;
                dataMapping.bannerProductDetails = jsHelper.isDef(response["response"]) ? response["response"] : [];
                if (!jsHelper.isEmpArr(dataMapping.bannerProductDetails)) {
                    updateDataMapping();
                    resolve(dataMapping.bannerProductDetails);
                } else {
                    reject(response);
                }
            } catch (error) {
                console.log(error);
            }
        });
    });
}
dataMapping.getBannerProductDetails = getBannerProductDetails;

function getBannerServiceDetails(rootPath, rootPathParam) {
    return new Promise(function (resolve, reject) {
        apiUtility.getBannerService(rootPath, rootPathParam).then(function (response) {
            try {
                response =
                    typeof response == "string" ? JSON.parse(response) : response;
                dataMapping.bannerServiceDetails = jsHelper.isDef(response["response"]) ? response["response"] : [];
                if (!jsHelper.isEmpArr(dataMapping.bannerServiceDetails)) {
                    updateDataMapping();
                    resolve(dataMapping.bannerServiceDetails);
                } else {
                    reject(response);
                }
            } catch (error) {
                console.log(error);
            }
        });
    });
}
dataMapping.getBannerServiceDetails = getBannerServiceDetails;

function getBlogDetails() {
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

function getBlogDetailsByCategory(category) {
    return new Promise(function (resolve, reject) {
        apiUtility.getBlogServiceByCategory(category).then(function (response) {
            response =
                typeof response == "string" ? JSON.parse(response) : response;
            var blogsByCategory = jsHelper.isDef(response["data"]["blogsList"]["items"]) ? response["data"]["blogsList"]["items"] : [];
            if (!jsHelper.isEmpArr(blogsByCategory)) {
                // updateDataMapping();
                resolve(blogsByCategory);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBlogDetailsByCategory = getBlogDetailsByCategory;

function getBlogDetailsBySubCategory(category, subCategory) {
    return new Promise(function (resolve, reject) {
        apiUtility.getBlogServiceBySubCategory(category, subCategory).then(function (response) {
            response =
                typeof response == "string" ? JSON.parse(response) : response;
            var blogsBySubCategory = jsHelper.isDef(response["data"]["blogsList"]["items"]) ? response["data"]["blogsList"]["items"] : [];
            if (!jsHelper.isEmpArr(blogsBySubCategory)) {
                // updateDataMapping();
                resolve(blogsBySubCategory);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBlogDetailsBySubCategory = getBlogDetailsBySubCategory;

function getBranchLocatorDetails() {
    return new Promise(function (resolve, reject) {
        apiUtility.getBranchLocatorService().then(function (response) {
            response = typeof response == "string" ? JSON.parse(response) : response;
            let branchDetails = jsHelper.isDef(response["data"]["branchLocatorList"]["items"]) ? response["data"]["branchLocatorList"]["items"] : [];
            if (!jsHelper.isEmpArr(jsHelper.isDef(response["data"]["branchLocatorList"]["items"]))) {
                resolve(branchDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBranchLocatorDetails = getBranchLocatorDetails;
function getStateCity() {
    return new Promise(function (resolve, reject) {
        apiUtility.getStateCityService().then(function (response) {
            response = typeof response == "string" ? JSON.parse(response) : response;
            let branchDetails = jsHelper.isDef(response) ? response : [];
            if (!jsHelper.isEmpArr(jsHelper.isDef(response))) {
                resolve(branchDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getStateCity = getStateCity;

function getBranchLocatorDetailsByState(rootPath,state) {
    return new Promise(function (resolve, reject) {
        apiUtility.getBranchLocatorServiceByState(state).then(function (response) {
            response = typeof response == "string" ? JSON.parse(response) : response;
            let branchDetails = jsHelper.isDef(response["data"]["branchLocatorList"]["items"]) ? response["data"]["branchLocatorList"]["items"] : [];
            if (!jsHelper.isEmpArr(jsHelper.isDef(response["data"]["branchLocatorList"]["items"]))) {
                resolve(branchDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBranchLocatorDetailsByState = getBranchLocatorDetailsByState;


function getBranchLocatorDetailsByPincode(rootPath,pincode) {
    return new Promise(function (resolve, reject) {
        apiUtility.getBranchLocatorServiceByPincode(pincode).then(function (response) {
            response = typeof response == "string" ? JSON.parse(response) : response;
            let branchDetails = jsHelper.isDef(response) ? response : [];
            if (!jsHelper.isEmpArr(jsHelper.isDef(response))) {
                resolve(branchDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBranchLocatorDetailsByPincode = getBranchLocatorDetailsByPincode;

function getBranchLocatorDetailsByCityQuery(rootPath,city) {
    return new Promise(function (resolve, reject) {
        apiUtility.getBranchLocatorServiceByCityQuery(city).then(function (response) {
            response = typeof response == "string" ? JSON.parse(response) : response;
            let branchDetails = jsHelper.isDef(response) ? response : [];

            
            if (!jsHelper.isEmpArr(jsHelper.isDef(response))) {
                resolve(branchDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBranchLocatorDetailsByCityQuery = getBranchLocatorDetailsByCityQuery;



function getBranchLocatorDetailsByStateCity(rootPath,state,city) {
    return new Promise(function (resolve, reject) {
        apiUtility.getBranchLocatorServiceByStateCity(state,city).then(function (response) {
            response = typeof response == "string" ? JSON.parse(response) : response;
            let branchDetails = jsHelper.isDef(response) ? response : [];

            
            if (!jsHelper.isEmpArr(jsHelper.isDef(response))) {
                resolve(branchDetails);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getBranchLocatorDetailsByStateCity = getBranchLocatorDetailsByStateCity;


function getPdfDetails(rootPathParam, filterObj) {
    return new Promise(function (resolve, reject) {
        apiUtility.getPdfService(rootPathParam, filterObj).then(function (response) {
            response = typeof response == "string" ? JSON.parse(response) : response;
            if (!jsHelper.isEmpArr(jsHelper.isDef(response["response"]))) {
                resolve(response["response"]);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getPdfDetails = getPdfDetails;

function getDynamicFaqData(rootPath, rootPathParam, category, subCategory) {
    return new Promise(function (resolve, reject) {
        apiUtility.getDynamicFaq(rootPath, rootPathParam, category, subCategory).then(function (response) {
            response =
                typeof response == "string" ? JSON.parse(response) : response;
            dataMapping.dynamicFaq = jsHelper.isDef(response["response"]) ? response["response"] : [];
            if (!jsHelper.isEmpArr(dataMapping.dynamicFaq)) {
                updateDataMapping();
                resolve(dataMapping.dynamicFaq);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getDynamicFaqData = getDynamicFaqData;

function getDynamicFaqDataCategory(rootPath, rootPathParam) {
    return new Promise(function (resolve, reject) {
        apiUtility.getDynamicFaqCategory(rootPath, rootPathParam).then(function (response) {
            response =
                typeof response == "string" ? JSON.parse(response) : response;
            dataMapping.dynamicFaqCategory = jsHelper.isDef(response) ? response : [];
            if (!jsHelper.isEmpArr(dataMapping.dynamicFaqCategory)) {
                updateDataMapping();
                resolve(dataMapping.dynamicFaqCategory);
            } else {
                reject(response);
            }
        });
    });
}
dataMapping.getDynamicFaqDataCategory = getDynamicFaqDataCategory;

// NOSONAR
