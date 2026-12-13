function imageLab(root, x) {
  const wrap = el("div", undefined, "lab");
  root.append(wrap);
  const label = (t) => {
    let n = el("p", t, "muted");
    wrap.append(n);
    return n;
  };
  const btn = (t, f) => {
    let n = el("button", t);
    n.onclick = f;
    wrap.append(n);
    return n;
  };
  const canvas = (w, h) => {
    let c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    c.setAttribute("aria-label", "Image demonstration");
    wrap.append(c);
    return c;
  };
  const source = document.createElement("canvas");
  source.width = 480;
  source.height = 320;
  let ctx = source.getContext("2d");
  let grad = ctx.createLinearGradient(0, 0, 0, 320);
  grad.addColorStop(0, "#73bce7");
  grad.addColorStop(1, "#f8dca0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 480, 320);
  ctx.fillStyle = "#ffe27a";
  ctx.beginPath();
  ctx.arc(370, 65, 34, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = ["#8096a5", "#597b83", "#375d58"][i];
    ctx.beginPath();
    ctx.moveTo(0, 260);
    ctx.lineTo(100 + i * 70, 65 + i * 35);
    ctx.lineTo(300 + i * 45, 240);
    ctx.lineTo(480, 150 + i * 35);
    ctx.lineTo(480, 320);
    ctx.lineTo(0, 320);
    ctx.fill();
  }
  for (let i = 0; i < 150; i++) {
    let a = (i * 73) % 480,
      b = 245 + ((i * 37) % 75);
    ctx.fillStyle = i % 2 ? "#b5c77a" : "#254e3e";
    ctx.fillRect(a, b, 2 + (i % 4), 5 + (i % 9));
  }
  if (x.lab === "pixels") {
    let initial =
        "0000000001100110111111111111111101111110001111000001100000000000"
          .split("")
          .map(Number),
      p = [...initial];
    let grid = el("div", undefined, "pixelgrid");
    wrap.append(grid);
    let info = label("");
    function draw() {
      grid.replaceChildren();
      p.forEach((v, i) => {
        let b = el("button", "", v ? "black" : "white");
        b.setAttribute(
          "aria-label",
          `Pixel ${i + 1}: ${v ? "black" : "white"}`,
        );
        b.onclick = () => {
          p[i] = 1 - p[i];
          draw();
        };
        grid.append(b);
      });
      info.textContent = `64 pixels | ${p.filter(Boolean).length} black | ${p.filter((v) => !v).length} white`;
    }
    btn("Clear", () => {
      p.fill(0);
      draw();
    });
    btn("Invert", () => {
      p = p.map((v) => 1 - v);
      draw();
    });
    btn("Reset", () => {
      p = [...initial];
      draw();
    });
    draw();
  }
  if (x.lab === "resolution") {
    let c = canvas(16, 16);
    c.className = "pixelated";
    let info = label("");
    function draw(n) {
      c.width = n;
      c.height = n;
      c.getContext("2d").drawImage(source, 0, 0, n, n);
      info.textContent = `${n} × ${n} = ${n * n} pixels`;
    }
    [8, 16, 32].forEach((n) => btn(`${n} × ${n}`, () => draw(n)));
    draw(16);
  }
  if (x.lab === "depth") {
    let c = canvas(256, 100),
      info = label("");
    function draw(n) {
      let g = c.getContext("2d");
      for (let i = 0; i < 256; i++) {
        let v = Math.round((Math.round((i / 255) * (n - 1)) * 255) / (n - 1));
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(i, 0, 1, 100);
      }
      info.textContent = `${n} available grayscale shades`;
    }
    [2, 4, 16, 256].forEach((n) => btn(`${n} shades`, () => draw(n)));
    draw(4);
  }
  if (x.lab === "compression") {
    let pair = el("div", undefined, "labpair");
    wrap.append(pair);
    let original = new Image(),
      compressed = new Image();
    original.alt = "Original landscape illustration";
    compressed.alt = "JPEG compressed landscape";
    let png = source.toDataURL("image/png");
    original.src = png;
    for (let [name, img] of [
      ["Original PNG", original],
      ["JPEG result", compressed],
    ]) {
      let col = el("div");
      col.append(el("strong", name), img);
      pair.append(col);
    }
    let slider = document.createElement("input");
    slider.type = "range";
    slider.min = 5;
    slider.max = 100;
    slider.value = 75;
    slider.setAttribute("aria-label", "JPEG quality");
    wrap.append(slider);
    let info = label("");
    function bytes(url) {
      return atob(url.split(",")[1]).length;
    }
    function draw() {
      let jpg = source.toDataURL("image/jpeg", Number(slider.value) / 100);
      compressed.src = jpg;
      info.textContent = `JPEG quality setting: ${slider.value}% | PNG: ${bytes(png).toLocaleString()} bytes | JPEG: ${bytes(jpg).toLocaleString()} bytes`;
    }
    slider.oninput = draw;
    draw();
    label(
      "Both images have the same dimensions. PNG is lossless; JPEG is lossy. Actual sizes depend on image content and browser encoder.",
    );
  }
  if (x.lab === "metadata") {
    let c = canvas(480, 320);
    c.getContext("2d").drawImage(source, 0, 0);
    let info = label("");
    function draw(type) {
      let url = source.toDataURL(type, 0.75);
      info.textContent = `Width: 480 px | Height: 320 px | Format: ${type.split("/")[1].toUpperCase()} | Encoded size: ${atob(url.split(",")[1]).length.toLocaleString()} bytes`;
    }
    btn("PNG metadata", () => draw("image/png"));
    btn("JPEG metadata", () => draw("image/jpeg"));
    draw("image/png");
  }
}
