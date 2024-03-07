
export function createGrid(width, height) {

    const grid = document.createElement('table');
    grid.id = 'puissance4-grid';
    var res = grid;
    for (let i = 0; i < height; i++) {
        var row = grid.insertRow();
        for (let j = 0; j <= width; j++) {
            let cell = document.createElement('td');
            cell.classList.add('puissance4-cell');
            cell.style.border = "2px solid darkblue";
            cell.style.backgroundColor = "white";
            cell.dataset.x = j;
            cell.dataset.y = i;
            row.appendChild(cell); grid
        }
        res.appendChild(row);

    }
    var allcell = document.getElementsByClassName('td');
    document.body.append(res);
}
