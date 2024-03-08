import { Winner } from "./winner.js";
export class Player {


    Switch(turn) {
        this.turn = turn;
        return turn === 1 ? 0 : 1;

    }

    constructor(color, n) {
        this.turn = 0;
        this.color = color;

        var allcell = document.getElementsByTagName('td');
        Array.from(allcell).reverse().forEach(element => {
            element.addEventListener("click", () => {
                this.turn = this.Switch(this.turn);
                if (n === this.turn) {
                    Array.from(allcell).reverse().forEach(elem => {
                        if (elem.dataset.x === element.dataset.x) {
                            if (elem.style.backgroundColor === "white") {
                                elem.style.backgroundColor = color;
                                let Test = new Winner(elem.dataset, elem, color);
                                exit;
                            }
                        }
                    });
                }
                else {
                    console.log("It's not your turn");
                }

            });

        });

    }

}
