export class Winner {
    ;

    constructor(coor, cell, color) {
        var diag = [];
        var coll = this.collumn(coor);
        var row = this.row(coor);
        this.verif(coll, color);
        this.verif(row, color);
        this.diagonal(coor.x, coor.y, diag);
    }

    collumn(coor) {
        var td = document.getElementsByTagName('td');
        var coll = [];
        Array.from(td).forEach(element => {
            if (element.dataset.x === coor.x) {
                coll.push(element);
            }
        });
        return coll;
    }

    row(coor) {
        var row = []
        var td = document.getElementsByTagName('td');
        Array.from(td).forEach(element => {
            if (element.dataset.y === coor.y) {
                row.push(element);
            }
        });
        return row;
    }

    diagonal(x, y, diag) {

        var td = document.getElementsByTagName('td');
        var yend = document.getElementsByTagName('tr');
        var w = 0;
        var px = (parseInt(x) + 1).toString();
        var py = (parseInt(y) + 1).toString();
        var mx = (parseInt(x) - 1).toString();
        var my = (parseInt(y) - 1).toString()
        Array.from(td).forEach(element => {
            if (element.dataset.x === px && element.dataset.y === py) {
                diag.push(element);
                this.diagonal(px, py, diag);
            }
            // if (element.dataset.x === mx && element.dataset.y === my ){
            //     diag.push(element);
            //     this.diagonal(mx, my, diag);
            // }
         
        });
        console.log(diag);
    }

    verif(v, color) {
        var w = 0;
        // console.log(v);
        Array.from(v).forEach(element => {
            const colorddd = element.style.backgroundColor
            if (colorddd === color && w < 3) {
                w++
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