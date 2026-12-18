
function updateTimer() {
    let timer = document.getElementById("timer");
    let date = new Date();

    timer.innerText = date.toLocaleString();
}

updateTimer();

setInterval(updateTimer, 1000);
