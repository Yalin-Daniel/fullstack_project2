// Login page elements
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const rememberMe = document.getElementById("remember-me");
const loginError = document.getElementById("login-error");

// Login settings
const MAX_ATTEMPTS = 3;
const BLOCK_TIME = 5 * 60 * 1000;

// Login form event
loginForm.addEventListener("submit", handleLogin);

// Displays an error message
function showError(message) {
    loginError.textContent = message;
}

// Handles login form submission
function handleLogin(event) {
    event.preventDefault(); // Prevent page refresh

    const username = usernameInput.value.trim(); //Removes extra spaces from the beginning and end of the string.
    const password = passwordInput.value;
    const users = getUsers();
    const user = users.find(u => u.username === username);
    const now = Date.now();

    // Check if the user exists
    if (user === undefined) {
        showError("שם המשתמש אינו קיים");
        return;
    }

    // Check if the user is blocked
    if (user.blockedUntil > now) {
        const minutes = Math.ceil((user.blockedUntil - now) / 60000);

        showError("החשבון חסום. נסו שוב בעוד " + minutes + " דקות");
        return;
    }

    // Reset expired block
    if (user.blockedUntil !== 0) {
        user.blockedUntil = 0;
        user.failedAttempts = 0;
    }

    // Check password
    if (user.password !== password) {
        user.failedAttempts++;

        if (user.failedAttempts >= MAX_ATTEMPTS) {
            user.blockedUntil = now + BLOCK_TIME;
            showError("החשבון נחסם למשך 5 דקות");
        } else {
            const remaining = MAX_ATTEMPTS - user.failedAttempts;
            showError("סיסמה שגויה. נותרו " + remaining + " ניסיונות");
        }

        saveUsers(users);
        return;
    }

    // Update user details after successful login
    user.failedAttempts = 0;
    user.blockedUntil = 0;
    user.lastLogin = new Date().toISOString();
    user.loginCount++;

    saveUsers(users);

    // Set cookie expiration time
    let expiration = new Date();

    if (rememberMe.checked) {
        expiration.setTime(now + 7 * 24 * 60 * 60 * 1000);
    } else {
        expiration.setTime(now + 30 * 60 * 1000);
    }

    // Save logged-in user in a cookie
    //- encodeURIComponent() – Converts special characters to an appropriate format,
    //  so that they do not interfere with the cookie structure.
    document.cookie = "currentUser=" + encodeURIComponent(username)
        + "; expires=" + expiration.toUTCString()
        + "; path=/; SameSite=Lax"; //A basic security setting that restricts sending cookies in requests originating from other sites.

    // Redirect to profile page
    window.location.href = "profile.html";
}