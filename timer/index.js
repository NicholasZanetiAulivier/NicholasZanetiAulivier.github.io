const timeText = document.getElementById("time");
const statusText = document.getElementById("status");
const buttonStart = document.getElementById("start");
const buttonStop = document.getElementById("stop");
const buttonReset = document.getElementById("reset");
const buttonHush = document.getElementById("hush");

const plus1h = document.getElementById("plushour");
const plus1m = document.getElementById("plusminute");
const plus15m = document.getElementById("plus15minute");
const plus1s = document.getElementById("plussecond");
const plus15s = document.getElementById("plus15second");

const alarm = document.getElementById("alarm");

let running = false;
let timeVal = 0;
let beginning = timeVal;
let intervalCode = null;
let target = 0;
let shouldAlert = false;

function startTimer() {
    const delta = 5;
    target = Date.now() + timeVal;
    intervalCode = setInterval(function () {
        running = true;
        timeVal = target - Date.now();
        if (timeVal <= 0) {
            timeVal = 0;
            clearInterval(intervalCode);
            buttonStop.disabled = true;
            buttonStart.disabled = false;
            statusText.textContent = "Status: Timer finished";
            if (shouldAlert) {
                alarm.play();
                buttonHush.disabled = false;
                setTimeout(() => alert("Timer finished"), 200);
            } else {
                shouldAlert = true;
                buttonHush.disabled = true;
            }
        }
        updateTimer();
    }, delta);
}

async function updateTimer() {
    seconds = Math.floor(timeVal / 1000);
    minutes = Math.floor(seconds / 60);
    hour = Math.floor(minutes / 60);
    minutes -= hour * 60;
    seconds -= (hour * 60 + minutes) * 60;
    miliseconds = timeVal % 1000;
    timeText.textContent = `${hour.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${miliseconds.toString().padStart(3, "0")}`;
    return;
}

function onStart(e) {
    if (running) return;
    startTimer();
    buttonStart.disabled = true;
    buttonStop.disabled = false;
    running = true;
    statusText.textContent = "Status: Started timer";
}

function onStop(e) {
    if (!running) return;
    clearInterval(intervalCode);
    buttonStop.disabled = true;
    buttonStart.disabled = false;
    running = false;
    statusText.textContent = "Status: Manually stopped";
}

function onHush(e) {
    alarm.pause();
    alarm.currentTime = 0;
    buttonHush.disabled = true;
}

function onReset(e) {
    clearInterval(intervalCode);
    if (timeVal != beginning || running) {
        timeVal = beginning;
        running = false;
        statusText.textContent = "Status: Reset to set time";
    } else {
        timeVal = 0;
        beginning = 0;
        statusText.textContent = "Status: Reset to time 0";
    }
    buttonStop.disabled = true;
    buttonStart.disabled = false;
    alarm.pause();
    alarm.currentTime = 0;
    updateTimer();
}

function generateAdder(num) {
    return function (e) {
        timeVal += num;
        target += num;
        beginning = timeVal;
        updateTimer();
        running = false;
        return;
    }
}

buttonStart.addEventListener("click", onStart);
buttonStop.addEventListener("click", onStop);
buttonReset.addEventListener("click", onReset);
buttonHush.addEventListener("click", onHush);

plus1h.addEventListener("click", generateAdder(3600000));
plus1m.addEventListener("click", generateAdder(60000));
plus15m.addEventListener("click", generateAdder(60000 * 15));
plus1s.addEventListener("click", generateAdder(1000));
plus15s.addEventListener("click", generateAdder(15000));

function main() {
    updateTimer();
    onStart(null);
    running = false;
    setTimeout(() => statusText.textContent = "Status: Welcome", 5);
}

main();