import { renderPdf } from "./render";

export function getPdfReports(rootPathParam,filterObj,triggeredBy) {
    return new Promise(function (resolve, reject) {
          dataMapping.getPdfDetails(rootPathParam,filterObj).then(function (data) {
                resolve(data);
                renderPdf(data,triggeredBy);
            }).catch(function (error) {
                reject(error);
            });
    });
}