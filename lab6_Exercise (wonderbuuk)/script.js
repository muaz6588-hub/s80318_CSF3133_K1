const questions = [
  {
    question: "Which HTML tag is best suited for introductory content or navigation links?",
    options: ["<section>", "<header>", "<aside>", "<footer>"],
    answer: "<header>"
  },
  {
    question: "Which CSS property controls the space inside an element's border?",
    options: ["margin", "gap", "padding", "border-spacing"],
    answer: "padding"
  },
  {
    question: "Which method adds a new item to the end of a JavaScript array?",
    options: ["push()", "pop()", "shift()", "slice()"],
    answer: "push()"
  },
  {
    question: "What does `===` check in JavaScript?",
    options: [
      "Value equality only",
      "Both value and data type equality",
      "Whether a variable is declared",
      "Reference equality only"
    ],
    answer: "Both value and data type equality"
  },
  {
    question: "Which CSS layout model is one-dimensional (row or column)?",
    options: ["Flexbox", "CSS Grid", "Float", "Table"],
    answer: "Flexbox"
  }
];

const TIME_PER_QUESTION = 15;

let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedOption = null;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let answeredCurrent = false;

const questionCounterEl = document.getElementById("question-counter");
const timerEl = document.getElementById("timer");
const questionTextEl = document.getElementById("question-text");
const optionsListEl = document.getElementById("options-list");
const feedbackBoxEl = document.getElementById("feedback-box");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const scoreValueEl = document.getElementById("score-value");

function shuffleQuestions() {
  quizQuestions = [...questions];
  // Fisher-Yates shuffle so every run has a fresh order
  for (let i = quizQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [quizQuestions[i], quizQuestions[j]] = [quizQuestions[j], quizQuestions[i]];
  }
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startTimer() {
  stopTimer();
  timeLeft = TIME_PER_QUESTION;
  timerEl.textContent = `Time: ${timeLeft}s`;

  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time: ${timeLeft}s`;

    if (timeLeft <= 0) {
      stopTimer();
      handleTimeUp();
    }
  }, 1000);
}

function displayQuestion() {
  const current = quizQuestions[currentIndex];
  selectedOption = null;
  answeredCurrent = false;

  questionCounterEl.textContent = `Question ${currentIndex + 1} of ${quizQuestions.length}`;
  questionTextEl.textContent = current.question;
  optionsListEl.innerHTML = "";
  feedbackBoxEl.textContent = "";
  feedbackBoxEl.className = "feedback-box";

  submitBtn.hidden = false;
  submitBtn.disabled = true;
  nextBtn.hidden = true;
  nextBtn.textContent =
    currentIndex === quizQuestions.length - 1 ? "Finish Quiz" : "Next Question";

  current.options.forEach((optionText) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optionText;

    btn.addEventListener("click", () => {
      if (answeredCurrent) return;
      selectedOption = optionText;
      submitBtn.disabled = false;

      document.querySelectorAll(".option-btn").forEach((el) => {
        el.classList.remove("selected");
      });
      btn.classList.add("selected");
    });

    optionsListEl.appendChild(btn);
  });

  startTimer();
}

function updateScoreDisplay() {
  scoreValueEl.textContent = `${score} / ${quizQuestions.length}`;
}

function revealOptions(correctAnswer, chosenAnswer) {
  document.querySelectorAll(".option-btn").forEach((btn) => {
    btn.disabled = true;
    btn.classList.remove("selected");

    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    } else if (chosenAnswer && btn.textContent === chosenAnswer) {
      btn.classList.add("wrong");
    }
  });
}

function handleTimeUp() {
  if (answeredCurrent) return;
  answeredCurrent = true;

  const correctAnswer = quizQuestions[currentIndex].answer;
  revealOptions(correctAnswer, null);

  feedbackBoxEl.textContent = `Time's up! The correct answer was: ${correctAnswer}`;
  feedbackBoxEl.className = "feedback-box wrong";

  submitBtn.hidden = true;
  nextBtn.hidden = false;
}

function checkAnswer() {
  if (answeredCurrent || !selectedOption) return;
  answeredCurrent = true;
  stopTimer();

  const correctAnswer = quizQuestions[currentIndex].answer;
  const isCorrect = selectedOption === correctAnswer;

  if (isCorrect) {
    score++;
    updateScoreDisplay();
    feedbackBoxEl.textContent = "Nice job — that's correct!";
    feedbackBoxEl.className = "feedback-box correct";
  } else {
    feedbackBoxEl.textContent = `Not quite. Correct answer: ${correctAnswer}`;
    feedbackBoxEl.className = "feedback-box wrong";
  }

  revealOptions(correctAnswer, selectedOption);
  submitBtn.hidden = true;
  nextBtn.hidden = false;
}

function showFinalSummary() {
  stopTimer();
  questionCounterEl.textContent = "Quiz Completed";
  timerEl.textContent = "Time: --";
  questionTextEl.textContent = `You scored ${score} out of ${quizQuestions.length}.`;
  optionsListEl.innerHTML = "";
  feedbackBoxEl.textContent =
    score >= Math.ceil(quizQuestions.length * 0.6)
      ? "Solid work! You passed the quiz."
      : "Good practice run — try again to beat your score!";
  feedbackBoxEl.className = "feedback-box";

  submitBtn.hidden = true;
  nextBtn.hidden = true;
  restartBtn.hidden = false;
  updateScoreDisplay();
}

function nextQuestion() {
  updateScoreDisplay();
  currentIndex++;

  if (currentIndex < quizQuestions.length) {
    displayQuestion();
  } else {
    showFinalSummary();
  }
}

function startQuiz() {
  stopTimer();
  score = 0;
  currentIndex = 0;
  restartBtn.hidden = true;
  updateScoreDisplay();
  shuffleQuestions();
  displayQuestion();
}

submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

startQuiz();