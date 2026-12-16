const QUESTION = {
  prompt: "Which planet in our solar system is known as the Red Planet?",
  options: ["Venus", "Mars", "Jupiter", "Saturn"],
  correctIndex: 1,
};

const OPTION_LABELS = ["A", "B", "C", "D"];

const questionEl = document.getElementById("question-text");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");

let hasAnswered = false;

function renderQuiz() {
  questionEl.textContent = QUESTION.prompt;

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
}

renderQuiz();
