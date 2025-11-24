let seconds = 0;
let minutes = 0;
let hours = 0;
let interval = null;
let running = false;

function startWatch() {
    if (!running) {
        running = true;
        interval = setInterval(updateTime, 1000);
    }
}

function stopWatch() {
    running = false;
    clearInterval(interval);
}

function resetWatch() {
    running = false;
    clearInterval(interval);
    seconds = 0;
    minutes = 0;
    hours = 0;
    document.getElementById("display").textContent = "00:00:00";
}

function updateTime() {
    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    document.getElementById("display").textContent =
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
