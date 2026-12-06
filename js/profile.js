// Profile page elements
const welcomeMessage = document.getElementById("welcome-message");
const profileUsername = document.getElementById("profile-username");
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const registrationDate = document.getElementById("registration-date");
const lastLogin = document.getElementById("last-login");

const gamesCount = document.getElementById("games-count");
const totalScore = document.getElementById("total-score");
const loginCount = document.getElementById("login-count");

const historyBody = document.getElementById("history-body");
const emptyHistory = document.getElementById("empty-history");
const logoutBtn = document.getElementById("logout-btn");

const currentUser = getCurrentUser();

if (currentUser === null) {
    window.location.href = "index.html";
} else {
    showProfile(currentUser);
}

// Displays the user's personal information
function showProfile(user) {
    welcomeMessage.textContent = "שלום, " + user.firstName + "!";
    profileUsername.textContent = "@" + user.username;

    fullName.textContent = user.firstName + " " + user.lastName;
    email.textContent = user.email;

    registrationDate.textContent = new Date(user.registrationDate).toLocaleDateString("he-IL"); // Format date to Hebrew locale
    lastLogin.textContent = new Date(user.lastLogin).toLocaleString("he-IL");

    loginCount.textContent = user.loginCount;
    gamesCount.textContent = user.gameHistory.length;
    totalScore.textContent = calculateTotalScore(user.gameHistory);
    showGameHistory(user.gameHistory);
}

// Calculates the total score
function calculateTotalScore(history) {
    let total = 0;

    for (let i = 0; i < history.length; i++) {
        total += history[i].score;
    }

    return total;
}

// Displays the user's game history
function showGameHistory(history) {
    historyBody.innerHTML = "";

    if (history.length === 0) {
        emptyHistory.style.display = "block";
        return;
    }

    emptyHistory.style.display = "none";

    for (let i = 0; i < history.length; i++) {
        const game = history[i];

        const row = createRow([
            game.gameName,
            new Date(game.date).toLocaleDateString("he-IL"),
            game.difficulty,
            game.score
        ]);

        historyBody.appendChild(row);
    }
}

// Logout event
logoutBtn.addEventListener("click", logout);

// Logs out the current user
function logout() {
    deleteCookie("currentUser");
    window.location.href = "index.html";
}