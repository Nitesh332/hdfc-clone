import { renderYearlyPdf } from "./render";

export function getYearlyReports(rootPathParam,year,triggeredBy) {
    return new Promise(function (resolve, reject) {
          dataMapping.getPdfDetails(rootPathParam,year).then(function (data) {
                resolve(data);
                renderYearlyPdf(data,triggeredBy);
            }).catch(function (error) {
                reject(error);
            });
    });
}