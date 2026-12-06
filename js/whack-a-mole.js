// Game page elements
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time-left");
const difficultySelect = document.getElementById("difficulty-select");
const startBtn = document.getElementById("start-btn");
const gameMessage = document.getElementById("game-message");
const moles = document.querySelectorAll(".mole");
const logoutBtn = document.getElementById("logout-btn");

// Check logged-in user
const currentUser = getCurrentUser();

if (currentUser === null) {
    window.location.href = "index.html";
}

// Difficulty settings
const DIFFICULTY_SETTINGS = {
    easy: {
        label: "קל",
        spawnInterval: 1000,
        stayDuration: 1100,
        points: 10
    },
    medium: {
        label: "בינוני",
        spawnInterval: 750,
        stayDuration: 800,
        points: 15
    },
    hard: {
        label: "קשה",
        spawnInterval: 550,
        stayDuration: 600,
        points: 20
    }
};

const GAME_DURATION = 30;

// Game state
let score = 0;
let timeLeft = GAME_DURATION;
let isGameRunning = false;
let lastHoleIndex = -1;
let countdownTimer = null;
let moleTimer = null;
let currentSettings = DIFFICULTY_SETTINGS.medium;

// Register click event on each mole
for (let i = 0; i < moles.length; i++) {
    moles[i].addEventListener("click", handleMoleClick);
}

// Start button and logout events
startBtn.addEventListener("click", startGame);
logoutBtn.addEventListener("click", logout);

// Starts a new game
function startGame() {
    clearTimers();
    hideAllMoles();

    const selectedDifficulty = difficultySelect.value;
    currentSettings = DIFFICULTY_SETTINGS[selectedDifficulty];

    score = 0;
    timeLeft = GAME_DURATION;
    isGameRunning = true;
    lastHoleIndex = -1;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    gameMessage.textContent = "המשחק התחיל! בהצלחה!";

    difficultySelect.disabled = true;
    startBtn.textContent = "משחק מחדש";

    // Start mole spawning and countdown timers
    showRandomMole();
    moleTimer = setInterval(showRandomMole, currentSettings.spawnInterval);
    countdownTimer = setInterval(updateCountdown, 1000);
}

// Picks a random hole and shows the mole
function showRandomMole() {
    if (!isGameRunning) {
        return;
    }

    let randomIndex = Math.floor(Math.random() * moles.length);

    // Avoid showing the same hole twice in a row
    while (randomIndex === lastHoleIndex) {
        randomIndex = Math.floor(Math.random() * moles.length);
    }

    lastHoleIndex = randomIndex;
    const mole = moles[randomIndex];

    mole.classList.remove("whacked");
    mole.classList.add("up");

    // Hide the mole after stayDuration
    setTimeout(function () {
        mole.classList.remove("up");
    }, currentSettings.stayDuration);
}

// Handles clicking on a mole
function handleMoleClick(event) {
    if (!isGameRunning) {
        return;
    }

    const mole = event.target;

    // Count hit only if the mole is currently up
    if (!mole.classList.contains("up")) {
        return;
    }

    score += currentSettings.points;
    scoreDisplay.textContent = score;

    mole.classList.remove("up");
    mole.classList.add("whacked");
}

// Updates the countdown timer every second
function updateCountdown() {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
        endGame();
    }
}

// Ends the game and saves the result
function endGame() {
    isGameRunning = false;
    clearTimers();
    hideAllMoles();

    difficultySelect.disabled = false;
    startBtn.textContent = "שחק שוב";
    gameMessage.textContent = "הזמן נגמר! השגתם " + score + " נקודות!";

    saveGameResult();
}

// Saves the game result to the current user's gameHistory
function saveGameResult() {
    const users = getUsers();
    const user = users.find(u => u.username === currentUser.username);

    if (user === undefined) {
        return;
    }

    const result = {
        gameName: "Whack-a-Mole",
        date: new Date().toISOString(),
        difficulty: currentSettings.label,
        score: score
    };

    user.gameHistory.push(result);
    saveUsers(users);
}

// Stops all active game intervals
function clearTimers() {
    clearInterval(countdownTimer);
    clearInterval(moleTimer);
}

// Hides all moles on the board
function hideAllMoles() {
    for (let i = 0; i < moles.length; i++) {
        moles[i].classList.remove("up");
        moles[i].classList.remove("whacked");
    }
}

// Logs out the current user
function logout() {
    deleteCookie("currentUser");
    window.location.href = "index.html";
}