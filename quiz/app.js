const QUESTION = {
  prompt: "Which planet in our solar system is known as the Red Planet?",
  options: ["Venus", "Mars", "Jupiter", "Saturn"],
  correctIndex: 1,
};

const OPTION_LABELS = ["A", "B", "C", "D"];

const startScreenEl = document.getElementById("start-screen");
const quizScreenEl = document.getElementById("quiz-screen");
const highScoreEl = document.getElementById("high-score");
const startBtn = document.getElementById("start-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const questionEl = document.getElementById("question-text");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");

let highScore = 0;
let hasAnswered = false;

function updateHighScore(score) {
  const normalizedScore = Math.trunc(score);
  if (normalizedScore > highScore) {
    highScore = normalizedScore;
  }
  highScoreEl.textContent = `High Score: ${highScore}`;
}

function renderQuiz() {
  questionEl.textContent = QUESTION.prompt;
  answersEl.replaceChildren();
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  playAgainBtn.hidden = true;
  hasAnswered = false;

  QUESTION.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";
    button.dataset.index = String(index);

    const label = document.createElement("span");
    label.className = "option-label";
    label.textContent = OPTION_LABELS[index];

    const text = document.createElement("span");
    text.className = "option-text";
    text.textContent = optionText;

    button.append(label, text);
    button.addEventListener("click", () => handleAnswer(index));
    answersEl.appendChild(button);
  });
}

function startQuiz() {
  startScreenEl.hidden = true;
  quizScreenEl.hidden = false;
  renderQuiz();
}

function showStartScreen() {
  quizScreenEl.hidden = true;
  startScreenEl.hidden = false;
}

function handleAnswer(selectedIndex) {
  if (hasAnswered) {
    return;
  }
  hasAnswered = true;

  const buttons = answersEl.querySelectorAll(".answer-btn");
  buttons.forEach((button) => {
    button.disabled = true;
  });

  const correctButton = buttons[QUESTION.correctIndex];
  correctButton.classList.add("correct");

  const isCorrect = selectedIndex === QUESTION.correctIndex;
  const score = isCorrect ? 1 : 0;
  updateHighScore(score);

  if (isCorrect) {
    feedbackEl.textContent = "Correct!";
    feedbackEl.className = "feedback correct";
  } else {
    buttons[selectedIndex].classList.add("incorrect");
    const correctLabel = OPTION_LABELS[QUESTION.correctIndex];
    const correctOption = QUESTION.options[QUESTION.correctIndex];
    feedbackEl.textContent = `Incorrect. The correct answer is ${correctLabel}: ${correctOption}.`;
    feedbackEl.className = "feedback incorrect";
  }

  playAgainBtn.hidden = false;
}

startBtn.addEventListener("click", startQuiz);
playAgainBtn.addEventListener("click", showStartScreen);
updateHighScore(0);
