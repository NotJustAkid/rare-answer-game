const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "docs")));

const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "answers.json");

function loadData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (error) {
    return {};
  }
}

function saveData(data) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function clean(text) {
  return String(text).replace(/\s+/g, "").toLowerCase();
}

app.post("/api/answer", (req, res) => {
  const promptId = Number(req.body.promptId);
  const answer = clean(req.body.answer || "");

  if (
    !Number.isInteger(promptId) || promptId < 1 || promptId > 1000 ||
    answer === "" || answer.length > 50 || answer === "__proto__"
  ) {
    return res.status(400).json({ error: "잘못된 입력입니다" });
  }

  const data = loadData();
  const key = String(promptId);
  if (!data[key]) data[key] = {};
  const counts = data[key];
  const before = Object.prototype.hasOwnProperty.call(counts, answer) ? counts[answer] : 0;
  counts[answer] = before + 1;
  saveData(data);

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const same = counts[answer];
  res.json({ total: total, same: same, percent: Math.round((same / total) * 100) });
});

app.get("/api/stats/:promptId", (req, res) => {
  const data = loadData();
  const counts = data[String(Number(req.params.promptId))] || {};
  const list = Object.entries(counts)
    .map(function (e) { return { answer: e[0], count: e[1] }; })
    .sort(function (a, b) { return b.count - a.count; })
    .slice(0, 20);
  res.json(list);
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
