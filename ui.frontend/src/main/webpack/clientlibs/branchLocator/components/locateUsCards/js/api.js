
//For City and State 
export function callStateCityApi() {
    try {
        return new Promise(function (resolve, reject) {
            dataMapping.getStateCity(apiConfig.STATE_CITY).then(function (data) {
                resolve(data);
            }).catch(function (error) {
                reject(error);
            });
        });
    } catch (error) {
        console.log(error);
    }
}
//Filter By Pincode
export function callBranchLocatorPincodeApi(pincode) {
    try {
        return new Promise(function (resolve, reject) {
            dataMapping.getBranchLocatorDetailsByPincode(apiConfig.BRANCH_LOCATOR_BY_STATECITY, pincode).then(function (data) {
                resolve(data);
            }).catch(function (error) {
                reject(error);
            });
        });
    } catch (error) {
        console.log(error);
    }
}
//Filter By Searching the City in Search Bar
export function callBranchLocatorSearchCityApi(city) {
    try {
        return new Promise(function (resolve, reject) {
            dataMapping.getBranchLocatorDetailsByCityQuery(apiConfig.BRANCH_LOCATOR_BY_STATECITY,city).then(function (data) {
                resolve(data);
            }).catch(function (error) {
                reject(error);
            });
        });
    } catch (error) {
        console.log(error);
    }
}
//Filter By State and City Data
export function callBranchLocatorStateCityApi(state, city) {
    try {
        return new Promise(function (resolve, reject) {
            dataMapping.getBranchLocatorDetailsByStateCity(apiConfig.BRANCH_LOCATOR_BY_STATECITY, state, city).then(function (data) {
                resolve(data);
            }).catch(function (error) {
                reject(error);
            });
        });
    } catch (error) {
        console.log(error);
    }
}
