const $ = (q) => document.querySelector(q),
  main = $("#play"),
  visited = new Set();
let current = 0,
  scene = 1,
  stage = 3;
const stories = [
  [
    "Multi-agent research system",
    "Albert Invent · 2023–present",
    "How does a scientist find the right batch?",
    "I built a multi-agent system with hundreds of tools. It reads spreadsheets and reports, queries structured data and takes actions in Albert.",
  ],
  [
    "Fieldwork",
    "CMU coursework · 16-726 · 2023",
    "Why do old photos have colored edges?",
    "Early photographers captured colors separately. I aligned the exposures to reconstruct one image.",
  ],
  [
    "Clothing similarity",
    "IIT Bombay · 2021–22",
    "Can you find the same pattern in a different color?",
    "I trained a Siamese network to find visual matches across 100,000 clothing images.",
  ],
  [
    "Floor plan generation",
    "Uniworks Designs · 2021",
    "Can an empty floor plan become a furnished home?",
    "I paired House-GAN with ArchiGAN so architects could compare furnished layouts early in the design process.",
  ],
  [
    "Scheduled and event-driven agents",
    "Albert Invent · Current",
    "Can the lab keep working overnight?",
    "I built agents that run in the background. A new result or a scheduled check can trigger an analysis and an update to Albert.",
  ],
];
function complete() {
  markVisit([13, 7, 5, 3, 14][current]);
}
function show(i) {
  resetJob();
  sourceStep = chosenSource = 0;
  current = i;
  const id = [13, 7, 5, 3, 14][i];
  markVisit(id);
  $("#contextNote").innerHTML = renderTechnical(id);
  let [, place, q, p] = stories[i];
  $("#story").innerHTML =
    "<div><small>" + place + "</small><h2>" + q + "</h2></div><p>" + p + "</p>";
  main.className = [
    "workflow research",
    "field",
    "studio",
    "house",
    "workflow",
  ][i];
  [lab, field, studio, habitat, agent][i]();
  const next = nodes[(nodes.findIndex((n) => n[0] === id) + 1) % nodes.length];
  $("#next").textContent = "Next · " + next[3] + " →";
  $("#next").onclick = () => visit(next[0]);
}
function go(i) {
  panel(true);
  show(i);
}
function filterLabNote() {
  let el = $("#note");
  if (el) {
    el.remove();
    return;
  }
  main.insertAdjacentHTML(
    "beforeend",
    '<p id="note">I used triplet loss to bring similar items closer in the model’s representation and push dissimilar ones apart. This game isolates pattern as a single cue. The model learned from whole images.</p>',
  );
}
function habitat() {
  main.innerHTML =
    '<div id="room"></div><div class="controls"><small id="unit"></small><h3>Build an apartment</h3><p>House-GAN lays out the rooms. ArchiGAN places furniture. Clear the plan to try both stages.</p><div class="actions"><button class="btn" id="phase" onclick="stage=stage%3+1;draw()"></button><button class="primary" onclick="scene=scene%3+1;draw()">New layout ↻</button></div><small id="status" aria-live="polite"></small></div>';
  draw();
}
let sourceStep = 0,
  chosenSource = 0,
  query = 0;
const evidence = [
  [
    "Excel",
    "Trial log · Sheet 2, row 14",
    "B14 scored 84 for flexibility.",
    "B17 scored 92 for gloss.",
  ],
  [
    "Report",
    "Lab notes · Page 3",
    "B14 stayed clear after curing.",
    "B17 passed the water test.",
  ],
  [
    "Albert",
    "Batch records · Verified",
    "B14 is available for testing.",
    "B17 is available for testing.",
  ],
];
function lab() {
  const name = query ? "B17" : "B14",
    prop = query ? "gloss" : "flexibility";
  main.innerHTML = `<div class="request"><small>01 / Ask a question</small>
 <h3>${query ? "Which waterproof batch has a gloss score above 90?" : "Which clear batch has a flexibility score above 80?"}</h3>
 <div class="filters">${["Clear & flexible", "Glossy & waterproof"].map((s, i) => `<button aria-pressed="${i === query}" onclick="query=${i};sourceStep=chosenSource=0;lab()">${s}</button>`).join("")}</div>
 <button class="primary" onclick="sourceStep=(sourceStep+1)%3;lab()">${["Search across sources →", "Save to shortlist →", "Try again ↺"][sourceStep]}</button></div>
 <div class="receipt"><small>02 / ${sourceStep ? "Inspect the evidence" : "Connected sources"}</small>
 <div class="sources">${evidence.map(([type, loc], i) => `<button aria-pressed="${chosenSource === i}" onclick="chosenSource=${i};lab()"><span>${["▦", "▤", "◈"][i]}</span>${type}</button>`).join("")}</div>
 <div class="excerpt"><strong>${evidence[chosenSource][1]}</strong><p>${sourceStep ? evidence[chosenSource][2 + query] : ["Read worksheet rows and column headings.", "Extract observations from unstructured text.", "Look up structured batch records."][chosenSource]}</p></div>
 <div class="verdict" aria-live="polite">${sourceStep === 0 ? "Select a source to see what it adds." : sourceStep === 1 ? "Match found · " + name + " meets both requirements." : "✓ " + name + " added to the simulated Albert shortlist."}</div></div>`;
}
let trigger = 0,
  jobStep = 0,
  result = 0,
  jobTimer = null;
function resetJob() {
  clearTimeout(jobTimer);
  jobStep = 0;
}
function runJob() {
  resetJob();
  jobStep = 1;
  agent();
  function advance() {
    if (current !== 4 || !viewer.open || !jobStep) {
      resetJob();
      return;
    }
    jobStep++;
    agent();
    if (jobStep < 5) jobTimer = setTimeout(advance, 700);
  }
  jobTimer = setTimeout(advance, 700);
}
function agent() {
  const active = jobStep > 0 && jobStep < 5,
    n = result ? 76 : 84,
    report = result
      ? "Below target · Review requested"
      : "Above target · Test passed";
  const steps = [
    [
      trigger ? "09:00 · Scheduled check" : "New result received",
      trigger
        ? "Read the latest batch at 9 AM."
        : "Start as soon as a result is posted.",
    ],
    ["Fetch the record", "Batch B14 · Flexibility " + n],
    ["Analyze in sandbox", n + " − 80 = " + (n - 80) + " points"],
    ["Update Albert", report],
  ];
  main.innerHTML = `<div class="request"><small>Batch B14　 /　 Target 80</small><h3>Check the latest result</h3><p>When should the agent run?</p><div class="filters">${["On arrival", "Daily at 9 AM"].map((s, i) => `<button aria-pressed="${trigger === i}" onclick="resetJob();trigger=${i};agent()">${s}</button>`).join("")}</div><div class="filters">${["Score 84", "Score 76"].map((s, i) => `<button aria-pressed="${result === i}" onclick="resetJob();result=${i};agent()">${s}</button>`).join("")}</div><button class="primary" onclick="runJob()" ${active ? "disabled" : ""}>${active ? "Running…" : trigger ? "Simulate 9 AM →" : "Post result →"}</button></div>
 <div class="receipt"><small>Background activity</small><ol aria-live="polite">${steps.map(([s, d], i) => `<li class="${jobStep > i ? "lit" : ""}">${jobStep > i + 1 ? "✓ " : ""}${s}<div>${jobStep > i ? d : "Waiting"}</div></li>`).join("")}</ol><div class="verdict">${jobStep === 5 ? "✓ Saved to the simulated batch record." : active ? "The agent is working in the background." : "Ready for " + (trigger ? "the next scheduled check." : "a new result.")}</div></div>`;
}
let set = 0,
  picks = [],
  patterns = [
    [0, 1, 2, 0, 0],
    [2, 2, 1, 2, 0],
    [1, 0, 1, 2, 1],
  ],
  colors = [
    ["#5937b5", "#f7bdff"],
    ["#b9d972", "#233933"],
    ["#f3a341", "#5c1835"],
    ["#154ca1", "#e5eafa"],
    ["#eb6145", "#361739"],
  ];
function shirt(i) {
  let [c, d] = colors[(i + set) % 5],
    t = patterns[set][i],
    shape = [
      "M69 18Q100 35 131 18L166 31L194 84L161 101L148 81V181Q100 188 52 181V81L39 101L6 84L34 31Z",
      "M69 18Q100 36 131 18L152 24Q132 87 151 91L159 172Q100 191 41 172L49 91Q68 87 48 24Z",
      "M69 18Q100 33 131 18L166 32L197 155L172 164L149 86L146 184H54L51 86L28 164L3 155L34 32Z",
      "M69 18Q100 35 131 18L174 39L194 79L158 93L147 75L155 151H45L53 75L42 93L6 79L26 39Z",
      "M69 18Q100 35 131 18L158 32L190 100L164 115L143 87Q136 116 161 182Q100 198 39 182Q64 116 57 87L36 115L10 100L42 32Z",
    ][i],
    pat = [
      '<path d="M0 6L28 30L56 6" fill="none" stroke="' +
        d +
        '" stroke-width="12"/>',
      '<circle cx="12" cy="12" r="8" fill="' + d + '"/>',
      '<path d="M0 9H56" stroke="' + d + '" stroke-width="12"/>',
    ][t];
  return (
    '<svg viewBox="0 0 200 205" aria-hidden="true"><defs><pattern id="p' +
    i +
    '" width="' +
    (t === 1 ? 25 : 56) +
    '" height="' +
    (t === 1 ? 25 : 28) +
    '" patternUnits="userSpaceOnUse">' +
    pat +
    '</pattern><linearGradient id="s' +
    i +
    '"><stop stop-opacity=".23"/><stop offset=".3" stop-opacity="0"/><stop offset=".72" stop-color="white" stop-opacity=".12"/><stop offset="1" stop-opacity=".25"/></linearGradient></defs><path d="' +
    shape +
    '" fill="' +
    c +
    '"/><path d="' +
    shape +
    '" fill="url(#p' +
    i +
    ')"/><path d="' +
    shape +
    '" fill="url(#s' +
    i +
    ')"/><path d="M69 18Q100 38 131 18Q100 75 69 18" fill="#201923" stroke="' +
    d +
    '" stroke-width="6"/><circle cx="126" cy="65" r="12" fill="' +
    c +
    '" stroke="' +
    d +
    '" stroke-width="2"/><path d="M120 62h12m-6 0v9" stroke="' +
    d +
    '" stroke-width="3"/></svg>'
  );
}
function studio() {
  main.innerHTML =
    '<div class="bar gamebar"><strong>Pick two that match the reference pattern.</strong><div class="tiny">Mock collection　/　0' +
    (set + 1) +
    ' of 03</div></div><div class="rack">' +
    patterns[set]
      .map((_, i) =>
        i
          ? '<button class="shirt" onclick="choose(' +
            i +
            ')"><span class="tiny">' +
            "ABCD"[i - 1] +
            "<span></span></span>" +
            shirt(i) +
            "</button>"
          : '<div class="shirt"><span class="tiny">Reference</span>' +
            shirt(i) +
            "</div>",
      )
      .join("") +
    '</div><div class="bar under"><div class="feedback" aria-live="polite"></div><button class="primary" id="advance"></button></div>';
  choose(0);
}
function choose(i) {
  if (i) {
    if (picks.includes(i)) picks = picks.filter((j) => j !== i);
    else {
      if (picks.length === 2) picks.shift();
      picks.push(i);
    }
  }
  document.querySelectorAll("button.shirt").forEach((b, j) => {
    let on = picks.includes(j + 1);
    b.classList.toggle("sel", on);
    b.setAttribute("aria-pressed", on);
    b.querySelector(".tiny span").textContent = on ? "✓" : "";
  });
  let hits = picks.filter((j) => patterns[set][j] === patterns[set][0]).length,
    win = hits === 2;
  if (win) complete(4);
  $(".feedback").textContent = win
    ? "✓ Both match. You grouped them by pattern across different colors."
    : picks.length === 2
      ? hits + " of 2 match. Tap a shirt to swap it."
      : picks.length + " / 2 selected · Ignore color.";
  $("#advance").textContent = win ? "Next set →" : "Technical notes ↓";
  $("#advance").onclick = () => {
    if (win) {
      set = (set + 1) % 3;
      picks = [];
      studio();
    } else {
      const d = $("#contextNote details");
      d.open = true;
      d.querySelector("summary").focus();
      d.scrollIntoView({ block: "nearest" });
    }
  };
}
let frame = 0,
  delta = 5;
function printScene() {
  let seed = 89 + frame * 53,
    r = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    s =
      '<circle cx="' +
      [765, 390, 565][frame] +
      '" cy="136" r="86" fill="#fff"/>';
  for (let i = 0; i < 4; i++) {
    let pts = [],
      y = 0;
    for (let x = -100; x <= 1300; x += 5) {
      y = y * 0.89 + (r() - 0.5) * 13;
      let h =
        182 +
        52 * i +
        Math.sin(x / 93 + i + frame) * 40 +
        Math.sin(x / 39 + frame + i) * 12 +
        y -
        100 *
          Math.max(0, 1 - Math.abs(x - [350, 710, 840][frame]) / 130) *
          (i === 0 ? 1 : 0);
      pts.push([x, Math.round(h)]);
    }
    s +=
      '<path fill="' +
      ["#a5a5a5", "#737373", "#424242", "#181818"][i] +
      '" d="M-100 450L' +
      pts.join(" ") +
      'V450Z"/>';
    if (i > 0)
      for (let [x, h] of pts) {
        let t = 5 + r() * i * i * 5;
        s +=
          '<path fill="' +
          ["", "#737373", "#424242", "#181818"][i] +
          '" d="M' +
          x +
          " " +
          (h - t) +
          "l" +
          -t * 0.19 +
          " " +
          (t + 7) +
          "h" +
          t * 0.38 +
          'Z"/>';
      }
  }
  for (let i = 0; i < 9; i++) {
    let x = 510 + r() * 140,
      y = 55 + r() * 74;
    s +=
      '<path stroke="#151515" fill="none" stroke-width="2" d="M' +
      x +
      " " +
      y +
      'q6 -2 9 4q3 -8 10 -8"/>';
  }
  return s;
}
function field() {
  main.innerHTML =
    '<div class="land"><svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Layered mountain landscape with offset cyan and red edges"><defs><g id="scene"><rect x="-150" width="1500" height="430" fill="#ddd"/>' +
    printScene() +
    '</g><filter id="cyan" color-interpolation-filters="sRGB"><feColorMatrix values=".94 0 0 0 0 0 .2 0 0 .8 0 0 .2 0 .8 0 0 0 1 0"/></filter><filter id="red" color-interpolation-filters="sRGB"><feColorMatrix values=".1 0 0 0 .9 0 .94 0 0 0 0 0 .96 0 0 0 0 0 1 0"/></filter></defs><rect width="1200" height="420" fill="#ffeac0"/><g style="mix-blend-mode:multiply"><use href="#scene" filter="url(#cyan)"/></g><g id="shift" style="mix-blend-mode:multiply"><use href="#scene" filter="url(#red)"/></g></svg><span class="caption tiny">PLATE 0' +
    (frame + 1) +
    ' / 03　·　SIMULATED</span></div><div class="bar under"><div class="feedback" aria-live="polite"></div><div class="filters"><button aria-label="Move left" onclick="slide(-1)">←</button><span class="tiny" id="distance"></span><button aria-label="Move right" onclick="slide(1)">→</button></div><button id="advance" class="primary"></button></div>';
  slide(0);
}
function slide(d) {
  delta = Math.min(10, Math.max(-10, delta + d));
  $("#shift").setAttribute("transform", "translate(" + delta * 5 + " 0)");
  $("#distance").textContent = (delta > 0 ? "+" : "") + delta * 5 + " px";
  $(".feedback").innerHTML = delta
    ? "<strong>Line up the ridges.</strong><div>Move the red layer until the colored edges disappear.</div>"
    : "<strong>Aligned ✓</strong><div>Both layers now describe the same edges.</div>";
  if (!delta) complete(5);
  $("#advance").textContent = delta ? "Reset ↺" : "Next plate →";
  $("#advance").onclick = () => {
    if (!delta) frame = (frame + 1) % 3;
    delta = [5, -7, 4][frame];
    field();
  };
}

function draw() {
  let svg =
      '<svg class="art" viewBox="-350 -222 700 464" role="img" aria-label="Isometric apartment with rooms and furniture">',
    P = (x, y, z) => [(x - y) * 1.05, (x + y - 300) * 0.55 - z],
    poly = (points, c) =>
      '<polygon points="' +
      points.join(" ") +
      '" fill="' +
      c +
      '" stroke="#18241e" stroke-width="1.35" stroke-linejoin="round"/>',
    boxes = [];
  function box(x, y, w, d, h, c, z = 0) {
    boxes.push([x + y + w + d, x, y, w, d, h, c, z]);
  }
  function paint([_, x, y, w, d, h, c, z]) {
    let a = P(x, y, z + h),
      b = P(x + w, y, z + h),
      e = P(x + w, y + d, z + h),
      f = P(x, y + d, z + h),
      g = P(x + w, y + d, z),
      j = P(x + w, y, z),
      k = P(x, y + d, z);
    svg +=
      poly([f, e, g, k], c) +
      poly([b, e, g, j], c) +
      poly([f, e, g, k], "#091b1930") +
      poly([b, e, g, j], "#091b1960") +
      poly([a, b, e, f], c);
  }
  for (let i = -3; i <= 13; i++) {
    for (let l of [
      [
        [i * 30, -90, -15],
        [i * 30, 390, -15],
      ],
      [
        [-90, i * 30, -15],
        [390, i * 30, -15],
      ],
    ])
      svg +=
        '<polyline points="' +
        l.map((p) => P(...p)).join(" ") +
        '" stroke="#b3dfba19"/>';
  }
  paint([0, 0, 0, 300, 300, 13, "#b9c3b5", -13]);
  let x = [0, 150, 177, 125][scene],
    y = [0, 145, 122, 164][scene];
  for (let [a, b, w, d, c] of [
    [0, 0, x, y, "#cfd6c8"],
    [x, 0, 300 - x, y, "#a2baa5"],
    [0, y, x, 300 - y, "#aabb9d"],
    [x, y, 300 - x, 300 - y, "#d5ddb9"],
  ])
    paint([0, a, b, w, d, 2, c, 0]);
  box(0, 0, 300, 6, 48, "#ebecda");
  box(0, 6, 6, 294, 48, "#ebecda");
  if (stage > 1) {
    box(x, 6, 5, y - 44, 36, "#f4f4df");
    box(6, y, x - 45, 5, 36, "#f4f4df");
    box(x + 36, y, 264 - x, 5, 32, "#f4f4df");
    box(x, y + 48, 5, 252 - y, 23, "#f4f4df");
  }
  if (stage === 3) {
    let lime = "#d1fa72",
      wood = "#bd9469",
      dark = "#496859",
      white = "#fff9de";
    box(18, 17, 83, 96, 12, wood);
    box(20, 18, 79, 93, 10, white, 12);
    box(20, 49, 79, 62, 5, dark, 22);
    for (let i of [24, 61]) box(i, 22, 32, 20, 7, white, 22);
    box(x + 14, 10, 272 - x, 29, 28, wood);
    box(258, 39, 28, 52, 28, wood);
    box(262, 46, 19, 34, 2, dark, 28);
    box(x + 27, 63, 55, 30, 22, white);
    box(15, y + 19, 95, 260 - y, 2, "#7a9788");
    box(18, y + 25, 37, 251 - y, 18, lime, 2);
    box(17, y + 25, 10, 251 - y, 32, lime, 2);
    for (let v of [y + 25, 265]) box(18, v, 38, 10, 26, lime, 2);
    box(73, y + 43, 27, 48, 17, wood, 2);
    box(x + 36, y + 42, 52, 63, 25, wood);
    for (let u of [x + 13, x + 93])
      for (let v of [y + 47, y + 80]) box(u, v, 18, 19, 15, dark);
    for (let [u, v] of [
      [14, 121],
      [277, 269],
      [267, 98],
    ]) {
      box(u, v, 14, 14, 14, wood);
      box(u - 4, v - 4, 22, 22, 19, "#679a4d", 14);
      box(u, v, 14, 14, 10, lime, 33);
    }
  }
  boxes.sort((a, b) => a[1] + a[2] - (b[1] + b[2])).forEach(paint);
  $("#room").innerHTML = svg + "</svg>";
  $("#unit").textContent = "Unit 0" + scene + " / 03";
  $("#phase").textContent = ["", "Add walls +", "Furnish +", "Clear rooms ↺"][
    stage
  ];
  $("#status").textContent =
    "0" +
    stage +
    " / 03 · " +
    ["", "Room zones", "House-GAN · Layout", "ArchiGAN · Furniture"][stage];
  if (stage === 3 && document.activeElement.id === "phase") {
    complete();
  }
}
const themes = [
  "All",
  "Vision",
  "Generative models",
  "Neuroscience",
  "AI for science",
  "Research",
  "Coursework",
];
const entries = [
  [
    "2021",
    "Colorizing images",
    "LOD · Paper",
    "Can a model infer plausible colors from a grayscale image? We combined a vision transformer, Inception and a GAN.",
    [1, 2, 5],
    "https://arxiv.org/abs/2106.06321",
  ],
  [
    "2021",
    "Robust recovery of adversarial samples",
    "ICML · AML workshop",
    "We studied how to recover images altered to mislead a classifier.",
    [5, 1],
    "https://openreview.net/forum?id=_SITAlL8bUh",
  ],
  [
    "2021",
    "Privacy-preserving keystroke analysis",
    "Cyberworlds · Paper",
    "We explored how to analyze typing behavior while protecting the underlying data.",
    [5],
    "https://doi.org/10.1109/CW52790.2021.00055",
  ],
  [
    "2021",
    "Floor plan generation",
    "Uniworks Designs",
    "I used two generative models to turn a floor plan into a furnished draft.",
    [2],
    3,
  ],
  [
    "2021",
    "Camouflage patterns",
    "College of Military Engineering",
    "I worked on image segmentation and generating pixelated patterns from satellite imagery.",
    [1, 2],
  ],
  [
    "2021–22",
    "Clothing similarity",
    "IIT Bombay",
    "I trained a Siamese network to search for visually similar clothing.",
    [1],
    2,
  ],
  [
    "2022",
    "Finding highlights in esports",
    "Sizzle.gg",
    "I built a dataset of 630,000 frames and trained models to identify games and detect highlights in video streams.",
    [1],
  ],
  [
    "2023",
    "Reconstructing early photographs",
    "Carnegie Mellon · 16-726",
    "I aligned separate exposures to recover a color photograph. This project used measured color channels, unlike the 2021 work that predicted them.",
    [1, 6],
    1,
  ],
  [
    "2023",
    "GANs to understand the brain",
    "Carnegie Mellon · 16-726",
    "I explored the connection between generative vision and neuroscience in my image synthesis project.",
    [2, 3, 6],
    null,
  ],
  [
    "2023–24",
    "Image synthesis & generative vision",
    "Carnegie Mellon · 16-726 / 16-895",
    "I worked on gradient-domain fusion, GAN photo editing and neural style transfer, and studied diffusion models, VAEs and flows.",
    [2, 1, 6],
    "https://sites.google.com/andrew.cmu.edu/16-895-generative-vision/home",
  ],
  [
    "2023–24",
    "Neural signals & computational models",
    "Carnegie Mellon · 18-698 / 15-883",
    "How do neurons encode information? I studied spike sorting, firing-rate estimation, neural decoding and computational models of neural systems.",
    [3, 6],
  ],
  [
    "2023–24",
    "Efficient ML & language models",
    "Carnegie Mellon · 11-767 / 11-667 / 11-711",
    "I worked with pruning, quantization and neural architecture search, and audited courses on language models and advanced NLP.",
    [6],
  ],
  [
    "2023",
    "Predicting chemical properties",
    "Albert Invent · Research internship",
    "I fine-tuned a transformer using LoRA, quantization and mixed precision for chemical property prediction.",
    [4],
  ],
  [
    "Current",
    "Multi-agent research system",
    "Albert Invent",
    "I combined knowledge graphs and retrieval with language models to help scientists trace recommendations back to source records.",
    [4],
    0,
  ],
  [
    "Current",
    "Agents for scientific workflows",
    "Albert Invent",
    "I built tools for agents to act in a scientific application, run code in a sandbox and respond to changes in the background.",
    [4],
    4,
  ],
];
