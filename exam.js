let allQuestions = [];
let currentQuestion = 0;
let answers = {};
let time = 90 * 60;

/* ================= LOAD QUESTIONS ================= */
async function loadQuestions() {
  const files = [
    { file: "questions-math.json", count: 25 },
    { file: "questions-reasoning.json", count: 30 },
    { file: "questions-science.json", count: 25 },
    { file: "questions-gk.json", count: 20 },
  ];

  for (let f of files) {
    const res = await fetch(f.file);
    let data = await res.json();
    data = shuffle(data).slice(0, f.count);
    allQuestions = allQuestions.concat(data);
  }

  createQuestionNumbers();
  showQuestion();
}

/* ================= SHUFFLE ================= */
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

/* ================= SHOW QUESTION ================= */
function showQuestion() {
  const q = allQuestions[currentQuestion];

  const qText = document.getElementById("question-text");
  qText.innerHTML = `${currentQuestion + 1}. ${q.question}`;

  // IMAGE QUESTION SUPPORT
  if (q.image) {
    const img = document.createElement("img");
    img.src = q.image;
    img.style.maxWidth = "300px";
    img.style.display = "block";
    img.style.margin = "10px 0";
    qText.appendChild(img);
  }

  const optDiv = document.getElementById("options");
  optDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;

    if (answers[currentQuestion] === i) {
      btn.classList.add("selected");
    }

    btn.onclick = () => {
      answers[currentQuestion] = i;
      showQuestion();
      updatePalette();
    };

    optDiv.appendChild(btn);
  });

  updatePalette();
}

/* ================= NAVIGATION ================= */
function nextQuestion() {
  if (currentQuestion < allQuestions.length - 1) {
    currentQuestion++;
    showQuestion();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
}

/* ================= QUESTION NUMBERS (RIGHT PANEL) ================= */
function createQuestionNumbers() {
  const div = document.getElementById("question-numbers");
  div.innerHTML = "";

  allQuestions.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.innerText = i + 1;
    btn.onclick = () => {
      currentQuestion = i;
      showQuestion();
    };
    div.appendChild(btn);
  });

  updatePalette();
}

/* ================= UPDATE PALETTE COLORS ================= */
function updatePalette() {
  const buttons = document.querySelectorAll("#question-numbers button");

  buttons.forEach((btn, i) => {
    btn.className = "";

    if (i === currentQuestion) {
      btn.classList.add("active");
    } else if (answers[i] !== undefined) {
      btn.classList.add("answered");
    }
  });
}

/* ================= SUBMIT EXAM ================= */
function submitExam() {
  let score = 0;
  let output = `<h2>RRB Group D CBT Result</h2>`;

  allQuestions.forEach((q, i) => {
    const userIndex = answers[i];
    const userAnswer = userIndex !== undefined ? q.options[userIndex] : null;

    if (userAnswer === q.answer) score++;

    output += `
      <p>
        <b>Q${i + 1}:</b> ${q.question}<br>
        Your Answer:
        <span class="${userAnswer === q.answer ? "correct" : "wrong"}">${
      userAnswer || "Not Answered"
    }</span><br>
        Correct Answer: <b>${q.answer}</b>
      </p>
    `;
  });

  output += `<h3>Total Score: ${score} / ${allQuestions.length}</h3>`;
  document.body.innerHTML = output;
}

/* ================= TIMER ================= */
setInterval(() => {
  if (time <= 0) submitExam();

  time--;
  let m = Math.floor(time / 60);
  let s = time % 60;

  document.getElementById("timer").innerText = `Time Left: ${m}:${
    s < 10 ? "0" + s : s
  }`;
}, 1000);

/* ================= INIT ================= */
loadQuestions();
