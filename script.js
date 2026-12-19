
let boxes = document.querySelectorAll('.box');

let resetbtn = document.querySelector('#reset-btn');
let turnO = true;

let newgame = document.querySelector('#new-btn');
let msgcontainer = document.querySelector('.msg-container');
let msg = document.querySelector('#msg');

let turnMsg = document.querySelector('#turn-msg');

let playerO = document.querySelector('#player-o');
let playerX = document.querySelector('#player-x');

const winpaaterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

// Update active player

const updateTurn = () => {
    if (turnO) {
        turnMsg.innerText = "Player O's Turn";

        playerO.classList.add('active');
        playerX.classList.remove('active');
    } else {
        turnMsg.innerText = "Player X's Turn";

        playerX.classList.add('active');
        playerO.classList.remove('active');
    }
};

// Reset Game

const resetgame = () => {
    turnO = true;

    enablebox();

    msgcontainer.classList.add('hide');

    updateTurn();
};

// Disable all boxes

const disablebox = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable all boxes

const enablebox = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";

        box.classList.remove('o', 'x', 'winner');
    }
};

// Draw Game

const withdrow = () => {
    msg.innerText = "🤝 It's a Draw!";
    turnMsg.innerText = "Match Drawn!";

    msgcontainer.classList.remove('hide');

    disablebox();
};

// Show Winner

const showwinner = (winner, patterns) => {

    msg.innerText = `🎉 Congratulations! Player ${winner} Wins!`;

    msgcontainer.classList.remove('hide');

    turnMsg.innerText = `Player ${winner} Wins!`;

    // Highlight winning boxes

    patterns.forEach((index) => {
        boxes[index].classList.add('winner');
    });

    disablebox();
};

// Check Winner

const checkwinner = () => {

    for (let patterns of winpaaterns) {

        let pos1val = boxes[patterns[0]].innerText;
        let pos2val = boxes[patterns[1]].innerText;
        let pos3val = boxes[patterns[2]].innerText;

        if (
            pos1val !== "" &&
            pos2val !== "" &&
            pos3val !== ""
        ) {

            if (
                pos1val === pos2val &&
                pos2val === pos3val
            ) {
                showwinner(pos1val, patterns);
                return true;
            }
        }
    }

    // Check for draw

    let isDraw = [...boxes].every((box) => {
        return box.innerText !== "";
    });

    if (isDraw) {
        withdrow();
        return true;
    }

    return false;
};

// Box Click Events

boxes.forEach((box) => {

    box.addEventListener('click', () => {

        if (turnO) {
            box.innerText = 'O';
            box.classList.add('o');

            turnO = false;

        } else {
            box.innerText = 'X';
            box.classList.add('x');

            turnO = true;
        }

        box.disabled = true;

        const gameOver = checkwinner();

        if (!gameOver) {
            updateTurn();
        }

    });

});

// New Game Button

newgame.addEventListener('click', resetgame);

// Reset Button

resetbtn.addEventListener('click', resetgame);

// Initial Turn

updateTurn();
