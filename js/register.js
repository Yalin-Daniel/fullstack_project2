// Register page elements
const registerForm = document.getElementById("register-form");
const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");
const emailInput = document.getElementById("email");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const registerError = document.getElementById("register-error");

// Register settings
const MIN_PASSWORD_LENGTH = 6;

// Register form event
registerForm.addEventListener("submit", handleRegister);

// Displays an error message
function showError(message) {
    registerError.textContent = message;
}

// Handles register form submission
function handleRegister(event) {
    event.preventDefault(); // Prevent page refresh

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Check for empty fields
    if (firstName === "" || lastName === "" || email === "" || username === "" || password === "") {
        showError("יש למלא את כל השדות");
        return;
    }

    // Check if username already exists
    if (findUser(username) !== undefined) {
        showError("שם המשתמש כבר תפוס, בחרו שם אחר");
        return;
    }

    // Check password length
    if (password.length < MIN_PASSWORD_LENGTH) {
        showError("הסיסמה חייבת להכיל לפחות " + MIN_PASSWORD_LENGTH + " תווים");
        return;
    }

    // Check if passwords match
    if (password !== confirmPassword) {
        showError("הסיסמאות אינן תואמות");
        return;
    }

    // Create new user object
    const newUser = {
        username: username,
        password: password,
        firstName: firstName,
        lastName: lastName,
        email: email,
        failedAttempts: 0,
        blockedUntil: 0,
        registrationDate: new Date().toISOString(),
        lastLogin: null,
        loginCount: 0,
        gameHistory: []
    };

    // Save new user to local storage
    const users = getUsers();
    users.push(newUser);
    saveUsers(users);

    // Redirect to login page
    window.location.href = "index.html";
}