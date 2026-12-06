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