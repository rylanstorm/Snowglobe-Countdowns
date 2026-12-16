"use strict";

christmasCount();
setInterval(christmasCount, 1000);

function christmasCount() {
    var today = new Date();
    var localDate = today.toLocaleDateString;
    var localTime = today.toLocaleTimeString;
    var xmasDay = toChristmas(today);
    xmasDay.setHours(0);
    var days = (xmasDay - today) / (1000*60*60*24);
    var hrs = (days - Math.floor(days)) * 24;
    var mins = (hrs - Math.floor(hrs)) * 60;
    var secs = (mins - Math.floor(mins)) * 60;
   document.getElementById("days").innerHTML = Math.floor(days) + "<br /> days";
   document.getElementById("hours").innerHTML = Math.floor(hrs) + "<br /> hours";
   document.getElementById("minutes").innerHTML = Math.floor(mins) + "<br /> minutes";
   document.getElementById("seconds").innerHTML = Math.floor(secs) + "<br /> seconds";
}

function toChristmas(currentDay) {
    var Year = currentDay.getFullYear();
    var xmas = new Date("December 25, 2026")
    xmas.setFullYear(Year)
    if ((xmas - currentDay) < 0) xmas.setFullYear(Year + 1);
    return xmas;
}