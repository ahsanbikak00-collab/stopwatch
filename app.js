var hour = 0;
var minute = 0;
var second = 0;
var milli = 0;

var hourEl = document.getElementById("hours");
var minuteEl = document.getElementById("minutes");
var secondEl = document.getElementById("seconds");
var milliEl = document.getElementById("milliseconds");

var interval;

function start() {
    interval = setInterval(function () {
        milli++;
        milliEl.innerHTML = milli;

        if (milli >= 100) {
            milli = 0;
            second++;
            secondEl.innerHTML = second;
        }

        if (second >= 60) {
            second = 0;
            minute++;
            minuteEl.innerHTML = minute;
        }

        if (minute >= 60) {
            minute = 0;
            hour++;
            hourEl.innerHTML = hour;
        }

    }, 10); 
}

function stop(){
    clearInterval(interval);


}

function restart(){
    clearInterval(interval);
    hour=0;
    minute=0;
    second=0;
    milli=0;
    hourEl.innerHTML=hour;
    minuteEl.innerHTML=minute;
    secondEl.innerHTML=second;
    milliEl.innerHTML=milli;
}