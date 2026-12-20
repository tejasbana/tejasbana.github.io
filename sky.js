const viewer = $("#viewer"),
  info = $("#info"),
  work = $("#work");
for (let [name, n] of [
  ["Neural style transfer", 4],
  ["GAN photo editing", 5],
  ["Latent space interpolation", 3],
  ["Gradient-domain fusion", 2],
])
  entries.push(["2023", name, "Carnegie Mellon · 16-726", "", [], null]);
entries.push(
  ["2023–25", "Natural language interface", "Albert Invent"],
  [
    "2020",
    "Movie review classification",
    "GitHub",
    "",
    "",
    "https://github.com/tejasbana/Movie-Review-Classification",
  ],
  [
    "2020",
    "Anime face generation",
    "GitHub",
    "",
    "",
    "https://github.com/tejasbana/ML-Anime_Face_Generation-Using-GANs",
  ],
);
entries[14][1] = "Scheduled and event-driven agents";
entries[13][1] = "Multi-agent system for scientific R&D";
entries.push(["Research", "fMRI to image generation", "Diffusion models"]);
const nodes = [
  [13, 29, 0, "AI for scientists", "Hundreds of tools", [14, 22]],
  [14, 74, 0.36, "Background tasks", "On a schedule or event", [22]],
  [22, 50, 1.38, "fMRI → Image", "Diffusion models", [8, 10]],
  [8, 21, 2.19, "Image → fMRI", "GANs · CMU", [19, 12]],
  [10, 78, 2.25, "Neural signals", "CMU · 18-698", [12, 11]],
  [19, 16, 3.24, "Language to action", "Albert Invent", [12, 9]],
  [12, 50, 3.62, "Property prediction", "Albert Invent", [9, 17]],
  [11, 84, 3.32, "On-device ML", "CMU", [17, 16]],
  [9, 15, 4.58, "Generative vision", "CMU · 16-895", [7, 18]],
  [17, 50, 4.72, "Latent space interpolation", "CMU · 16-726", [18, 15]],
  [16, 85, 4.64, "GAN photo editing", "CMU · 16-726", [15]],
  [7, 17, 5.98, "Photo alignment", "CMU · 16-726", [6]],
  [18, 50, 6.12, "Image fusion", "CMU · 16-726", [6]],
  [15, 83, 5.92, "Style transfer", "CMU · 16-726", [6]],
  [6, 48, 7.29, "Esports highlights", "Sizzle.gg", [3, 5]],
  [3, 23, 8.26, "Floor plan generation", "GANs · Uniworks", [4, 0]],
  [5, 76, 8.65, "Visual similarity", "IIT Bombay", [4, 2]],
  [4, 36, 9.42, "Camouflage patterns", "Computer vision", [0, 1, 2]],
  [0, 15, 10.51, "Colorization", "LOD", [21]],
  [1, 50, 10.87, "Adversarial recovery", "ICML · AML", [21, 20]],
  [2, 85, 10.51, "Keystroke analysis", "Cyberworlds", [20]],
  [21, 29, 12.38, "Face generation", "GANs", []],
  [20, 72, 12.38, "Film reviews", "BERT", []],
];
function markVisit(id) {
  visited.add(id);
  $("#n" + id).classList.add("explored");
  $("#progress").textContent =
    visited.size + " / " + nodes.length + " explored";
}
const trail = $("#trail");
const dates = [
  ["Now", -0.55],
  ["2023 – 25", 1.15],
  ["2022", 6.85],
  ["2021", 7.89],
  ["2020", 11.93],
];
function panel(project) {
  stopTour();
  work.hidden = !project;
  info.hidden = project;
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}
function indexView() {
  panel(false);
  info.innerHTML =
    "<h2>Project index</h2>" +
    nodes
      .map(([id]) => {
        let [date, name, place] = entries[id];
        return (
          '<button class="line" onclick="visit(' +
          id +
          ')"><small>' +
          date +
          "</small><b>" +
          name +
          "</b><span>" +
          place +
          "</span></button>"
        );
      })
      .join("");
}
function visit(id) {
  markVisit(id);
  let target = entries[id][5];
  if (typeof target === "number") {
    go(target);
    return;
  }
  panel(false);
  info.innerHTML =
    '<iframe class="study" title="' +
    entries[id][1] +
    '" src="studies/index.html?embed=1#' +
    id +
    '"></iframe><div class="bar tail">' +
    (target
      ? '<a target="_blank" rel="noopener" href="' +
        target +
        '">' +
        (id < 3 ? "Read publication" : id >= 20 ? "View code" : "Course page") +
        " ↗</a>"
      : "<span></span>") +
    '<button onclick="visit(' +
    nodes[(nodes.findIndex((n) => n[0] === id) + 1) % nodes.length][0] +
    ')">Next project →</button></div>';
}
window.addEventListener("message", (e) => {
  let f = info.querySelector("iframe");
  if (f && e.source === f.contentWindow && [8, 22].includes(e.data?.peer)) {
    visit(e.data.peer);
    return;
  }
  if (f && e.source === f.contentWindow && e.data?.closeStudy) viewer.close();
  if (f && e.source === f.contentWindow && Number.isFinite(e.data?.height))
    f.style.height = Math.min(1900, Math.max(240, e.data.height)) + "px";
});
viewer.addEventListener("click", (e) => {
  if (e.target === viewer) {
    let r = viewer.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      viewer.close();
  }
});
for (const [id, x, t, name, sub] of nodes) {
  trail.insertAdjacentHTML(
    "beforeend",
    '<button id="n' +
      id +
      '" class="sun ' +
      ((dawn ? t < 7 : t > 7) ? "lightstar" : "") +
      '" style="--x:' +
      x +
      "%;--y:calc(var(--step)*" +
      (t + 0.75) +
      ");--phase:-" +
      id * 0.64 +
      's" onclick="visit(' +
      id +
      ')"><span class="flare"></span><b>' +
      name +
      '</b><span class="sub">' +
      sub +
      "</span></button>",
  );
}
for (const [label, t] of dates)
  trail.insertAdjacentHTML(
    "beforeend",
    '<span class="year ' +
      ((dawn ? t < 6.9 : t > 6.9) ? "bright" : "") +
      '" style="top:calc(var(--step)*' +
      (t + 0.75) +
      ')">' +
      label +
      "</span>",
  );
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
function pause(state) {
  paused = state;
  document.body.classList.toggle("still", state);
  let b = $("#motion");
  b.textContent = state ? "▷" : "Ⅱ";
  b.title = state ? "Resume sky animation" : "Pause sky animation";
  b.setAttribute("aria-label", b.title);
}
pause(paused);
$("#motion").onclick = () => pause(!paused);
let seed = 177;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const sky = $("#space"),
  ctx = sky.getContext("2d"),
  clouds = $("#clouds");
const layers = [
  [6, -32, 76, 0.3],
  [10, 56, 82, 0.42],
  [14, -12, 65, 0.67],
  [24, 59, 84, 0.84],
  [30, -39, 92, 0.86],
  [40, 6, 65, 0.62],
  [52, 45, 90, 0.96],
  [59, -24, 80, 0.92],
  [71, 5, 86, 0.85],
  [68, 63, 72, 0.98],
  [77, -31, 100, 0.98],
  [84, 45, 81, 0.93],
];
layers.forEach(([y, x, w, o], i) => {
  let t = 21 + rand() * 17;
  clouds.insertAdjacentHTML(
    "beforeend",
    '<div class="vapor" style="--x:' +
      x +
      "%;--w:" +
      w +
      "%;--y:" +
      y +
      "%;--o:" +
      o +
      ";--dir:" +
      (i % 2 ? 1 : -1) +
      ";--delay:-" +
      t * ((i % 2) + 0.35) +
      "s;--t:" +
      t +
      's"><img src="vapor' +
      (i % 3) +
      '.webp" alt=""></div>',
  );
});
function dust() {
  let ratio = Math.min(devicePixelRatio, 1.5),
    w = sky.clientWidth,
    h = sky.clientHeight;
  sky.width = w * ratio;
  sky.height = h * ratio;
  ctx.scale(ratio, ratio);
  const top = sky.getBoundingClientRect().top;
  const quiet = [
    ...document.querySelectorAll(".copy, .era, .sun b, .sun .sub, header, #about"),
  ].map((el) => el.getBoundingClientRect());
  seed = 318;
  for (let i = 0; i < (w * h) / 1240; i++) {
    let x = rand() * w,
      y = rand() * h,
      k = rand() ** 5,
      r = 0.28 + k * 0.98;
    if (
      quiet.some(
        (b) =>
          x > b.left - 6 &&
          x < b.right + 6 &&
          y > b.top - top - 6 &&
          y < b.bottom - top + 6,
      )
    )
      ctx.globalAlpha = 0.15;
    else ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(218,235,255," + (0.14 + rand() * 0.56) + ")";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (k > 0.99) {
      let g = ctx.createRadialGradient(x, y, 0, x, y, 6);
      g.addColorStop(0, "#a2d3ff85");
      g.addColorStop(1, "#a2d3ff00");
      ctx.fillStyle = g;
      ctx.fillRect(x - 6, y - 6, 12, 12);
    }
  }
}
const route = $("#route");
const lightFlow = prefs.get("flow") !== "slow";
const sunlight = dawn && prefs.get("sun") !== "0";
trail.classList.toggle("classic-sun", prefs.get("sun") === "classic");
trail.classList.toggle("sunlight", sunlight);
function drawRoute() {
  let r = trail.getBoundingClientRect(),
    unit = r.height / 14;
  let paths = "",
    mask = "",
    stars = {};
  for (let [id, x, t] of nodes) {
    stars[id] = [(x * r.width) / 100, (t + 0.75) * unit];
    const b = $("#n" + id + " b").getBoundingClientRect(),
      s = $("#n" + id + " .sub").getBoundingClientRect();
    mask +=
      '<rect x="' +
      (Math.min(b.x, s.x) - r.x - 6) +
      '" y="' +
      (b.top - r.y - 3) +
      '" width="' +
      (Math.max(b.width, s.width) + 12) +
      '" height="' +
      (s.bottom - b.top + 5) +
      '" rx="6" fill="black"/>';
  }
  for (let [id, x, t, name, sub, next] of nodes)
    for (let j of next) {
      let [a, b] = stars[id],
        [c, d] = stars[j];
      let color = (dawn ? t < 7 : t >= 7) ? "#144f84" : "#bcddff";
      let path =
        "M" +
        a +
        " " +
        b +
        " C " +
        (a + (c - a) * 0.16) +
        " " +
        (b + (d - b) * 0.36) +
        " " +
        (c - (c - a) * 0.16) +
        " " +
        (d - (d - b) * 0.36) +
        " " +
        c +
        " " +
        d;
      // Base travel time on screen distance, including nearly horizontal links.
      const distance = Math.hypot(c - a, d - b);
      const seconds = Math.max(3.6, Math.min(7, distance / 55));
      const phase = ((id * 0.618 + j * 0.382) % 1) * seconds;
      const day = dawn ? t < 7 : t >= 7;
      if (sunlight && day) color = "#48789b";
      const ink = day ? "#033565" : "white";
      const pulse = (stroke, width, length, lag, opacity) =>
        `<path class="pulse" d="${path}" fill="none" stroke="${stroke}" stroke-width="${width}" pathLength="100" style="stroke-dasharray:${length} ${100-length};--lag:${lag}px;opacity:${opacity}"/>`;
      const current = sunlight && day
        ? pulse("#fff8cc", 3.6, 18, 17, .27) +
          pulse("#fff1ac", 2.4, 11, 10, .65) +
          pulse("#fffef1", 1.8, 7, 6, 1) +
          pulse("#ffffff", 3.2, .6, 0, 1)
        : lightFlow
        ? pulse(ink, 2, 10, 9, .26) +
          pulse(ink, 2.4, 5, 4, .52) +
          pulse(day ? "#e5faff" : "#97d9ff", 7, .4, 0, .34) +
          pulse(day ? "#125692" : "#ffffff", 3.5, .5, 0, 1)
        : pulse(ink, 2.5, 4, 0, .9);
      paths += `<g class="edge" data-from="n${id}" data-to="n${j}" style="--duration:${seconds}s;--offset:-${phase}s">
        <path d="${path}" stroke="${color}" opacity=".53" stroke-width="1.35" fill="none"/>${current}</g>`;
    }
  route.innerHTML =
    '<defs><mask id="labelspace"><rect width="100%" height="100%" fill="white"/>' +
    mask +
    '</mask></defs><g mask="url(#labelspace)">' +
    paths +
    "</g>";
  dust();
  highlightRoute();
}
function highlightRoute() {
  const active = trail.querySelector(".sun:focus-visible") ||
    (matchMedia("(hover: hover)").matches && trail.querySelector(".sun:hover"));
  trail.classList.toggle("tracking", !!active);
  for(const edge of route.querySelectorAll(".edge")) {
    edge.classList.toggle("linked", !!active && (active.id === edge.dataset.from || active.id === edge.dataset.to));
  }
}
for (const star of trail.querySelectorAll(".sun")) {
  for (const event of ["pointerenter", "pointerleave", "focus", "blur"])
    star.addEventListener(event, () => requestAnimationFrame(highlightRoute));
}
new ResizeObserver(drawRoute).observe(trail);
drawRoute();
const pages = [
  [
    "Albert Invent　 /　 Now",
    "From question<br>to <em>discovery.</em>",
    "I build AI agents for scientific R&D. They use hundreds of tools to search millions of records, run analyses and update experiments in Albert.<span class=focus>My current focus is reinforcement learning. I’m building an RL gym.</span>",
    "Try a research task",
    13,
  ],
  [
    "2023 – 24　 /　 <span class='university'>Carnegie Mellon University</span>",
    "How do we <em>see?</em>",
    "Can an image predict a brain response? Can that response help reconstruct the image? I explored both directions.",
    "Explore fMRI → image",
    22,
  ],
  [
    "2021 – 22　 /　 Computer vision",
    "From rooms<br>to <em>homes.</em>",
    "At Uniworks, I paired two generative models. One drew the floor plan. The other decided where the furniture should go.",
    "Build a floor plan",
    3,
  ],
  [
    "2021　 /　 Research",
    "Three <em>questions.</em>",
    "Can a model infer color, recover an altered image or recognize a typing rhythm while protecting privacy?",
    "Explore colorization",
    0,
  ],
  [
    "2020　 /　 Early work",
    "Learning to <em>generate.</em>",
    "I trained a GAN to generate faces and used BERT, a transformer, to classify reviews. Both taught me how a loss function shapes what a model learns.",
    "See the GAN train",
    21,
  ],
];
let page = -1;
function updateCopy() {
  const r = trail.getBoundingClientRect(),
    t = (innerHeight * 0.48 - r.top) / (r.height / 14) - 0.75;
  const i =
    innerWidth <= 800
      ? 0
      : t < 1.76
        ? 0
        : t < 6.95
          ? 1
          : t < 9.6
            ? 2
            : t < 11.65
              ? 3
              : 4;
  if (page === i) return;
  page = i;
  const [date, title, p, label, id] = pages[i],
    copy = $(".copy");
  copy.classList.toggle("daycopy", dawn ? i < 2 : i >= 2);
  copy.innerHTML =
    "<small>" +
    date +
    "</small><h1>" +
    title +
    "</h1><p>" +
    p +
    '</p><div class="actions"><button class="primary" onclick="visit(' +
    id +
    ')">' +
    label +
    ' ↗</button><button onclick="indexView()">All projects →</button></div>';
  if (!paused)
    copy.animate(
      [
        { opacity: 0.4, transform: "translateY(6px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ],
      { duration: 320 },
    );
}
updateCopy();
addEventListener("scroll", updateCopy, { passive: true });
addEventListener("resize", updateCopy);
document.addEventListener("pointermove", (e) => {
  if (paused || viewer.open || clouds.getBoundingClientRect().top > innerHeight)
    return;
  let x = e.clientX / innerWidth - 0.5,
    y = e.clientY / innerHeight - 0.5;
  for (let [i, el] of [...clouds.children].entries()) {
    el.style.setProperty("--mx", x * (i % 2 ? 38 : -38) + "px");
    el.style.setProperty("--my", y * (i % 3 ? 18 : -21) + "px");
  }
});

let tourFrame = 0,
  previousTime = null,
  position = 0;
function stopTour() {
  cancelAnimationFrame(tourFrame);
  tourFrame = 0;
  previousTime = null;
  $("#tour").textContent = "▷　Play journey";
  $("#tour").setAttribute("aria-pressed", "false");
}
function glide(now) {
  if (previousTime !== null)
    position += Math.min(60, now - previousTime) * 0.056;
  previousTime = now;
  scrollTo(0, position);
  if (position >= document.documentElement.scrollHeight - innerHeight - 1)
    stopTour();
  else tourFrame = requestAnimationFrame(glide);
}
$("#tour").onclick = () => {
  if (tourFrame) {
    stopTour();
    return;
  }
  if (paused) pause(false);
  position =
    scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      ? 0
      : scrollY;
  $("#tour").textContent = "Ⅱ　Pause journey";
  $("#tour").setAttribute("aria-pressed", "true");
  tourFrame = requestAnimationFrame(glide);
};
$("#motion").addEventListener("click", stopTour);
for (const key of ["wheel", "touchmove", "keydown"])
  addEventListener(
    key,
    () => {
      if (tourFrame) stopTour();
    },
    { passive: true },
  );
function deepLink() {
  if (location.hash === "#floor-plan") visit(3);
  if (location.hash === "#work") go(0);
  if (location.hash === "#fmri") visit(22);
  if (location.hash === "#encoding") visit(8);
}
addEventListener("hashchange", deepLink);
deepLink();
viewer.addEventListener("close", () => {
  if (["#fmri", "#encoding", "#work", "#floor-plan"].includes(location.hash))
    history.replaceState(null, "", location.pathname + location.search);
});

if (prefs.has("compare")) {
  const panel = $("#compare");
  panel.hidden = false;
  panel.open = true;
  $("#skypick").value = dawn ? "day" : "night";
  $("#namepick").value = endName ? "end" : "top";
  panel.onchange = () => {
    const url = new URL(location.href);
    url.searchParams.set("sky", $("#skypick").value);
    url.searchParams.set("name", $("#namepick").value);
    url.hash = "";
    sessionStorage.setItem("view-scroll", String(scrollY));
    location.replace(url.href);
  };
  const y = sessionStorage.getItem("view-scroll");
  if (y !== null) {
    sessionStorage.removeItem("view-scroll");
    requestAnimationFrame(() => scrollTo(0, Number(y)));
  }
}
