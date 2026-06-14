const rows = 6;
const cols = 7;

let currentPlayer = "red";

let board = [];

const gameBoard = document.getElementById("board");
const statusText = document.getElementById("status");

for(let r=0;r<rows;r++){
    board[r] = [];
    for(let c=0;c<cols;c++){
        board[r][c] = "";
    }
}

createBoard();

function createBoard(){

    for(let r=0;r<rows;r++){

        for(let c=0;c<cols;c++){

            const cell = document.createElement("div");

            cell.classList.add("cell");

            cell.dataset.row = r;
            cell.dataset.col = c;

            cell.addEventListener("click", () => dropPiece(c));

            gameBoard.appendChild(cell);
        }
    }
}

function dropPiece(col){

    for(let row=rows-1; row>=0; row--){

        if(board[row][col] === ""){

            board[row][col] = currentPlayer;

            updateBoard();

            if(checkWinner(row,col)){
                statusText.textContent =
                currentPlayer.toUpperCase() + " Wins!";
                return;
            }

            currentPlayer =
            currentPlayer === "red" ? "yellow" : "red";

            statusText.textContent =
            "Player " + currentPlayer.toUpperCase() + "'s Turn";

            break;
        }
    }
}

function updateBoard(){

    const cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {

        const row = cell.dataset.row;
        const col = cell.dataset.col;

        cell.classList.remove("red","yellow");

        if(board[row][col]){
            cell.classList.add(board[row][col]);
        }
    });
}

function checkWinner(row,col){

    const directions = [
        [0,1],
        [1,0],
        [1,1],
        [1,-1]
    ];

    for(let [dr,dc] of directions){

        let count = 1;

        count += countDirection(row,col,dr,dc);
        count += countDirection(row,col,-dr,-dc);

        if(count >= 4){
            return true;
        }
    }

    return false;
}

function countDirection(row,col,dr,dc){

    let count = 0;

    let r = row + dr;
    let c = col + dc;

    while(
        r>=0 && r<rows &&
        c>=0 && c<cols &&
        board[r][c] === currentPlayer
    ){
        count++;
        r += dr;
        c += dc;
    }

    return count;
}