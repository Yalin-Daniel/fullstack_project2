// Games page elements
const welcomeTitle = document.getElementById("welcome-title");
const userTotalScore = document.getElementById("user-total-score");
const userGamesCount = document.getElementById("user-games-count");
const leaderboardBody = document.getElementById("leaderboard-body");
const logoutBtn = document.getElementById("logout-btn");

const currentUser = getCurrentUser();

if (currentUser === null) {
    window.location.href = "index.html";
} else {
    showUserSummary(currentUser);
    showLeaderboard();
}

// Displays the current user's name and quick stats
function showUserSummary(user) {
    welcomeTitle.textContent = "שלום, " + user.firstName + "!";
    userGamesCount.textContent = user.gameHistory.length;
    userTotalScore.textContent = calculateTotalScore(user.gameHistory);
}

// Calculates total score from a user's game history
function calculateTotalScore(history) {
    let total = 0;

    for (let i = 0; i < history.length; i++) {
        total += history[i].score;
    }

    return total;
}

// Returns the name of the last game played by the user
function getLastGame(history) {
    if (history.length === 0) {
        return "טרם שיחק";
    }

    const lastGame = history[history.length - 1];
    return lastGame.gameName;
}

// Displays the leaderboard sorted by total score
function showLeaderboard() {
    leaderboardBody.innerHTML = "";

    const users = getUsers();

    // Sort users by total score (highest first)
    users.sort(function (a, b) {
        return calculateTotalScore(b.gameHistory) - calculateTotalScore(a.gameHistory);
    });

    for (let i = 0; i < users.length; i++) {
        const user = users[i];
        const score = calculateTotalScore(user.gameHistory);

        const row = createRow([
            i + 1,
            user.username,
            user.gameHistory.length,
            score,
            getLastGame(user.gameHistory)
        ]);

        // Highlight the currently logged-in user
        if (user.username === currentUser.username) {
            row.classList.add("current-user-row");
        }

        leaderboardBody.appendChild(row);
    }
}

// Logout event
logoutBtn.addEventListener("click", logout);

// Logs out the current user
function logout() {
    deleteCookie("currentUser");
    window.location.href = "index.html";
}