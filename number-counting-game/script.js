let correctCount = 0;
let score = 0;
let gameActive = false;

function startGame() {
    gameActive = true;
    document.getElementById("message").textContent = "";
    generateQuestion();
}

function generateQuestion() {
    if (!gameActive) return;

    correctCount = Math.floor(Math.random() * 6) + 1; // 1 to 6

    const objectsDiv = document.getElementById("objects");
    objectsDiv.textContent = "⭐ ".repeat(correctCount);

    createNumberButtons();
}

function createNumberButtons() {
    const container = document.getElementById("numbers");
    container.innerHTML = "";

    const options = generateOptions(correctCount);

    options.forEach(num => {
        const btn = document.createElement("button");
        btn.textContent = num;
        btn.onclick = () => checkAnswer(num);
        container.appendChild(btn);
    });
}

function generateOptions(correct) {
    const set = new Set([correct]);
    while (set.size < 6) {
        set.add(Math.floor(Math.random() * 6) + 1);
    }
    return Array.from(set).sort(() => Math.random() - 0.5);
}

function checkAnswer(selected) {
    if (!gameActive) return;

    disableAllButtons();

    if (selected === correctCount) {
        score++;
        document.getElementById("score").textContent = score;
        document.getElementById("message").textContent = "✅ Correct!";
        setTimeout(generateQuestion, 800);
    } else {
        gameActive = false;
        document.getElementById("message").innerHTML = `
            ❌ <strong>Game Over!</strong><br>
            Final Score: ${score}<br>
            <small>Press Start to play again or Reset to clear.</small>
        `;
    }
}

function disableAllButtons() {
    document.querySelectorAll("#numbers button").forEach(btn => {
        btn.disabled = true;
    });
}

function resetGame() {
    gameActive = false;
    score = 0;
    document.getElementById("score").textContent = score;
    document.getElementById("objects").textContent = "";
    document.getElementById("numbers").innerHTML = "";
    document.getElementById("message").textContent = "";
}
