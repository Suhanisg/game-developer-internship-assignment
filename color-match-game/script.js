const colors = ["Red", "Green", "Blue", "Yellow"];

let correctColor = "";
let score = 0;
let gameActive = false;

function startGame() {
    score = 0;
    gameActive = true;

    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "";

    generateQuestion();
}

function generateQuestion() {
    if (!gameActive) return;

    const randomIndex = Math.floor(Math.random() * colors.length);
    correctColor = colors[randomIndex];

    document.getElementById("colorName").textContent = correctColor;

    createButtons();
}

function createButtons() {
    const container = document.getElementById("buttons");
    container.innerHTML = "";

    colors.forEach(color => {
        const btn = document.createElement("button");
        btn.textContent = color;
        btn.style.backgroundColor = color.toLowerCase();

        btn.onclick = () => checkAnswer(color);

        container.appendChild(btn);
    });
}

function checkAnswer(selectedColor) {
    if (!gameActive) return;

    if (selectedColor === correctColor) {
        score++;
        document.getElementById("score").textContent = score;
        document.getElementById("message").textContent = "✅ Correct!";
        generateQuestion();
    } else {
        gameActive = false;
        document.getElementById("message").innerHTML = `
            ❌ <strong>Game Over!</strong><br>
            Final Score: ${score}<br>
            <small>Press Start to play again or Reset to clear.</small>
        `;
    }
}

function resetGame() {
    gameActive = false;
    score = 0;

    document.getElementById("score").textContent = score;
    document.getElementById("colorName").textContent = "Press Start";
    document.getElementById("buttons").innerHTML = "";
    document.getElementById("message").textContent = "";
}
