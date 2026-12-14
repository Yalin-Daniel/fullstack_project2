// Returns all users from local storage
function getUsers() {
    const users = localStorage.getItem("users");

    if (users === null) {
        return [];
    }

    return JSON.parse(users); //Convert to JavaScript array
}

// Saves all users to local storage
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users)); //Convert to JSON string
}


// Finds a user by username
function findUser(username) {
    const users = getUsers();
    return users.find(user => user.username === username);
}

// Returns a cookie value by name
function getCookie(name) {
    const cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
        // for example: currentUser=dani, parts[0] = currentUser, parts[1] = dani
        const parts = cookies[i].trim().split("=");

        if (parts[0] === name) {
            return decodeURIComponent(parts[1]);
        }
    }

    return null;
}

// Returns the currently logged-in user
function getCurrentUser() {
    const username = getCookie("currentUser");
    if (username === null) {
        return null;
    }

    const user = findUser(username);
    if (user === undefined) {
        return null;
    }

    return user;
}

// Deletes a cookie
function deleteCookie(name) {
    //Expiration time has passed.
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
}