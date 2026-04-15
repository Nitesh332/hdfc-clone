import { renderPdfBoard } from "./render";

export function getPdfBoardPdf(rootPathParam, triggeredBy) {
    return new Promise(function (resolve, reject) {
        dataMapping.getPdfDetails(rootPathParam).then(function (data) {
            resolve(data);
            renderPdfBoard(data, triggeredBy);
        }).catch(function (error) {
            reject(error);
        });
    });
}