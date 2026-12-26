let start = document.querySelector("#start");
let board = document.querySelector("#board");
let timerDisplay = document.querySelector("#timer");
let levelDisplay = document.querySelector("#level");
let message = document.querySelector("#message");
let movesDisplay = document.querySelector("#moves");

let images1 = [
    "🍎", "🍌", "🍇", "🍓",
    "🍉", "🍒", "🥝", "🍍",
    "🍎", "🍌", "🍇", "🍓",
    "🍉", "🍒", "🥝", "🍍"
];

let images2 = [
    "🐶", "🐱", "🐭", "🐹",
    "🐰", "🦊", "🐻", "🐼",
    "🐨", "🐯", "🦁", "🐸",
    "🐶", "🐱", "🐭", "🐹",
    "🐰", "🦊", "🐻", "🐼",
    "🐨", "🐯", "🦁", "🐸"
];

let images3 = [
    "🍕", "🍔", "🍟", "🌭", "🍿", "🧀",
    "🥐", "🥨", "🥞", "🧇", "🍩", "🍪",
    "🎂", "🍫", "🍬", "🍦", "🧁", "🍰",
    "🍕", "🍔", "🍟", "🌭", "🍿", "🧀",
    "🥐", "🥨", "🥞", "🧇", "🍩", "🍪",
    "🎂", "🍫", "🍬", "🍦", "🧁", "🍰"
];

let count = 0;
let score = 0;
let moves = 0;
let currentLevel = 1;

let x;
let y;
let timeleft;
let timer;
let flipTimeout;


// Shuffle function

function shuffle(image) {

    for (let i = image.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        let temp = image[i];
        image[i] = image[j];
        image[j] = temp;
    }
}


// Common level function

function level(n, image) {

    board.innerHTML = "";

    count = 0;
    score = 0;
    moves = 0;

    x = null;
    y = null;

    levelDisplay.innerText = currentLevel;
    movesDisplay.innerText = moves;

    shuffle(image);

    if (n == 16) {
        board.style.gridTemplateColumns = "repeat(4, 70px)";
    }
    else {
        board.style.gridTemplateColumns = "repeat(6, 70px)";
    }

    for (let i = 0; i < n; i++) {

        let btn = document.createElement("button");

        btn.classList.add("card");
        btn.innerText = "?";
        btn.dataset.image = image[i];

        btn.addEventListener("click", () => {

            if (count == 2) {
                return;
            }

            btn.innerText = btn.dataset.image;

            if (count == 0) {

                x = btn;
                count++;
                x.disabled = true;

            }

            else if (count == 1) {

                y = btn;
                count++;
                y.disabled = true;

                moves++;
                movesDisplay.innerText = moves;

                if (x.innerText == y.innerText) {

                    count = 0;
                    score++;

                    x.classList.add("matched");
                    y.classList.add("matched");

                    x = null;
                    y = null;

                    if (score == n / 2) {
                        nextLevel();
                    }

                }

                else {

                    let delay;

                    if (currentLevel == 1) {
                        delay = 1000;
                    }
                    else if (currentLevel == 2) {
                        delay = 700;
                    }
                    else {
                        delay = 500;
                    }

                    flipTimeout = setTimeout(() => {

                        x.innerText = "?";
                        y.innerText = "?";

                        count = 0;

                        x.disabled = false;
                        y.disabled = false;

                        x = null;
                        y = null;

                    }, delay);
                }
            }
        });

        board.appendChild(btn);
    }
}


// Level progression

function nextLevel() {

    clearInterval(timer);

    if (currentLevel == 1) {

        currentLevel = 2;
        level(24, images2);
        startTimer(75);

    }

    else if (currentLevel == 2) {

        currentLevel = 3;
        level(36, images3);
        startTimer(90);

    }

    else {
        gameWon();
    }
}


// Timer

function startTimer(t) {

    clearInterval(timer);

    timeleft = t;
    timerDisplay.innerText = timeleft;

    timer = setInterval(() => {

        timeleft--;
        timerDisplay.innerText = timeleft;

        if (timeleft <= 0) {
            gameOver();
        }

    }, 1000);
}


// Game over

function gameOver() {

    clearInterval(timer);
    clearTimeout(flipTimeout);

    let cards = document.querySelectorAll(".card");

    for (let card of cards) {
        card.disabled = true;
    }

    message.innerText = "Game Over!";

    start.disabled = false;
    start.innerText = "Restart Game";
}


// Game won

function gameWon() {

    clearInterval(timer);

    message.innerText = "Congratulations! You won!";

    start.disabled = false;
    start.innerText = "Play Again";
}


// Start or restart

start.addEventListener("click", () => {

    clearInterval(timer);
    clearTimeout(flipTimeout);

    start.disabled = true;
    message.innerText = "";

    currentLevel = 1;

    level(16, images1);
    startTimer(60);
});