// Game Variables 

const colors = ["green", "red", "yellow", "blue"];

let sequence = [];
let playerSequence = [];

let score = 0;
let round = 0;
let highScore = 0;

let isPlaying = false;
let canClick = false;

let flashDuration = 800;
let selectedDifficulty = "easy";

let timers = [];

const difficultySettings = {
    easy: 800,
    medium: 500,
    hard: 300
};


// DOM Elements

const colorButtons = document.querySelectorAll(".color-button");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const logoutBtn = document.getElementById("logout-btn");

const scoreDisplay = document.getElementById("score");
const roundDisplay = document.getElementById("round");
const highScoreDisplay = document.getElementById("high-score");

const message = document.getElementById("game-message");
const difficulty = document.getElementById("difficulty");


// User Authentication 

const currentUser = getCurrentUser();

if (!currentUser) {
    window.location.href = "index.html";
} else {
    loadHighScore();
}


// Game Initialization

// Reset all game variables and start a new game
function startGame() {

    clearTimers();

    sequence = [];
    playerSequence = [];

    score = 0;
    round = 0;

    isPlaying = true;
    canClick = false;

    selectedDifficulty = difficulty.value;
    flashDuration = difficultySettings[selectedDifficulty];

    startBtn.disabled = true;
    restartBtn.disabled = false;
    difficulty.disabled = true;

    updateDisplay();
    nextRound();
}


//Random Color

// Return a random color from the colors array
function getRandomColor() {
    let index = Math.floor(Math.random() * colors.length);
    return colors[index];
}


//Color Animation

// Flash a specific color button
function flashColor(color, duration) {
    const button = document.getElementById(color);
    button.classList.add("active");

    // Wait for the specified duration in milliseconds,
// then remove the "active" class to restore the button's original color.
// The rest of the code continues running without waiting.
    let timer = setTimeout(function ()
    {
        button.classList.remove("active");
    }, 
    duration);

// Save the timer ID in the array so we can cancel all timers when restarting the game.
    timers.push(timer);
}


//Next Round

// Add another color and begin the next round
function nextRound() {
    if (!isPlaying) {
        return;
    }
    round++;

    playerSequence = [];
    canClick = false;

    sequence.push(getRandomColor());
    updateDisplay();
    message.textContent = "שימו לב לרצף הצבעים!";
    let timer = setTimeout(showSequence, 700);
    timers.push(timer);
}


//Show Sequence

// Display the complete computer sequence
function showSequence() {
    canClick = false;
    let delay = flashDuration + 300;

    for (let i = 0; i < sequence.length; i++) {
        let timer = setTimeout(function () {
            flashColor(sequence[i], flashDuration);
        }, i * delay);

        timers.push(timer);
    }

    // Allow the player to click after the sequence ends
    let timer = setTimeout(function () {
        canClick = true;
        message.textContent = "עכשיו תורכם! חזרו על הרצף";
    }, sequence.length * delay);

    timers.push(timer);
}


// Player Input

// Handle a click on one of the colored buttons
function handleColorClick(event) {

    if (!isPlaying || !canClick) {
        return;
    }

    let color = event.currentTarget.id;
    flashColor(color, 150);
    playerSequence.push(color);
    checkSequence();
}


//Check Sequence 

// Compare the player sequence with the computer sequence
function checkSequence() {

    let index = playerSequence.length - 1;

    // Check the last color selected by the player
    if (playerSequence[index] !== sequence[index]) {
        endGame();
        return;
    }

    // Check if the player completed the entire sequence
    if (playerSequence.length === sequence.length) {
        canClick = false;
        score += 10;
        updateDisplay();
        message.textContent = "כל הכבוד! עוברים לסיבוב הבא";
        let timer = setTimeout(nextRound, 1000);
        timers.push(timer);
    }
}


//Update Display 

// Update game statistics on the screen
function updateDisplay() {
    scoreDisplay.textContent = score;
    roundDisplay.textContent = round;
    highScoreDisplay.textContent = highScore;
}


// End Gameמ

// End the current game and save the result
function endGame() {

    if (!isPlaying) {
        return;
    }

    isPlaying = false;
    canClick = false;

    clearTimers();

    message.textContent =
        "המשחק הסתיים! הניקוד שלכם: " + score;

    startBtn.disabled = false;
    restartBtn.disabled = false;
    difficulty.disabled = false;

    if (score > highScore) {
        highScore = score;
        message.textContent += " 🏆 שיא אישי חדש!";
    }

    updateDisplay();
    saveGameResult();
}


// Clear Timers 

// Cancel all pending timers and remove flash effects
function clearTimers() {

    for (let i = 0; i < timers.length; i++) {
        clearTimeout(timers[i]);
    }
    timers = [];
    colorButtons.forEach(function (button) {
        button.classList.remove("active");
    });
}


// Load High Score 

// Find the user's highest Simon score
function loadHighScore() {
    let history = currentUser.gameHistory || [];
    for (let i = 0; i < history.length; i++) {
        if (history[i].gameName === "Simon") {
            if (history[i].score > highScore) {
                highScore = history[i].score;
            }
        }
    }

    highScoreDisplay.textContent = highScore;
}


// Save Game Result

// Save the result using the shared storage functions
function saveGameResult() {
    let users = getUsers();
    let user = users.find(function (user) {
        return user.username === currentUser.username;
    });

    if (!user) {
        return;
    }

    if (!user.gameHistory) {

        user.gameHistory = [];
    }

    const result = {
        gameName: "Simon",
        date: new Date().toISOString(),
        difficulty: selectedDifficulty,
        score: score
    };

    user.gameHistory.push(result);

    saveUsers(users);
}


//Logout

function logout() {

    clearTimers();
    deleteCookie("currentUser");
    window.location.href = "index.html";
}


// Event Listeners 

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
logoutBtn.addEventListener("click", logout);
colorButtons.forEach(function (button) {
    button.addEventListener("click", handleColorClick);
});