'use strict'
use(function () {
    return encodeURIComponent(this.scheme + '://' + this.serverName + this.data);
});