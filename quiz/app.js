const OPTION_LABELS = ["A", "B", "C", "D"];
const DIFFICULTY_ORDER = ["easy", "medium", "hard"];
const QUESTIONS_PER_TIER = 5;
const POINTS_BY_DIFFICULTY = {
  easy: 1,
  medium: 2,
  hard: 3,
};
const DEFAULT_POINTS = 1;

const quizCardEl = document.querySelector(".quiz-card");
const statusScreenEl = document.getElementById("status-screen");
const statusMessageEl = document.getElementById("status-message");
const categoryScreenEl = document.getElementById("category-screen");
const categoryListEl = document.getElementById("category-list");
const quizScreenEl = document.getElementById("quiz-screen");
const resultsScreenEl = document.getElementById("results-screen");
const progressTextEl = document.getElementById("progress-text");
const difficultyBadgeEl = document.getElementById("difficulty-badge");
const scoreTextEl = document.getElementById("score-text");
const questionEl = document.getElementById("question-text");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const resultsTitleEl = document.getElementById("results-title");
const finalScoreEl = document.getElementById("final-score");
const categoryBestEl = document.getElementById("category-best");
const restartBtn = document.getElementById("restart-btn");
const categoriesBtn = document.getElementById("categories-btn");

let categoriesData = {};
const categoryScores = {};
let activeCategory = "";
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let hasAnswered = false;

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getPointsForQuestion(question) {
  const difficulty =
    typeof question?.difficulty === "string"
      ? question.difficulty.toLowerCase()
      : "";
  return POINTS_BY_DIFFICULTY[difficulty] ?? DEFAULT_POINTS;
}

function getMaxPossibleScore(questionList) {
  return questionList.reduce((sum, question) => sum + getPointsForQuestion(question), 0);
}

function formatDifficultyLabel(question) {
  const points = getPointsForQuestion(question);
  const unit = points === 1 ? "pt" : "pts";
  const raw =
    typeof question?.difficulty === "string"
      ? question.difficulty.toLowerCase()
      : "";
  const label = POINTS_BY_DIFFICULTY[raw]
    ? raw.charAt(0).toUpperCase() + raw.slice(1)
    : "Standard";
  return `${label} · ${points} ${unit}`;
}

function selectQuestionsForCategory(pool) {
  return DIFFICULTY_ORDER.flatMap((tier) => {
    const tierQuestions = pool.filter((question) => question.difficulty === tier);
    return shuffle(tierQuestions).slice(0, QUESTIONS_PER_TIER);
  });
}

function formatCategoryScore(categoryName) {
  const record = categoryScores[categoryName];
  if (!record) {
    return "Not played";
  }
  return `Best: ${record.best}/${record.total}`;
}

function renderCategories() {
  categoryListEl.replaceChildren();

  Object.keys(categoriesData).forEach((categoryName) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-btn";
    button.dataset.category = categoryName.toLowerCase();

    const nameEl = document.createElement("span");
    nameEl.className = "category-name";
    nameEl.textContent = categoryName;

    const scoreEl = document.createElement("span");
    scoreEl.className = "category-score";
    scoreEl.textContent = formatCategoryScore(categoryName);

    button.append(nameEl, scoreEl);
    button.addEventListener("click", () => startCategory(categoryName));
    categoryListEl.appendChild(button);
  });
}

function startCategory(categoryName) {
  const pool = categoriesData[categoryName] || [];
  activeCategory = categoryName;
  activeQuestions = selectQuestionsForCategory(pool);
  currentIndex = 0;
  score = 0;

  quizCardEl.dataset.category = categoryName.toLowerCase();
  categoryScreenEl.hidden = true;
  resultsScreenEl.hidden = true;
  quizScreenEl.hidden = false;
  renderQuestion();
}

function renderQuestion() {
  const currentQuestion = activeQuestions[currentIndex];
  hasAnswered = false;

  progressTextEl.textContent = `${activeCategory} · Question ${currentIndex + 1} of ${activeQuestions.length}`;
  difficultyBadgeEl.textContent = formatDifficultyLabel(currentQuestion);
  const difficultyTier =
    typeof currentQuestion.difficulty === "string"
      ? currentQuestion.difficulty.toLowerCase()
      : "";
  difficultyBadgeEl.className = POINTS_BY_DIFFICULTY[difficultyTier]
    ? `difficulty-badge ${difficultyTier}`
    : "difficulty-badge";
  scoreTextEl.textContent = `Score: ${score}`;
  questionEl.textContent = currentQuestion.prompt;

  answersEl.replaceChildren();
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.hidden = true;
  nextBtn.textContent =
    currentIndex === activeQuestions.length - 1 ? "See Results" : "Next Question";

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

  const currentQuestion = activeQuestions[currentIndex];
  const buttons = answersEl.querySelectorAll(".answer-btn");
  buttons.forEach((button) => {
    button.disabled = true;
  });

  const correctButton = buttons[currentQuestion.correctIndex];
  correctButton.classList.add("correct");

  const isCorrect = selectedIndex === currentQuestion.correctIndex;
  if (isCorrect) {
    const points = getPointsForQuestion(currentQuestion);
    score += points;
    scoreTextEl.textContent = `Score: ${score}`;
    feedbackEl.textContent = `Correct! +${points} ${points === 1 ? "pt" : "pts"}`;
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
  const maxScore = getMaxPossibleScore(activeQuestions);
  const previousBest = categoryScores[activeCategory]?.best ?? 0;
  const best = Math.max(previousBest, score);
  categoryScores[activeCategory] = {
    best,
    last: score,
    total: maxScore,
  };

  quizScreenEl.hidden = true;
  resultsScreenEl.hidden = false;
  resultsTitleEl.textContent = `${activeCategory} Results`;
  finalScoreEl.textContent = `You scored ${score} out of ${maxScore} points.`;
  categoryBestEl.textContent = `Best score for ${activeCategory}: ${best} / ${maxScore}`;
}

function handleNext() {
  if (currentIndex < activeQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
}

function showCategories() {
  delete quizCardEl.dataset.category;
  resultsScreenEl.hidden = true;
  quizScreenEl.hidden = true;
  renderCategories();
  categoryScreenEl.hidden = false;
}

async function loadQuestions() {
  try {
    const response = await fetch("./questions.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const categoryNames = Object.keys(data);
    if (!data || typeof data !== "object" || Array.isArray(data) || categoryNames.length === 0) {
      throw new Error("questions.json must be an object keyed by category name.");
    }

    categoriesData = data;
    statusScreenEl.hidden = true;
    renderCategories();
    categoryScreenEl.hidden = false;
  } catch (error) {
    statusMessageEl.textContent =
      "Could not load questions.json. Serve the quiz/ folder over HTTP (for example: python -m http.server) and reload.";
    statusMessageEl.classList.add("error");
  }
}

nextBtn.addEventListener("click", handleNext);
restartBtn.addEventListener("click", () => startCategory(activeCategory));
categoriesBtn.addEventListener("click", showCategories);
loadQuestions();
