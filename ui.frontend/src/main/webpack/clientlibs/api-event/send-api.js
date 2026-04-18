export default function sendAPI(method, url, data) {
    return new Promise(function (resolve, reject) {

        var xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function () {
            if (this.readyState == 4 && this.status == 200) {
                resolve(this.responseText);
            } else if (this.readyState == 4 && this.status != 200) {
                reject(this.responseText);
            }
        };

        xhr.open(method, url, true);
        if (data) {
            var req = data;
            if (typeof data == "object") {
                req = JSON.stringify(req);
            }
            xhr.send(req);
        } else {
            xhr.send();
        }
    })
}