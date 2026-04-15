'use strict'
use(function () {
    const [year, month, day] = this.data.split("-");
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthIndex = parseInt(month, 10) - 1;
    const dateParts = {
        year: year,
        month: monthNames[monthIndex],
        day: day
    };
    return [dateParts.day , dateParts.month , dateParts.year];
});