export class Winner {

    constructor(coor, cell, color) {
        var diag1 = [];
        var diag2 = [];
        var coll = this.getColumn(coor);
        var row = this.getRow(coor);
        var diag1 = this.getPositiveDiagonal(coor.x, coor.y, diag1);
        var l = diag1.pop();
        var diag2 = this.getNegativeDiagonal(coor.x, coor.y, diag2);
        var diag = [].concat(diag1 , diag2);
        console.log(diag);
        this.verif(diag, color);
        this.verif(coll, color);
        this.verif(row, color);
    }

    getColumn(coor) {
        var td = document.getElementsByTagName('td');
        var coll = [];
        Array.from(td).forEach(element => {
            if (element.dataset.x === coor.x) {
                coll.push(element);
            }
        });
        return coll;
    }

    getRow(coor) {
        var row = []
        var td = document.getElementsByTagName('td');
        Array.from(td).forEach(element => {
            if (element.dataset.y === coor.y) {
                row.push(element);
            }
        });
        return row;
    }
    getPositiveDiagonal(x, y, diag) {
        var td = document.getElementsByTagName('td');
        var px = (parseInt(x) + 1).toString();
        var py = (parseInt(y) + 1).toString();
        Array.from(td).forEach(element => {
            if (element.dataset.x === x && element.dataset.y === y) {
                diag.push(element);

            }
            if (element.dataset.x === px && element.dataset.y === py) {
                diag.push(element);
                this.getPositiveDiagonal(px, py, diag);
            }
        });
        return diag;
    }

    getNegativeDiagonal(x, y, diag) {
        var td = document.getElementsByTagName('td');
        var mx = (parseInt(x) - 1).toString();
        var my = (parseInt(y) - 1).toString();
        Array.from(td).forEach(element => {
            if (element.dataset.x === mx && element.dataset.y === my) {
                diag.push(element);
                this.getNegativeDiagonal(mx, my, diag);
            }
        });
        return diag;
    }



    verif(v, color) {
        var w = 0;
        Array.from(v).forEach(element => {
            var colorddd = element.style.backgroundColor;
            if (colorddd === color && w < 3) {
                w++
                console.log(w);
            }
            else if (colorddd != color) {
                w = 0
            }
            else if (w === 3) {
                console.log("vous avez gagnez");
                alert("The winner is player " + color);
                location.reload()
            }
            
        })

    }

}
