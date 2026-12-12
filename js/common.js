// Creates a table cell
function createCell(value) {
    const cell = document.createElement("td");
    cell.textContent = value;
    return cell;
}

// Creates a table row
function createRow(values) {
    const row = document.createElement("tr");

    for (let i = 0; i < values.length; i++) {
        row.appendChild(createCell(values[i]));
    }

    return row;
}

// Calculates the total score
function calculateTotalScore(history) {
    let total = 0;

    for (let i = 0; i < history.length; i++) {
        total += history[i].score;
    }

    return total;
}



// Logs out the current user
function logout() {
    deleteCookie("currentUser"); //  in storage.js
    window.location.href = "index.html";
}