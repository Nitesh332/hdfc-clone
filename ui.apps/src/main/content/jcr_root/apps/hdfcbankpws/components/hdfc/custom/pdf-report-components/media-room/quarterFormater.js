
'use strict'
use(function () {
    let year=this.year,quarter=this.quarter;
    let quarterNumber = parseInt(quarter[1]);
    let months = [
        ["jan", "mar"],
        ["apr", "jun"],
        ["jul", "sep"],
        ["oct", "dec"]
    ];
    let [startMonth, endMonth] = months[quarterNumber - 1];
    let displayYear = (quarterNumber === 4) ? year - 1 : year;
    let dataFilter='q'+quarterNumber+'-'+startMonth+'-'+endMonth;
    let label = 'Q'+quarterNumber+' '+'('+startMonth.charAt(0).toUpperCase()+startMonth.slice(1).toLowerCase()+' - '+endMonth.charAt(0).toUpperCase()+endMonth.slice(1).toLowerCase()+' '+year+')';
    return{
        "dataFilter":dataFilter,
        "label":label,
        "endMonth" : endMonth,
        "displayYear":displayYear
    }
});