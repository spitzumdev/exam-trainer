const $ = (id) => document.getElementById(id);
bank.forEach((x, i) => (x.id = i));
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem("cs-lab-mcq-v2") || "{}");
} catch {}
let list = [],
  pos = 0,
  selected = "",
  pixels = [],
  locked = false;
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function el(tag, text, cls) {
  let n = document.createElement(tag);
  if (text !== undefined) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function save() {
  try {
    localStorage.setItem("cs-lab-mcq-v2", JSON.stringify(saved));
  } catch {}
}
function stats() {
  let done = list.filter((x) => saved[x.id]).length,
    correct = list.filter((x) => saved[x.id] === "correct").length;
  $("stats").textContent =
    `${done} / ${list.length} reviewed · ${correct} correct · ${bank.length} activities in bank`;
  $("progress").max = list.length || 1;
  $("progress").value = done;
}
function filter(random = false) {
  list = bank.filter(
    (x) =>
      ($("unit").value === "0" || x.u === $("unit").value * 1) &&
      ($("mode").value === "all" || x.k === $("mode").value),
  );
  if (random) shuffle(list);
  pos = 0;
  render();
}
function render() {
  stats();
  let root = $("task");
  root.replaceChildren();
  locked = false;
  selected = "";
  if (!list.length) {
    root.append(
      el("p", "No activities in this selection. Try another unit or mode."),
    );
    return;
  }
  let x = list[pos];
  root.append(
    el(
      "div",
      `UNIT ${x.u} · ${x.k.toUpperCase()} · ${pos + 1} / ${list.length}`,
      "muted",
    ),
    el("h2", x.t),
  );
  if (x.code) root.append(el("pre", x.code));
  if (x.lab) imageLab(root, x);
  let revealAdvanced = x.advanced ? advancedLab(root, x.advanced) : null;
  let runRobot = x.t.startsWith("Robot starts A1") ? robotLab(root) : null;
  shuffle([...x.opts]).forEach((o) => {
    let b = el("button", o, "option");
    b.setAttribute("aria-pressed", "false");
    b.onclick = () => {
      if (locked) return;
      selected = o;
      root.querySelectorAll(".option").forEach((n) => {
        n.classList.toggle("selected", n === b);
        n.setAttribute("aria-pressed", String(n === b));
      });
    };
    root.append(b);
  });
  let actions = el("div", undefined, "actions"),
    feedback = el("div");
  feedback.id = "feedback";
  feedback.setAttribute("aria-live", "polite");
  function button(t, f, cls) {
    let b = el("button", t, cls);
    b.onclick = f;
    actions.append(b);
    return b;
  }
  let norm = (s) => s.trim().replace(/\s+/g, " ");
  let check = button(
    x.ans ? "Check answer" : "Mark reviewed",
    () => {
      if (locked) return;
      let a = selected;
      if (!a.trim()) {
        feedback.textContent = "Select an answer first.";
        return;
      }
      if (!x.ans) {
        saved[x.id] = "reviewed";
        feedback.textContent = "Reviewed. Compare with the teacher solution.";
        feedback.className = "muted";
      } else {
        let ok = norm(a) === norm(x.ans);
        if (x.u < 4 && x.k === "output")
          ok = norm(a).toLowerCase() === norm(x.ans).toLowerCase();
        saved[x.id] = ok ? "correct" : "incorrect";
        feedback.textContent =
          (ok ? "Correct!" : "Not quite. Expected: " + x.ans) + "\n" + x.e;
        feedback.className = ok ? "good" : "bad";
      }
      locked = true;
      check.disabled = true;
      if (runRobot) runRobot(a);
      if (revealAdvanced) revealAdvanced();
      save();
      stats();
    },
    "primary",
  );
  button("Teacher solution", () => {
    if (revealAdvanced) revealAdvanced();
    feedback.textContent = (x.ans ? x.ans + "\n\n" : "") + x.e;
    feedback.className = "muted";
    if (!locked) {
      saved[x.id] = "reviewed";
      save();
      stats();
      locked = true;
      check.disabled = true;
    }
  });
  button("Try again", render);
  button("Previous", () => {
    pos = (pos + list.length - 1) % list.length;
    render();
  });
  button("Next", () => {
    pos = (pos + 1) % list.length;
    render();
  });
  root.append(actions, feedback);
}
$("unit").onchange = () => filter();
$("mode").onchange = () => filter();
$("shuffle").onclick = () => filter(true);
$("reset").onclick = () => {
  if (confirm("Reset all saved progress?")) {
    saved = {};
    save();
    render();
  }
};
filter();
