'use strict'
use(function () {
   let date= this.data;
   let [year,month,day]=date.split('-');
   month=parseInt(month,10)-1;
   let monthAbbrivations= ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
   let monthAbr=monthAbbrivations[month];
   return{
    "year" : year,
    "month": monthAbr,
    "day" : day
   }
});