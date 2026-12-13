function robotRoute(commands) {
  let r = 0,
    c = 0,
    d = 0,
    steps = [{ r, c, d, label: "Start at A1, facing right" }];
  const dirs = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  for (const cmd of commands.trim().split(/\s+/)) {
    if (cmd === "TURN_RIGHT") d = (d + 1) % 4;
    else if (cmd === "TURN_LEFT") d = (d + 3) % 4;
    else if (cmd === "MOVE") {
      let nr = r + dirs[d][0],
        nc = c + dirs[d][1];
      if (nr < 0 || nr > 4 || nc < 0 || nc > 4) {
        steps.push({
          r,
          c,
          d,
          label: "MOVE would leave the grid. Robot stopped.",
          blocked: true,
        });
        break;
      }
      r = nr;
      c = nc;
    }
    steps.push({
      r,
      c,
      d,
      label: cmd + " - " + String.fromCharCode(65 + r) + (c + 1),
    });
  }
  return steps;
}
function robotLab(root) {
  const panel = el("div", undefined, "lab"),
    status = el("p", "Start: A1, facing right. Target: C4.", "muted"),
    controls = el("div", undefined, "actions");
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 300 300");
  svg.setAttribute("role", "img");
  svg.setAttribute(
    "aria-label",
    "Five by five robot grid, rows A to E, columns 1 to 5, start A1, target C4",
  );
  svg.style.cssText = "width:100%;max-width:340px;display:block";
  function shape(tag, attrs, text) {
    let n = document.createElementNS(ns, tag);
    for (let k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    svg.append(n);
    return n;
  }
  for (let i = 0; i < 5; i++) {
    shape(
      "text",
      { x: 65 + i * 50, y: 25, "text-anchor": "middle", fill: "#17243a" },
      String(i + 1),
    );
    shape(
      "text",
      { x: 20, y: 70 + i * 50, "text-anchor": "middle", fill: "#17243a" },
      String.fromCharCode(65 + i),
    );
    for (let j = 0; j < 5; j++)
      shape("rect", {
        x: 40 + j * 50,
        y: 40 + i * 50,
        width: 50,
        height: 50,
        fill:
          i === 2 && j === 3
            ? "#dcfce7"
            : i === 0 && j === 0
              ? "#dbeafe"
              : "#fff",
        stroke: "#94a3b8",
      });
  }
  shape("path", {
    d: "M207 178 V150 L228 155 L207 164",
    fill: "#16a34a",
    stroke: "#15803d",
    "stroke-width": 2,
  });
  const trail = shape("polyline", {
    fill: "none",
    stroke: "#2563eb",
    "stroke-width": 3,
    "stroke-dasharray": "4 4",
    opacity: 0.65,
  });
  const bot = shape("g", {});
  bot.innerHTML =
    '<rect x="-17" y="-14" width="30" height="28" rx="6" fill="#2563eb"/><circle cx="-7" cy="-5" r="3" fill="white"/><circle cx="3" cy="-5" r="3" fill="white"/><path d="M-8 6 H5" stroke="white" stroke-width="2"/><path d="M14 0 H23 M18 -5 L23 0 L18 5" fill="none" stroke="#2563eb" stroke-width="2.5"/>';
  let steps = robotRoute(""),
    i = 0,
    timer;
  const replay = el("button", "Replay route"),
    next = el("button", "Next step");
  replay.disabled = next.disabled = true;
  function draw() {
    let s = steps[i];
    bot.setAttribute(
      "transform",
      `translate(${65 + s.c * 50} ${65 + s.r * 50}) rotate(${s.d * 90})`,
    );
    trail.setAttribute(
      "points",
      steps
        .slice(0, i + 1)
        .map((p) => `${65 + p.c * 50},${65 + p.r * 50}`)
        .join(" "),
    );
    status.textContent =
      s.label +
      (i === steps.length - 1 && i > 0
        ? s.r === 2 && s.c === 3
          ? " | Target reached!"
          : " | Target not reached."
        : "");
    next.disabled = i >= steps.length - 1;
  }
  function play() {
    clearInterval(timer);
    i = 0;
    draw();
    timer = setInterval(() => {
      if (!panel.isConnected || i >= steps.length - 1) {
        clearInterval(timer);
        return;
      }
      i++;
      draw();
    }, 550);
  }
  replay.onclick = play;
  next.onclick = () => {
    clearInterval(timer);
    if (i < steps.length - 1) i++;
    draw();
  };
  controls.append(replay, next);
  panel.append(svg, status, controls);
  root.append(panel);
  draw();
  return (commands) => {
    steps = robotRoute(commands);
    replay.disabled = false;
    play();
  };
}
