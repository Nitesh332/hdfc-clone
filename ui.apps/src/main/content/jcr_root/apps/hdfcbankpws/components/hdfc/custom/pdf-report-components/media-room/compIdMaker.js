'use strict';

use(function () {
   let id = this.data;
   if (id) {
      return ('id-' + id.toLowerCase().replace(/[^a-zA-Z0-9]/g, ''));
   } else {
      const characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const prefix = "COMP_";
      const timestamp = Date.now().toString(36);
      const randomLength = 8;
      let randomPart = '';
      for (let i = 0; i < randomLength; i++) {
         const randomIndex = Math.floor(Math.random() * characters.length);
         randomPart += characters.charAt(randomIndex);
      }
      let uniqueId = prefix + timestamp + randomPart;
      return uniqueId;
   }
});