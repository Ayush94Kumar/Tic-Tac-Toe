const cells = document.querySelectorAll(".cell");
const board = document.querySelector(".board");
const restart = document.querySelector("#restart");

let gameover=false;
let prev = "";

let wincomb=[
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

function wincheck()
{
    wincomb.forEach((pattern) =>{
        let first=cells[pattern[0]].textContent;
        let second=cells[pattern[1]].textContent;
        let third= cells[pattern[2]].textContent;
        if(first!=="" && first===second && second===third)
        {
            gameover=true;
            alert(first+ " wins");
        }
    });
};

cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        if (cell.textContent !== "" || gameover) {
            return;
        }
        if (prev === "X") {
            cell.textContent = "0";
            prev = "0";
        }
        else {
            cell.textContent = "X";
            prev = "X";
        }
            wincheck();

    });
});

restart.addEventListener("click", () => {
    cells.forEach((cell) => {
        cell.textContent = "";
    });
    prev = "";
    gameover=false;
});