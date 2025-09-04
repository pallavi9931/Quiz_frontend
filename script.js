const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Saturn", "Venus"],
    answer: "Mars"
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Shakespeare", "Dickens", "Hemingway", "Tolstoy"],
    answer: "Shakespeare"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "Java", "C", "JavaScript"],
    answer: "JavaScript"
  },

  {
    question:"2+2%2=?",
    options:["3","5","7","9"],
    answer:"3"
  }
];

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result");

let currentIndex = 0;
let score = 0;
let answered = false;

function showQuestion() {
  const currentQ = questions[currentIndex];
  questionEl.textContent = currentQ.question;
  optionBtns.forEach((btn, i) => {
    btn.textContent = currentQ.options[i];
    btn.disabled = false;
    btn.style.backgroundColor = "#e6f0fa";
    btn.style.color = "#185a9d";
  });
  resultBox.textContent = '';
  nextBtn.style.display = "none";
  answered = false;
}

function selectAnswer(e) {
  if (answered) return;
  answered = true;
  const selectedBtn = e.target;
  const answer = selectedBtn.textContent;
  const correctAnswer = questions[currentIndex].answer;

  optionBtns.forEach(btn => btn.disabled = true);

  if (answer === correctAnswer) {
    selectedBtn.style.backgroundColor = "#43cea2";
    selectedBtn.style.color = "#fff";
    score++;
    resultBox.textContent = "Correct!";
  } else {
    selectedBtn.style.backgroundColor = "#ff4d4d";
    selectedBtn.style.color = "#fff";
    resultBox.textContent = `Wrong! Correct answer: ${correctAnswer}`;
  }

  nextBtn.style.display = "inline-block";
}

optionBtns.forEach(btn => {
  btn.addEventListener("click", selectAnswer);
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.textContent = `Quiz Completed! 🎉`;
  document.querySelector(".options").style.display = "none";
  nextBtn.style.display = "none";
  resultBox.innerHTML = `Your score: <strong>${score} / ${questions.length}</strong>`;
}

showQuestion();
