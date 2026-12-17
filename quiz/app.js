const OPTION_LABELS = ["A", "B", "C", "D"];

const statusScreenEl = document.getElementById("status-screen");
const statusMessageEl = document.getElementById("status-message");
const quizScreenEl = document.getElementById("quiz-screen");
const resultsScreenEl = document.getElementById("results-screen");
const progressTextEl = document.getElementById("progress-text");
const scoreTextEl = document.getElementById("score-text");
const questionEl = document.getElementById("question-text");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

let questions = [];
let currentIndex = 0;
let score = 0;
let hasAnswered = false;

function renderQuestion() {
  const currentQuestion = questions[currentIndex];
  hasAnswered = false;

  progressTextEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  scoreTextEl.textContent = `Score: ${score}`;
  questionEl.textContent = currentQuestion.prompt;

  answersEl.replaceChildren();
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.hidden = true;
  nextBtn.textContent =
    currentIndex === questions.length - 1 ? "See Results" : "Next Question";

  currentQuestion.options.forEach((optionText, index) => {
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

function handleAnswer(selectedIndex) {
  if (hasAnswered) {
    return;
  }
  hasAnswered = true;

  const currentQuestion = questions[currentIndex];
  const buttons = answersEl.querySelectorAll(".answer-btn");
  buttons.forEach((button) => {
    button.disabled = true;
  });

  const correctButton = buttons[currentQuestion.correctIndex];
  correctButton.classList.add("correct");

  const isCorrect = selectedIndex === currentQuestion.correctIndex;
  if (isCorrect) {
    score += 1;
    scoreTextEl.textContent = `Score: ${score}`;
    feedbackEl.textContent = "Correct!";
    feedbackEl.className = "feedback correct";
  } else {
    buttons[selectedIndex].classList.add("incorrect");
    const correctLabel = OPTION_LABELS[currentQuestion.correctIndex];
    const correctOption = currentQuestion.options[currentQuestion.correctIndex];
    feedbackEl.textContent = `Incorrect. The correct answer is ${correctLabel}: ${correctOption}.`;
    feedbackEl.className = "feedback incorrect";
  }

  nextBtn.hidden = false;
}

function showResults() {
  quizScreenEl.hidden = true;
  resultsScreenEl.hidden = false;
  finalScoreEl.textContent = `You scored ${score} out of ${questions.length}.`;
}

function handleNext() {
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  resultsScreenEl.hidden = true;
  quizScreenEl.hidden = false;
  renderQuestion();
}

async function loadQuestions() {
  try {
    const response = await fetch("./questions.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("questions.json must contain a non-empty array.");
    }

    questions = data;
    statusScreenEl.hidden = true;
    quizScreenEl.hidden = false;
    renderQuestion();
  } catch (error) {
    statusMessageEl.textContent =
      "Could not load questions.json. Serve the quiz/ folder over HTTP (for example: python -m http.server) and reload.";
    statusMessageEl.classList.add("error");
  }
}

nextBtn.addEventListener("click", handleNext);
restartBtn.addEventListener("click", restartQuiz);
loadQuestions();
