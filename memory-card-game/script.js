const symbols = ["🍎", "🍌", "🍇", "🍓", "🍎", "🍌", "🍇", "🍓"];
const themes = ["theme-1", "theme-2", "theme-3"];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedCount = 0;
let level = 0;

function startGame() {
    level = 0;
    loadLevel();
}

function nextLevel() {
    level++;
    loadLevel();
}

function loadLevel() {
    resetBoard();

    const board = document.getElementById("gameBoard");
    board.className = themes[level % themes.length];

    createBoard();

    document.getElementById("message").textContent = "";
    document.getElementById("nextBtn").style.display = "none";
}

function createBoard() {
    const shuffled = [...symbols].sort(() => Math.random() - 0.5);
    const board = document.getElementById("gameBoard");
    board.innerHTML = "";

    shuffled.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.textContent = "❓";

        card.onclick = () => flipCard(card);
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard) return;
    if (card === firstCard) return;
    if (card.classList.contains("matched")) return;

    card.textContent = card.dataset.symbol;
    card.classList.add("open");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchedCount += 2;
        resetTurn();

        if (matchedCount === symbols.length) {
            document.getElementById("message").textContent =
                "🎉 Great job! Level complete!";
            document.getElementById("nextBtn").style.display = "inline-block";
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            firstCard.textContent = "❓";
            secondCard.textContent = "❓";
            firstCard.classList.remove("open");
            secondCard.classList.remove("open");
            resetTurn();
        }, 800);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function resetBoard() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    matchedCount = 0;
    document.getElementById("gameBoard").innerHTML = "";
}

function resetGame() {
    level = 0;
    resetBoard();
    document.getElementById("message").textContent = "";
    document.getElementById("nextBtn").style.display = "none";
}
