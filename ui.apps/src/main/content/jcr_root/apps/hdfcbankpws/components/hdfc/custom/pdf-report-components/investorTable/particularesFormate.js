'use strict'
use(function () {
   let str = this.data;
   return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
});