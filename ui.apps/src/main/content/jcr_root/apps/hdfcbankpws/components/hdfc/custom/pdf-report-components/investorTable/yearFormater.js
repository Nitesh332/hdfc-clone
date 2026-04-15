'use strict'
use(function () {
   if(!isNaN(this.data)){
      return this.data%100;
   }else if(isNaN(this.data)){
      if(this.data.includes('-')){
         return this.data.split('-').map((word, index) => { if (index === 0) { return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(); } return word; }) .join(' ');
       }else if(this.data.includes(' ')){
         return this.data.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
       }
   }
});