const textDisplay = document.getElementById("textDisplay");
const textarea = document.querySelector("textarea");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const restartBtn = document.querySelector("button");

const paragraphs = [
    "The quick brown fox jumps over the lazy dog. This sentence is often used to test typing speed and accuracy because it contains every letter of the English alphabet.",

    "Learning to type faster can improve productivity and efficiency. Consistent practice helps develop muscle memory and reduces typing errors over time.",

    "JavaScript is one of the most popular programming languages in the world. It allows developers to create interactive and dynamic web applications easily.",

    "Typing tests are a great way to measure your speed and accuracy. Focus on correct keystrokes rather than speed to improve performance gradually."
];

let timeLeft = 60;
let timer = null;
let isRunning = false;
let correctChars = 0;
let totalTyped = 0;

// Load random paragraph
function loadParagraph() {
    const paragraph = paragraphs[Math.floor(Math.random() * paragraphs.length)];
    textDisplay.innerHTML = "";

    paragraph.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        textDisplay.appendChild(span);
    });
}

loadParagraph();

// Start typing
textarea.addEventListener("input", () => {
    if (!isRunning) {
        startTimer();
        isRunning = true;
    }
    checkTyping();
});

// Timer
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = `Time: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            textarea.disabled = true;
            calculateWPM();
        }
    }, 1000);
}

// Check typing
function checkTyping() {
    const chars = textDisplay.querySelectorAll("span");
    const typedChars = textarea.value.split("");

    correctChars = 0;
    totalTyped = typedChars.length;

    chars.forEach((char, index) => {
        if (typedChars[index] == null) {
            char.className = "";
        } else if (typedChars[index] === char.innerText) {
            char.className = "correct";
            correctChars++;
        } else {
            char.className = "incorrect";
        }
    });

    calculateAccuracy();
}

// Accuracy
function calculateAccuracy() {
    const accuracy = totalTyped === 0
        ? 100
        : Math.round((correctChars / totalTyped) * 100);
    accuracyEl.textContent = `Accuracy: ${accuracy}%`;
}

// WPM
function calculateWPM() {
    const words = textarea.value.trim().split(/\s+/).length;
    const timeSpent = (60 - timeLeft) / 60;
    const wpm = timeSpent > 0 ? Math.round(words / timeSpent) : 0;
    wpmEl.textContent = `WPM: ${wpm}`;
}

// Restart
restartBtn.addEventListener("click", () => {
    clearInterval(timer);
    timeLeft = 60;
    isRunning = false;

    textarea.value = "";
    textarea.disabled = false;

    timeEl.textContent = "Time: 60s";
    wpmEl.textContent = "WPM: 0";
    accuracyEl.textContent = "Accuracy: 100%";

    loadParagraph();
});
