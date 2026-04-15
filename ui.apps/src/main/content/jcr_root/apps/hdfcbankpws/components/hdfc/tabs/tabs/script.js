
use(function () {
    let arr = this.value;
    if (arr) {
        let tabsDisable = arr.split(",");
        for (let tab of tabsDisable) { // This is the for-of loop
            if (Number(tab) === this.count) {
                return true;
            }
        }
    }
    return false;
});