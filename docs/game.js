const ROUNDS = 5;
const MAX_SCORE = ROUNDS * 100;
const METERS_PER_POINT = 10;
const TIME_LIMIT = 30;
const DEFAULT_SCORE = 5;
const rounds = prompts.slice().sort(() => Math.random() - 0.5).slice(0, ROUNDS);

let shownMeters = 0;
let current = 0;
let total = 0;
let timeLeft = TIME_LIMIT;
let timerId = null;
let answering = true;
let results = [];

const roundEl = document.getElementById("round");
const timerEl = document.getElementById("timer");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const submitBtn = document.getElementById("submitBtn");
const feedbackEl = document.getElementById("feedback");
const gameBox = document.getElementById("game");
const finalBox = document.getElementById("finalBox");
const finalScoreEl = document.getElementById("finalScore");
const depthValueEl = document.getElementById("depthValue");
const remainingEl = document.getElementById("remaining");
const scoreValueEl = document.getElementById("scoreValue");
const meterDepthEl = document.getElementById("meterDepth");
const diverEl = document.getElementById("diver");
const rankNameEl = document.getElementById("rankName");
const barFillEl = document.getElementById("barFill");

function getCreature(score) {
  if (score >= 425) return { img: "krill-gold.svg", name: "전설의 크릴" };
  if (score >= 325) return { img: "rare.svg", name: "희귀 수집가" };
  if (score >= 225) return { img: "deepcut.svg", name: "개성파" };
  if (score >= 125) return { img: "tooclever.svg", name: "무난한 선택" };
  if (score >= 50) return { img: "schooler.svg", name: "대중적인 감각" };
  return { img: "plankton.svg", name: "플랑크톤" };
}

function updateDepth(score) {
  scoreValueEl.textContent = score;

  const creature = getCreature(score);
  diverEl.src = creature.img;
  diverEl.alt = creature.name;
  rankNameEl.textContent = creature.name;
  const ratio = Math.min(score / MAX_SCORE, 1);
  document.documentElement.style.setProperty("--depth", ratio);

  if (!depthValueEl) return;
  const start = shownMeters;
  const target = score * METERS_PER_POINT;
  const startTime = performance.now();
  const duration = 1200;

  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    shownMeters = Math.round(start + (target - start) * eased);
    
    const text = shownMeters.toLocaleString() + "m";
    depthValueEl.textContent = text;
    if (meterDepthEl) meterDepthEl.textContent = text;
    
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function clean(text) {
  return text.replace(/\s+/g, "").toLowerCase();
}

function tierName(score) {
  if (score >= 85) return "매우 희귀";
  if (score >= 60) return "희귀";
  if (score >= 30) return "보통";
  return "흔함";
}

// Levenshtein distance 
function distance(a, b) {
  let previous = [];
  for (let j = 0; j <= b.length; j++) {
    previous[j] = j;
  }
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(
        previous[j] + 1,
        row[j - 1] + 1,
        previous[j - 1] + cost
      );
    }
    previous = row;
  }
  return previous[b.length];
}

function toLetters(text) {
  return text.replace(/\s+/g, "").toLowerCase().normalize("NFD");
}

function allowedEdits(letters) {
  if (letters.length <= 5) return 0;
  if (letters.length <= 9) return 1;
  return 2;
}

function scoreAnswer(input, answers) {
  const typed = clean(input);
  if (typed === "") {
    return { score: 0, label: "답이 없습니다" };
  }

  for (const a of answers) {
    const names = [a.name].concat(a.aliases || []);
    for (const n of names) {
      if (clean(n) === typed) {
        return { score: a.score, label: tierName(a.score) };
      }
    }
  }

  const typedLetters = toLetters(input);
  let best = null;
  let bestDistance = 999;
  let tie = false;
  for (const a of answers) {
    const names = [a.name].concat(a.aliases || []);
    for (const n of names) {
      const target = toLetters(n);
      const d = distance(typedLetters, target);
      if (d <= allowedEdits(target)) {
        if (d < bestDistance) {
          best = a;
          bestDistance = d;
          tie = false;
        } else if (d === bestDistance && a !== best) {
          tie = true;
        }
      }
    }
  }

  if (best && !tie) {
    return {
      score: best.score,
      label: tierName(best.score) + " (" + best.name + "(으)로 인식)"
    };
  }

  return { score: DEFAULT_SCORE, label: "목록에 없는 답 (기본 점수)" };
}

function showPrompt() {
  remainingEl.textContent = "남은 문제 " + (rounds.length - current);
  barFillEl.style.width = "100%";
  gameBox.classList.remove("hot");
  const p = rounds[current];
  answering = true;
  roundEl.textContent = (current + 1) + " / " + rounds.length;
  questionEl.textContent = p.question;
  answerEl.value = "";
  answerEl.disabled = false;
  answerEl.focus();
  feedbackEl.textContent = "";
  submitBtn.textContent = "제출";
  timeLeft = TIME_LIMIT;
  timerEl.textContent = timeLeft + "초";
  timerId = setInterval(tick, 1000);
}

function tick() {
  timeLeft = timeLeft - 1;
  timerEl.textContent = timeLeft + "초";
  barFillEl.style.width = (timeLeft / TIME_LIMIT) * 100 + "%";
  gameBox.classList.toggle("hot", timeLeft <= 5);
  if (timeLeft <= 0) {
    submitAnswer();
  }
}

async function sendAnswer(promptId, answer, index) {
  if (answer.trim() === "") return;
  try {
    const response = await fetch("/api/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ promptId: promptId, answer: answer })
    });
     if (!response.ok) return;
    const data = await response.json();
    results[index].same = data.same;
    results[index].players = data.total;
    if (current === index) {
      feedbackEl.textContent += " · " + data.total + "명 중 " + data.same + "명이 같은 답";
    }
  } catch (error) {
  }
}

function submitAnswer() {
  remainingEl.textContent = "남은 문제 " + (rounds.length - current - 1);
  clearInterval(timerId);
  answering = false;
  answerEl.disabled = true;
  const result = scoreAnswer(answerEl.value, rounds[current].answers);
  results.push({
    question: rounds[current].question,
    answer: answerEl.value.trim(),
    score: result.score,
    label: result.label
  });
  total = total + result.score;
  updateDepth(total);
  feedbackEl.textContent = result.label + " · " + result.score + "점";
  sendAnswer(rounds[current].id, answerEl.value, results.length - 1);
 if (current === rounds.length - 1) {
    submitBtn.textContent = "결과 보기";
  } else {
    submitBtn.textContent = "다음";
  }
}

function nextStep() {
 current = current + 1;
  if (current >= rounds.length) {
    sessionStorage.setItem("rareResults", JSON.stringify({ total: total, results: results }));
    window.location.href = "result.html";
  } else {
    showPrompt();
  }
}

submitBtn.addEventListener("click", function () {
  if (answering) {
    submitAnswer();
  } else {
    nextStep();
  }
});

answerEl.addEventListener("keydown", function (event) {
  if (event.key === "Enter" && !event.isComposing && answering) {
    submitAnswer();
  }
});

showPrompt();
