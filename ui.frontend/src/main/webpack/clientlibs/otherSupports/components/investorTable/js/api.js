import { renderQuarterlyTablePdf, renderYearlyTablePdf } from "./render";

export function getQuarterlyTableReports(rootPathParam,year,triggeredBy) {
    return new Promise(function (resolve, reject) {
          dataMapping.getPdfDetails(rootPathParam,year).then(function (data) {
                resolve(data);
                renderQuarterlyTablePdf(data,triggeredBy);
            }).catch(function (error) {
                reject(error);
            });
    });
}

export function getYearlyTableReports(rootPathParam,year,triggeredBy) {
    return new Promise(function (resolve, reject) {
          dataMapping.getPdfDetails(rootPathParam,year).then(function (data) {
                resolve(data);
                renderYearlyTablePdf(data,triggeredBy);
            }).catch(function (error) {
                reject(error);
            });
    });
}