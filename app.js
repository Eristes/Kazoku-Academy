// Builds the page, saves progress and counts points.
const SAVE_NAME = "pyadventure2"; // changing this erases saved points
const TIME_LIMIT = 5000;          // milliseconds before code is stopped

let saved = { done: [], code: {} };
try {
  const stored = JSON.parse(localStorage.getItem(SAVE_NAME));
  if (Array.isArray(stored?.done)) saved.done = stored.done;
  if (stored?.code) saved.code = stored.code;
} catch {}

function save() {
  try { localStorage.setItem(SAVE_NAME, JSON.stringify(saved)); } catch {}
}

const byId = (id) => document.getElementById(id);

function add(tag, text, parent) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

// ---------- Python ----------
let worker;
let pythonReady = false;
let running = null; // what to do when the current run finishes
let timer;

function startPython() {
  pythonReady = false;
  byId("status").textContent = "Getting Python ready…";
  const source = "(" + backgroundWorker.toString() + ")()";
  worker = new Worker(URL.createObjectURL(new Blob([source], { type: "text/javascript" })));
  worker.onerror = () => {
    byId("status").textContent = "Python did not load. Check the internet, then refresh.";
  };
  worker.onmessage = ({ data }) => {
    if (data.ready) {
      pythonReady = true;
      byId("status").textContent = "Ready!";
      return;
    }
    clearTimeout(timer);
    running(data);
    running = null;
  };
}

// ---------- Points (1 per task) ----------
function showScore(lessonNumber) {
  const week = Math.floor(lessonNumber / 2);
  const weekTasks = LESSONS.slice(week * 2, week * 2 + 2)
    .flatMap((lesson) => lesson.tasks.map((task, i) => `${lesson.id}-${i}`));
  const earned = weekTasks.filter((key) => saved.done.includes(key)).length;
  byId("score").textContent = `Week ${week + 1}: ${earned} of ${weekTasks.length} points`;
}

// ---------- One lesson on screen ----------
function showTask(task, key, number, lessonNumber, page) {
  add("h3", `Try it ${number}: ${task.question}`, page);

  const codeBox = add("textarea", "", page);
  codeBox.rows = 6;
  codeBox.maxLength = 2000;
  codeBox.spellcheck = false;
  codeBox.value = saved.code[key] ?? task.startingCode;
  codeBox.setAttribute("aria-label", task.question);
  codeBox.oninput = () => { saved.code[key] = codeBox.value; save(); };

  let typedBox = null;
  if (task.typedAnswers) {
    add("p", "Answers for input, one per line:", page);
    typedBox = add("textarea", task.typedAnswers, page);
    typedBox.rows = 3;
    typedBox.maxLength = 200;
  }

  const runButton = add("button", "Run and check", page);
  const resetButton = add("button", "Start over", page);
  const message = add("p", "", page);
  message.setAttribute("role", "status");
  const output = add("pre", "", page);

  resetButton.onclick = () => {
    codeBox.value = task.startingCode;
    delete saved.code[key];
    save();
    output.textContent = message.textContent = "";
  };

  runButton.onclick = () => {
    if (!pythonReady || running) {
      message.textContent = "One moment, then try again.";
      return;
    }
    message.textContent = "Running…";
    running = (result) => {
      output.textContent = result.output;
      if (result.error) output.textContent += "\nPython found a problem: " + result.error;
      message.textContent = result.passed ? "Great job! +1 point" : "Not yet. " + task.hint;
      if (result.passed && !saved.done.includes(key)) {
        saved.done.push(key);
        save();
        showScore(Number(byId("menu").value));
      }
    };
    worker.postMessage({
      code: codeBox.value,
      typed: typedBox ? typedBox.value : "",
      check: task.check,
    });
    timer = setTimeout(() => {
      worker.terminate();
      running = null;
      message.textContent = "That took too long. Is there a loop that never stops?";
      startPython();
    }, TIME_LIMIT);
  };
}

function showLesson(number) {
  const lesson = LESSONS[number];
  const page = byId("lesson");
  page.textContent = "";

  add("h2", lesson.title, page);
  add("p", lesson.explanation, page).className = "explanation";
  add("h3", "Guess first: what will this print?", page);
  add("pre", lesson.guessCode, page);
  const details = add("details", "", page);
  add("summary", "Show the answer", details);
  add("p", lesson.guessAnswer, details);

  lesson.tasks.forEach((task, i) => {
    showTask(task, `${lesson.id}-${i}`, i + 1, number, page);
  });
  showScore(number);
}

// ---------- Start ----------
let group;
LESSONS.forEach((lesson, i) => {
  if (i % 2 === 0) {
    group = document.createElement("optgroup");
    group.label = `Week ${i / 2 + 1}`;
    byId("menu").append(group);
  }
  add("option", `Week ${Math.floor(i / 2) + 1}, Lesson ${(i % 2) + 1}: ${lesson.menuName}`, group).value = i;
});
byId("menu").onchange = () => showLesson(Number(byId("menu").value));

startPython();
showLesson(0);
