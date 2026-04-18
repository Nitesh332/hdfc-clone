var getEmiQuoteTerm = {
    flag: false,
    value: "",
    req: {}
};

getEmiQuoteTerm.getFlag = function () {
    return this.flag;
}

getEmiQuoteTerm.setFlag = function (flag) {
    this.flag = flag;
}

getEmiQuoteTerm.getReq = function () {
    return JSON.parse(sessionStorage.getItem("getEmiQuoteTermData"));
}

getEmiQuoteTerm.setReq = function (req) {
    var newReq = {...req};
    if (newReq.file_base64) {
      newReq.file_base64 = ''
    }
    sessionStorage.setItem("getEmiQuoteTermData", JSON.stringify(newReq));
}
export default getEmiQuoteTerm; 