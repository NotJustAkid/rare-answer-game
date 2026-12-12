function gameCreature(average) {
  if (average >= 85) return { img: "krill-gold.svg", name: "전설의 크릴" };
  if (average >= 65) return { img: "rare.svg", name: "희귀 수집가" };
  if (average >= 45) return { img: "deepcut.svg", name: "개성파" };
  if (average >= 25) return { img: "tooclever.svg", name: "무난한 선택" };
  if (average >= 10) return { img: "schooler.svg", name: "대중적인 감각" };
  return { img: "plankton.svg", name: "플랑크톤" };
}

let data = null;
try {
  data = JSON.parse(sessionStorage.getItem("rareResults"));
} catch (error) {
  data = null;
}

const summaryEl = document.getElementById("summary");
const emptyEl = document.getElementById("empty");

if (!data || !data.results || data.results.length === 0) {
  emptyEl.hidden = false;
} else {
  summaryEl.hidden = false;

  const average = Math.round(data.total / data.results.length);
  document.getElementById("totalScore").textContent = data.total;
  const maxScore = data.results.length * 100;
  const finalDepth = Math.min(data.total / maxScore, 1);
  const depthValueEl = document.getElementById("depthValue");
  if (depthValueEl) {
    depthValueEl.textContent = (data.total * 10).toLocaleString() + "m";
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--depth", finalDepth);
    });
  });
  const creature = gameCreature(data.total / data.results.length);
  document.getElementById("gameTier").textContent = creature.name;
  const spriteEl = document.getElementById("resultSprite");
  if (spriteEl) {
    spriteEl.src = creature.img;
    spriteEl.alt = creature.name;
  }
  document.getElementById("averageText").textContent =
    data.results.length + "문제 평균 " + average + "점";

  const list = document.getElementById("answerList");
  for (const r of data.results) {
    const li = document.createElement("li");

    const q = document.createElement("div");
    q.className = "q";
    q.textContent = r.question;

    const a = document.createElement("div");
    a.className = "a";
    a.textContent = (r.answer === "" ? "(답 없음)" : r.answer) + " · " + r.score + "점";

    const l = document.createElement("div");
    l.className = "l";
    l.textContent = r.label;
        if (r.players) {
      l.textContent += " · " + r.players + "명 중 " + r.same + "명이 같은 답";
    }

    li.appendChild(q);
    li.appendChild(a);
    li.appendChild(l);
    list.appendChild(li);
  }
}
