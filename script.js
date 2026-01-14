const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");
const backBtn = document.getElementById("backBtn");
const modeBox = document.getElementById("modeBox");
const gameContainer = document.getElementById("gameContainer");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;
let gameMode = "player";

let playerXName = "Player 1";
let playerOName = "Player 2";

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", cellClick));
restartBtn.addEventListener("click", restartGame);

backBtn.addEventListener("click", () => {
    gameContainer.classList.add("hidden");
    modeBox.classList.remove("hidden");
    restartGame();
});

function startGame(mode){
    gameMode = mode;
    modeBox.classList.add("hidden");
    gameContainer.classList.remove("hidden");

    if(gameMode === "player"){
        playerXName = "Player 1";
        playerOName = "Player 2";
    } else {
        playerXName = "Player";
        playerOName = "Computer";
    }

    statusText.textContent = `${playerXName}'s Turn`;
}

function cellClick(){
    const index = this.dataset.index;
    if(board[index] !== "" || !gameActive) return;

    makeMove(this, index, currentPlayer);
}

function makeMove(cell, index, player){
    board[index] = player;
    cell.textContent = player;
    cell.classList.add(player);

    if(checkWin(player)){
        const winner = player === "X" ? playerXName : playerOName;
        statusText.textContent = `${winner} Wins 🎉`;
        gameActive = false;
        return;
    }

    if(!board.includes("")){
        statusText.textContent = "It's a Draw 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent =
        currentPlayer === "X"
        ? `${playerXName}'s Turn`
        : `${playerOName}'s Turn`;

    if(gameMode === "ai" && currentPlayer === "O"){
        setTimeout(aiMove, 400);
    }
}

function aiMove(){

    // Try to WIN
    for(let pattern of winPatterns){
        let [a,b,c] = pattern;
        let values = [board[a], board[b], board[c]];

        if(values.filter(v => v === "O").length === 2 &&
           values.includes("")){
            let index = pattern[values.indexOf("")];
            makeMove(cells[index], index, "O");
            return;
        }
    }

    // BLOCK Player from winning
    for(let pattern of winPatterns){
        let [a,b,c] = pattern;
        let values = [board[a], board[b], board[c]];

        if(values.filter(v => v === "X").length === 2 &&
           values.includes("")){
            let index = pattern[values.indexOf("")];
            makeMove(cells[index], index, "O");
            return;
        }
    }

    // Take CENTER if free
    if(board[4] === ""){
        makeMove(cells[4], 4, "O");
        return;
    }

    // Else random move
    let emptyCells = board
        .map((v,i)=> v==="" ? i : null)
        .filter(v=>v!==null);

    let randomIndex = emptyCells[Math.floor(Math.random()*emptyCells.length)];
    makeMove(cells[randomIndex], randomIndex, "O");
}


function checkWin(player){
    return winPatterns.some(pattern =>
        pattern.every(i => board[i] === player)
    );
}

function restartGame(){
    board = ["","","","","","","","",""];
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = `${playerXName}'s Turn`;

    cells.forEach(cell=>{
        cell.textContent="";
        cell.classList.remove("X","O");
    });
}
