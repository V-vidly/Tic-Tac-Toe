const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const skinOptionsX = document.querySelectorAll('#skinOptionsX .skin-option');
const skinOptionsO = document.querySelectorAll('#skinOptionsO .skin-option');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let playerSkins = {
    'X': 'X',
    'O': 'O'
};

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function handleCellClick(e) {
    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));

    if (board[index] !== '' || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = playerSkins[currentPlayer];
    cell.classList.add(currentPlayer.toLowerCase());
    cell.disabled = true;

    if (checkWinner()) {
        statusEl.textContent = `Player ${currentPlayer} wins!`;
        statusEl.classList.add('winner');
        gameActive = false;
        return;
    }

    if (checkDraw()) {
        statusEl.textContent = "It's a draw!";
        statusEl.classList.add('draw');
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
    return winningConditions.some(condition => {
        const [a, b, c] = condition;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

function checkDraw() {
    return board.every(cell => cell !== '');
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
    statusEl.classList.remove('winner', 'draw');

    cells.forEach(cell => {
        cell.textContent = '';
        cell.disabled = false;
        cell.classList.remove('x', 'o');
    });
}

function handleSkinSelection(e) {
    const skinOption = e.target;
    const player = skinOption.getAttribute('data-player');
    const skin = skinOption.getAttribute('data-skin');

    // Update selected skin for the player
    playerSkins[player] = skin;

    // Update visual selection
    const options = player === 'X' ? skinOptionsX : skinOptionsO;
    options.forEach(option => {
        option.classList.remove('selected');
    });
    skinOption.classList.add('selected');
}

cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

resetBtn.addEventListener('click', resetGame);

skinOptionsX.forEach(option => {
    option.addEventListener('click', handleSkinSelection);
});

skinOptionsO.forEach(option => {
    option.addEventListener('click', handleSkinSelection);
});

