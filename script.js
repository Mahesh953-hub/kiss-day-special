let currentPage = 1;
let kissesCaught = 0;
let totalKisses = 10;
let kissesShown = 0;
let kissesFinished = 0;
let attemptCount = 0;

let spawnInterval;
let stopwatchInterval;
let elapsedTime = 0;

const levels = {
    1: { speed: 3.5 },
    2: { speed: 2.5 },
    3: { speed: 1.5 }
};

function toggleMusic() {
    const song = document.getElementById("bgSong");
    const btn = document.getElementById("musicToggle");
    if (song.paused) { song.play(); btn.innerText = "🔊"; }
    else { song.pause(); btn.innerText = "🔇"; }
}

function goToPage(num) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("page" + num).classList.add("active");
    currentPage = num;

    if (num === 2 && attemptCount >= 5) {
        document.getElementById("magicBtn").style.display = "inline-block";
    }

    if (num >= 2) {
        const song = document.getElementById("bgSong");
        if (song.paused && document.getElementById("musicToggle").innerText === "🔊") {
            song.play().catch(() => {});
        }
    }
}

function startGame() {
    kissesCaught = 0;
    kissesShown = 0;
    kissesFinished = 0;
    elapsedTime = 0;
    attemptCount++;

    goToPage(3);
    document.getElementById("kissCounter").innerText = "0 / 10 💋";
    document.getElementById("timer").innerText = "0s";

    startStopwatch();
    startSpawning();
}

function startStopwatch() {
    clearInterval(stopwatchInterval);
    stopwatchInterval = setInterval(() => {
        elapsedTime++;
        document.getElementById("timer").innerText = elapsedTime + "s";
    }, 1000);
}

function startSpawning() {
    clearInterval(spawnInterval);
    spawnInterval = setInterval(() => {
        if (kissesShown >= totalKisses) {
            clearInterval(spawnInterval);
            return;
        }
        createKiss();
        kissesShown++;
    }, 1000);
}

function createKiss() {
    const area = document.getElementById("gameArea");
    const levelVal = document.getElementById("levelSlider").value;
    const speed = levels[levelVal].speed;

    const kiss = document.createElement("div");
    kiss.innerText = "💋";
    kiss.className = "falling-kiss";
    kiss.style.position = "absolute";
    kiss.style.fontSize = "50px";
    kiss.style.cursor = "pointer";
    kiss.style.left = Math.random() * (window.innerWidth - 60) + "px";
    kiss.style.top = "-60px";
    kiss.style.transition = `top ${speed}s linear`;

    area.appendChild(kiss);

    setTimeout(() => { kiss.style.top = (window.innerHeight + 100) + "px"; }, 50);

    let isClicked = false;
    kiss.onclick = () => {
        if (isClicked) return;
        isClicked = true;
        kissesCaught++;
        document.getElementById("kissCounter").innerText = `${kissesCaught} / 10 💋`;
        heartBurst(kiss.offsetLeft, kiss.offsetTop);
        kiss.remove();
        checkGameStatus();
    };

    setTimeout(() => {
        if (area.contains(kiss)) {
            kiss.remove();
            checkGameStatus();
        }
    }, speed * 1000);
}

function checkGameStatus() {
    kissesFinished++;
    if (kissesFinished >= totalKisses) {
        clearInterval(stopwatchInterval);
        setTimeout(() => {
            const resText = document.getElementById("resultText");
            const resetBtn = document.getElementById("resetLevelBtn");
            const nextBtn = document.getElementById("finalNextBtn");

            resText.innerText = `You caught ${kissesCaught} out of 10 kisses!`;
            
            if (kissesCaught === 10) {
                // SUCCESS: Perfect score
                resetBtn.style.display = "none";
                nextBtn.style.display = "inline-block";
                nextBtn.classList.add("highlighted");
            } else {
                // FAIL: Anything less than 10
                resetBtn.style.display = "inline-block";
                nextBtn.style.display = "none";
                nextBtn.classList.remove("highlighted");
            }
            
            goToPage(4);
        }, 800);
    }
}

function heartBurst(x, y) {
    const area = document.getElementById("gameArea");
    for (let i = 0; i < 6; i++) {
        const h = document.createElement("span");
        h.innerText = "❤️";
        h.style.position = "absolute";
        h.style.left = x + "px";
        h.style.top = y + "px";
        h.style.animation = "pop 0.6s ease-out forwards";
        area.appendChild(h);
        setTimeout(() => h.remove(), 600);
    }
}

document.getElementById("levelSlider").oninput = function() {
    const labels = ["Difficulty: Easy", "Difficulty: Normal", "Difficulty: Hard"];
    document.getElementById("levelLabel").innerText = labels[this.value - 1];
};

// Background effects
for(let i=0; i<40; i++) {
    const star = document.createElement("span");
    star.innerText = "🌸";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.position = "fixed";
    star.style.opacity = "0.3";
    document.querySelector(".bg-stars").appendChild(star);
}
