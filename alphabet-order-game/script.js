const alphabetSets = [
    ["A", "B", "C", "D"],
    ["E", "F", "G", "H"],
    ["I", "J", "K", "L"],
    ["M", "N", "O", "P"]
];

let currentSetIndex = 0;
let currentIndex = 0;
let gameActive = false;

function startGame() {
    gameActive = true;
    currentIndex = 0;

    // next alphabet set (loop back if finished)
    const currentSet = alphabetSets[currentSetIndex];
    currentSetIndex = (currentSetIndex + 1) % alphabetSets.length;

    document.getElementById("message").textContent = "";
    document.getElementById("nextBtn").style.display = "none";

    showLetters(currentSet);
}

function showLetters(set) {
    const shuffled = [...set].sort(() => Math.random() - 0.5);
    const container = document.getElementById("letters");
    container.innerHTML = "";

    shuffled.forEach(letter => {
        const btn = document.createElement("button");
        btn.textContent = letter;
        btn.onclick = () => checkAnswer(letter, btn, set);
        container.appendChild(btn);
    });
}

function checkAnswer(letter, button, set) {
    if (!gameActive) return;

    button.disabled = true;
    button.style.opacity = "0.6";

    if (letter === set[currentIndex]) {
        currentIndex++;

        if (currentIndex === set.length) {
            gameActive = false;
            document.getElementById("message").textContent =
                "🎉 Great job! Next round will be different letters!";
            document.getElementById("nextBtn").style.display = "inline-block";
            disableAllButtons();
        }
    } else {
        gameActive = false;
        document.getElementById("message").textContent =
            "❌ Wrong order! Press Start to try again.";
        disableAllButtons();
    }
}

function disableAllButtons() {
    document.querySelectorAll("#letters button").forEach(btn => {
        btn.disabled = true;
    });
}

function resetGame() {
    gameActive = false;
    currentIndex = 0;
    currentSetIndex = 0;
    document.getElementById("letters").innerHTML = "";
    document.getElementById("message").textContent = "";
    document.getElementById("nextBtn").style.display = "none";
}
