const $ = (s) => document.querySelector(s);
const studies = [
  [
    22,
    "fMRI to image",
    "Visual decoding · Diffusion models",
    "Can fMRI reveal what someone saw?",
    "I used fMRI signals to guide a diffusion model from noise toward a plausible picture of the scene.",
    "Denoising step",
    0,
    40,
    22,
    ["Pattern A", "Pattern B"],
    decode,
  ],
  [
    19,
    "Language to action",
    "Albert Invent · 2023–25",
    "What would you like Albert to do?",
    "I built an agent that turns a request into filters, record lookups and changes in Albert. Follow a request through a simulated interface.",
    "Step",
    0,
    3,
    1,
    ["Find a batch", "Update a record"],
    action,
  ],
  [
    12,
    "Property prediction",
    "Albert Invent · 2023",
    "Which samples are worth testing?",
    "I fine-tuned a transformer to predict chemical properties. Set a target, then check the shortlist against fictional lab results.",
    "Target",
    10,
    95,
    70,
    ["Predicted", "Measured"],
    tubes,
  ],
  [
    8,
    "Image → fMRI",
    "CMU coursework · 16-726 · 2023",
    "Which images spark a response?",
    "I trained GANs to predict patterns of activity in the visual cortex from natural images. Switch scenes to compare simulated responses.",
    "Image",
    0,
    2,
    0,
    ["Show activity", "Anatomy only"],
    response,
  ],
  [
    10,
    "Neural signals",
    "CMU coursework · 18-698 · 2023",
    "Which peaks are spikes?",
    "I used a classical threshold detector, then grouped spike waveforms with a Gaussian mixture model fitted by expectation–maximization (EM). Try the detection step.",
    "Threshold",
    10,
    100,
    52,
    ["Quiet", "Noisy"],
    trace,
  ],
  [
    11,
    "On-device ML",
    "CMU coursework · 2023–24",
    "Will the model fit on a phone?",
    "I studied compression for on-device ML. Lower the precision to fit the weights into 50 MB, then inspect the loss of color detail.",
    "Bits per weight",
    1,
    16,
    6,
    ["50M weights", "100M weights"],
    compress,
  ],
  [
    9,
    "Generative vision",
    "CMU coursework · 16-895 · 2023",
    "How does noise become an image?",
    "In the generative vision seminar, I studied diffusion. The same network runs repeatedly, estimating what noise to remove next.",
    "Denoising step",
    0,
    40,
    17,
    ["Mountains", "Desert"],
    synth,
  ],
  [
    16,
    "GAN photo editing",
    "CMU coursework · 16-726 · 2023",
    "Can a sketch guide a generator?",
    "I used color strokes to constrain a pretrained StyleGAN. Drag to reveal how it completed each face.",
    "Reveal",
    0,
    100,
    56,
    ["Sketch 1", "Sketch 2", "Sketch 3", "Sketch 4"],
    editCat,
  ],
  [
    15,
    "Style transfer",
    "CMU coursework · 16-726 · 2023",
    "Can a photo borrow a painting’s style?",
    "I balanced content and style losses to preserve the pose while changing the texture.",
    "Reveal",
    0,
    100,
    54,
    ["Style A", "Style B"],
    style,
  ],
  [
    17,
    "Latent space interpolation",
    "CMU coursework · 16-726 · 2023",
    "Latent space interpolation",
    "I inverted two photographs into StyleGAN2’s W+ space. Move the slider to see how the generator renders intermediate latent codes.",
    "Interpolation weight (t)",
    0,
    20,
    10,
    ["Pair A", "Pair B", "Pair C"],
    cats,
  ],
  [
    18,
    "Image fusion",
    "CMU coursework · 16-726 · 2023",
    "Where does the insert end?",
    "I used gradient-domain fusion to blend an object into a different scene. Drag to reveal the edit.",
    "Reveal",
    0,
    100,
    57,
    ["Pool", "Sky"],
    fusion,
  ],
  [
    6,
    "Esports highlights",
    "Sizzle.gg · 2022",
    "Which second makes the replay?",
    "I trained models to identify highlights in game footage. Scrub the race to find the moment the lead changes.",
    "Replay",
    0,
    100,
    30,
    ["Find highlight", "Restart"],
    race,
  ],
  [
    4,
    "Camouflage patterns",
    "College of Military Engineering · 2021",
    "How much does a vehicle stand out?",
    "I segmented terrain imagery to generate camouflage patterns. Compare the same vehicle before and after applying a pattern in this overhead illustration.",
    "Coverage",
    0,
    100,
    54,
    ["Sand", "Grass"],
    terrain,
  ],
  [
    0,
    "Colorization",
    "LOD · 2021",
    "What color was the sky?",
    "We studied how to infer plausible colors from grayscale photos. Drag across Yosemite to compare the original with two alternative palettes.",
    "Color reveal",
    0,
    100,
    60,
    ["Original", "Sunset", "Cool"],
    colorize,
  ],
  [
    1,
    "Adversarial recovery",
    "ICML · AML workshop · 2021",
    "Can a few stickers confuse a classifier?",
    "We studied how to recover altered images. Here, paper notes obscure a real stop sign. The predictions are scripted.",
    "View",
    0,
    2,
    1,
    ["Original", "Obstructed", "Recovered"],
    sign,
  ],
  [
    2,
    "Keystroke analysis",
    "Cyberworlds · 2021",
    "Can you recognize a typing rhythm?",
    "Two people type the same word. Compare how long each key stays down and how much time passes before the next one. All timings are invented.",
    "Timing detail",
    1,
    3,
    3,
    ["Typist A", "Typist B"],
    keys,
  ],
  [
    21,
    "Face generation",
    "GANs · 2020",
    "How does a GAN learn to draw faces?",
    "I trained a generator to turn random vectors into illustrated faces. A discriminator learned to tell generated images from training examples.",
    "Training progress",
    0,
    10,
    9,
    ["Compare with start", "Compare with middle"],
    face,
  ],
  [
    20,
    "Movie reviews",
    "BERT · 2020",
    "Which words change the verdict?",
    "I fine-tuned BERT to classify IMDb reviews. Cross-entropy loss penalizes confident mistakes. Reveal the words to see how context changes the interpretation.",
    "Words",
    1,
    8,
    4,
    ["Twist", "Praise"],
    review,
  ],
];
const cyan = "#95e5f9",
  light = "#f6f9ff",
  peach = "#ffad7c",
  dim = "#496b97",
  ink = "#0e1b2c";
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const rect = (x, y, w, h, c, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const circle = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const path = (d, c, stroke = "none", width = 2) =>
  `<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${width}"/>`;
const text = (x, y, t, c = light) =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="monospace" font-size="20">${t}</text>`;
const line = (x, y, X, Y, c, w = 2) =>
  path("M" + x + " " + y + "L" + X + " " + Y, "none", c, w);
const bar = (x, y, v) =>
  rect(x, y, 200, 12, dim, 6) + rect(x, y, v * 2, 12, cyan, 6);
const rand = (i) => {
  let n = Math.sin(i * 17.34 + 819.22) * 8741;
  return n - Math.floor(n);
};
const artImg = (name, x, y, w, h = w, fit = "meet") =>
  `<image href="art/${name}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid ${fit}"/>`;
function wipe(left, right, v) {
  const x = 44 + (552 * v) / 100;
  return (
    left +
    clipArt("reveal", 0, 0, x, 340, right) +
    line(x, 0, x, 340, light, 2) +
    circle(x, 170, 16, light) +
    text(x, 177, "↔", ink)
  );
}
function cats(v, k) {
  let f = [3, 5, 1][k],
    cat = (i, x, y, w) => artImg("cat" + f + "-" + i + ".png", x, y, w);
  return [
    cat(0, 18, 92, 130) +
      cat(v, 180, 17, 280) +
      cat(20, 492, 92, 130) +
      text(83, 251, "A", cyan) +
      text(557, 251, "B", cyan) +
      text(320, 324, 100 - 5 * v + "% A  ·  " + 5 * v + "% B"),
    v * 5 + "% B",
    "The center image is generated from the weighted sum of the endpoint codes. The percentages refer to latent weights.",
  ];
}
function editCat(v, k) {
  let n = [0, 1, 3, 5][k],
    pic = (s) => artImg(s + n + ".png", 176, 22, 296);
  return [
    wipe(pic("sketch"), pic("draw"), v) +
      text(88, 54, "Output", cyan) +
      text(548, 54, "Sketch", peach),
    v + "%",
    "I optimized a latent code to match the colored strokes. Slide across the image to see which details the generator filled in.",
  ];
}
function face(v, k) {
  let first = k ? 5 : 0;
  return [
    artImg("face" + first + ".jpg", 12, 32, 290) +
      artImg("face" + v + ".jpg", 338, 32, 290) +
      text(157, 25, k ? "Middle" : "Start", cyan) +
      text(482, 25, "Frame " + (v * 5 + 1), light),
    v * 5 + 1 + " / 51",
    "Frames from my GAN training recording. Compare how the eyes, hair and outlines change as training progresses.",
  ];
}
function style(v, k) {
  return [
    wipe(
      artImg("doberman.jpeg", 145, 0, 350, 340, "slice"),
      artImg("dobermanstyle" + (k + 1) + ".png", 145, 0, 350, 340, "slice"),
      v,
    ) +
      text(70, 57, "Styled", cyan) +
      text(567, 57, "Source"),
    v + "%",
    "I optimized the image to preserve its content while matching visual features of a style reference. Drag to compare my output with the input.",
  ];
}
function fusion(v, k) {
  let n = k ? "02" : "01";
  return [
    wipe(
      artImg("target_" + n + (k ? ".png" : ".jpg"), 160, 0, 320, 340),
      artImg("blended_" + n + ".png", 160, 0, 320, 340),
      v,
    ) +
      text(72, 55, "Blend", cyan) +
      text(560, 55, "Source"),
    v + "%",
    "Compare the original scene with my Poisson blend. The solver matches changes in brightness while respecting the boundary of the inserted object.",
  ];
}
function sign(v) {
  let s = photo("stop", 22, 22, 296, 296);
  if (v === 1)
    s += repeat(
      6,
      (i) =>
        `<g transform="translate(${[102, 174, 228, 121, 218, 148][i]} ${[111, 197, 100, 217, 158, 145][i]}) rotate(${i * 19 - 51})">${rect(-3, -2, 35, 27, "#0005", 2) + rect(-5, -5, 35, 27, i % 2 ? "#ffe999" : "#f3edce", 2) + path("M19 22L30 12V22Z", "#d0b871")}</g>`,
    );
  s +=
    text(475, 77, "Simulated label", cyan) +
    text(475, 140, v === 1 ? "YIELD" : "STOP", v === 1 ? peach : light) +
    repeat(3, (i) =>
      circle(413 + 62 * i, 217, i === v ? 11 : 5, i === v ? cyan : dim),
    ) +
    text(475, 272, ["Original", "Obstructed", "Restored"][v], light);
  return [
    s,
    v + 1 + " / 3",
    [
      "The unobstructed sign is labeled STOP.",
      "A few notes obscure the lettering. The label change is scripted for this example.",
      "Compare the restored sign with the original. Our research examined recovering altered inputs before classification.",
    ][v],
  ];
}
// Coordinates sampled inside the ventral masks in my Algonauts report.
// Relative brightness is illustrative. No participant responses are rendered.
const markers = [
  [
    [4453, 1133, 10],
    [4451, 1109, 10],
    [4457, 1154, 8],
    [4448, 1088, 5],
    [4658, 1124, 10],
    [4665, 1104, 10],
    [4654, 1145, 10],
    [4649, 1166, 7],
    [4675, 1085, 7],
  ],
  [
    [2973, 1127, 10],
    [2959, 1101, 10],
    [2974, 1170, 10],
    [2989, 1186, 10],
    [2974, 1148, 10],
    [2963, 1079, 7],
    [2992, 1136, 5],
    [2980, 1102, 4],
    [2948, 1119, 4],
    [3003, 1202, 4],
    [3300, 1198, 10],
    [3305, 1177, 10],
    [3299, 1219, 6],
    [3320, 1205, 5],
    [3280, 1206, 5],
  ],
  [
    [6149, 1138, 10],
    [6156, 1182, 10],
    [6125, 1239, 10],
    [6153, 1117, 10],
    [6147, 1159, 10],
    [6134, 1220, 9],
    [6153, 1211, 7],
    [6113, 1257, 4],
  ],
];
const panels = [4280, 2870, 5690],
  slices = [];
let atlas;
function cortex(k, x, y, w, h, show = true, variant = 0) {
  if (!atlas && !slices.length) {
    atlas = new Image();
    atlas.onload = () => {
      const c = document.createElement("canvas");
      c.width = 590;
      c.height = 664;
      const ctx = c.getContext("2d");
      try {
        for (const u of panels) {
          ctx.drawImage(atlas, u, 680, 590, 664, 0, 0, 590, 664);
          const pixels = ctx.getImageData(0, 0, 590, 664),
            d = pixels.data;
          for (let i = 0; i < d.length; i += 4) {
            const l = Math.max(d[i], d[i + 1], d[i + 2]);
            const tone = Math.round(38 + Math.min(1, (255 - l) / 99) * 153);
            d[i] = tone * 0.89;
            d[i + 1] = tone;
            d[i + 2] = tone * 1.09;
            d[i + 3] = Math.min(255, (255 - l) * 32);
          }
          ctx.putImageData(pixels, 0, 0);
          slices.push(c.toDataURL());
        }
        atlas = null;
        if ([8, 22].includes(studies[idx][0])) drawStudy();
      } catch (e) {
        /* Local file previews can restrict canvas export. */
      }
    };
    atlas.src = "art/regions.png";
  }
  const u = panels[k];
  const base = slices[k]
    ? '<image href="' + slices[k] + '" width="590" height="664"/>'
    : '<image x="-' +
      u +
      '" y="-680" width="8319" height="3607" href="art/regions.png" style="filter:grayscale(1)"/>';
  const pts = markers[k]
    .map(([a, b, r], i) => {
      const X = a - u,
        Y = b - 680,
        bright = (i + variant * 2) % 3 !== 0;
      return (
        circle(X, Y, 23, "#ff341c40") +
        circle(X, Y, bright ? 10 : 6, bright ? "#ff392d" : "#cd201d") +
        circle(X, Y, bright ? 4 : 2, "#ffb48d")
      );
    })
    .join("");
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 590 664">${base}${show ? pts : ""}</svg>`;
}
function response(v, k) {
  const img = [
    photo("valley", 13, 59, 276, 237),
    artImg("cat3-20.png", 13, 59, 276, 237, "slice"),
    photo("stop", 13, 59, 276, 237),
  ][v];
  const hint = [
    "A mountain vista highlights the parahippocampal place area (PPA), which responds to scenes.",
    "The cat’s face highlights face-selective patches in the fusiform gyrus. Animal faces can elicit a response here too.",
    "Reading STOP highlights a word-selective region of the left hemisphere, on your right in this view.",
  ][v];
  return [
    text(150, 35, "Viewed image", cyan) +
      text(475, 35, k ? "Anatomy only" : "Simulated fMRI", peach) +
      img +
      path("M299 175H338M328 164L338 175L328 186", "none", cyan, 2) +
      cortex(v, 344, 50, 264, 247, !k) +
      text(150, 324, ["Mountain", "Cat", "Sign"][v]) +
      text(
        475,
        324,
        k ? "Ventral view" : ["Scenes · PPA", "Faces · FFA", "Words · VWFA"][v],
        peach,
      ),
    v + 1 + " / 3",
    k
      ? "Both hemispheres seen from below. Turn on the overlay to compare responses."
      : hint,
  ];
}
function synth(v, k) {
  let t = v / 40;
  const scene = (x, t) =>
    clipArt(
      "sample" + x,
      x,
      66,
      179,
      175,
      photo(
        k ? "desert" : "valley",
        x - 10,
        56,
        199,
        195,
        "filter:blur(" + (1 - t) * 9 + "px)",
      ) +
        rect(x, 66, 179, 175, "rgba(33,53,85," + (1 - t) ** 2 + ")") +
        `<rect x="${x}" y="66" width="179" height="175" filter="url(#grain)" opacity="${(1 - t) ** 1.4}"/>`,
    );
  let s =
    '<defs><filter x="0" y="0" width="100%" height="100%" id="grain"><feTurbulence baseFrequency=".65" numOctaves="2" seed="6"/></filter></defs>' +
    text(106, 40, "Noisy input", cyan) +
    text(320, 40, "U-Net", peach) +
    text(534, 40, "Next step", cyan) +
    scene(16, t) +
    scene(445, Math.min(1, t + 0.025));
  s +=
    repeat(5, (i) => {
      let h = [137, 98, 50, 98, 137][i];
      return rect(
        239 + i * 34,
        158 - h / 2,
        25,
        h,
        i === 2 ? peach : "#68a9cd",
        4,
      );
    }) +
    path("M251 86V66H387V86M285 105V91H353V105", "none", dim, 2) +
    text(215, 160, "→") +
    text(425, 160, "→") +
    path("M534 249V276H106V249M96 258L106 248L116 258", "none", cyan, 2) +
    text(320, 319, "Repeat · " + (40 - v) + " steps left");
  return [
    s,
    v + " / 40",
    "The U-Net estimates noise at each step. A sampler uses that estimate to refine the image. This diagram illustrates the process with a photograph.",
  ];
}
function terrain(v, k) {
  let p = k
    ? ["#4e6042", "#667352", "#78805c", "#8b8962", "#a2a373"]
    : ["#927052", "#a98a69", "#c2a07b", "#d3b28b", "#e3c79c"];
  let s =
    rect(0, 0, 640, 340, p[2]) +
    repeat(
      330,
      (i) =>
        `<ellipse cx="${rand(i) * 640}" cy="${rand(i + 450) * 340}" rx="${4 + rand(i + 27) * 57}" ry="${3 + rand(i + 53) * 32}" opacity=".64" fill="${p[i % 5]}" transform="rotate(-18 ${rand(i) * 640} ${rand(i + 450) * 340})"/>`,
    );
  s +=
    path("M-45 292Q139 155 296 194T690 78", "none", p[3], 54) +
    path("M-45 292Q139 155 296 194T690 78", "none", p[2], 31);
  s +=
    repeat(330, (i) =>
      circle(rand(i + 88) * 640, rand(i + 77) * 340, rand(i) * 5, p[i % 5]),
    ) +
    '<filter id="terrainGrain"><feTurbulence type="fractalNoise" baseFrequency=".37" numOctaves="4" seed="72"/><feColorMatrix type="saturate" values="0"/></filter><rect width="640" height="340" filter="url(#terrainGrain)" opacity=".39" style="mix-blend-mode:multiply"/>';
  let coat = repeat(156, (i) =>
    rect(
      -64 + (i % 19) * 7,
      -29 + Math.floor(i / 19) * 7,
      8,
      8,
      p[Math.floor(rand(i + 77) * 5)],
    ),
  );
  let car =
    rect(-58, -26, 121, 59, "#211e1736", 12) +
    repeat(4, (i) =>
      rect(i % 2 ? 29 : -47, i < 2 ? -29 : 21, 19, 8, "#3e3b30", 2),
    ) +
    rect(-61, -26, 121, 52, "#f5f6ef", 9) +
    `<clipPath id="body"><rect x="-61" y="-26" width="121" height="52" rx="9"/></clipPath><g clip-path="url(#body)" opacity="${v / 100}">${coat}</g>` +
    path("M13 -23L26 -19V19L13 23Z", "#292d29a1") +
    path("M-42 -19L-34 -22V22L-42 19Z", "#3d433aaa") +
    path(
      "M-32 -22H10M-32 22H10M30 -21V21M-51 -23V23",
      "none",
      "#48362775",
      1.7,
    ) +
    rect(54, -19, 4, 7, "#dcdcb9", 1) +
    rect(54, 12, 4, 7, "#dcdcb9", 1);
  return [
    s +
      '<g transform="translate(363 192) rotate(-7)">' +
      car +
      "</g>" +
      rect(16, 16, 165, 38, "#121924ba", 10) +
      repeat(5, (i) => rect(26 + i * 30, 23, 25, 24, p[i], 3)),
    v + "%",
    "Compare the plain and patterned finishes in this illustrated overhead view. The aim is to reduce visual contrast with the surroundings.",
  ];
}
function action(v, k) {
  let rows = [
    ["B12", "61", "Pending"],
    ["B14", "84", k && v === 3 ? "Reviewed" : "Ready"],
    ["B17", "76", "Pending"],
  ];
  let a =
    rect(25, 18, 590, 304, "#192c43", 19) +
    text(
      320,
      54,
      k ? "“Mark batch B14 as reviewed.”" : "“Show scores above 80.”",
      light,
    ) +
    rect(51, 79, 538, 43, "#0d192b", 10) +
    text(
      320,
      107,
      v ? (k ? "Batch = B14" : "Score > 80") : "All batches",
      cyan,
    );
  a += repeat(3, (i) =>
    text(129 + 186 * i, 161, ["Batch", "Score", "Status"][i], peach),
  );
  rows.forEach(([name, n, status], i) => {
    if (v >= 2 && i !== 1) return;
    let y = v >= 2 ? 211 : 201 + i * 43;
    a +=
      rect(51, y - 27, 538, 36, i === 1 && v ? "#285572" : "#102034", 7) +
      text(129, y, name) +
      text(315, y, n) +
      text(501, y, status);
  });
  if (v > 1)
    a += text(
      320,
      281,
      v === 3
        ? k
          ? "✓ Change saved"
          : "✓ 1 matching batch"
        : k
          ? "Review change"
          : "Verify result",
      cyan,
    );
  return [
    a,
    v + 1 + " / 4",
    [
      "Start with a request in everyday language.",
      "The agent selects the relevant field and filter.",
      "Only batch B14 matches. Check the record before proceeding.",
      k
        ? "The status changed on this simulated screen."
        : "The agent returns B14 and its score.",
    ][v],
  ];
}

function race(v) {
  const car = (x, y, c) =>
    `<g transform="translate(${x} ${y})">` +
    repeat(4, (i) =>
      rect((i % 2) * 63 - 41, Math.floor(i / 2) * 46 - 29, 18, 12, ink, 3),
    ) +
    rect(-52, -20, 91, 40, c, 11) +
    rect(-17, -16, 35, 32, ink, 9) +
    rect(-50, -25, 7, 50, ink, 2) +
    rect(36, -23, 8, 46, c, 3) +
    rect(18, -3, 25, 6, light) +
    "</g>";
  let s =
    rect(0, 0, 640, 340, "#124b4b") +
    rect(0, 42, 640, 192, "#334053") +
    repeat(20, (i) =>
      repeat(2, (j) =>
        rect(
          i * 44 - ((v * 4) % 88),
          j ? 234 : 28,
          44,
          14,
          i % 2 ? peach : light,
        ),
      ),
    ) +
    repeat(11, (i) => rect(i * 80 - ((v * 4) % 80), 136, 42, 4, light)) +
    car(320, 92, peach) +
    car(320 + (v - 60) * 4, 186, cyan) +
    rect(0, 264, 640, 76, ink) +
    repeat(81, (i) => {
      let h = 6 + rand(i) * 11 + 42 * Math.exp(-((i - 48) ** 2) / 24);
      return rect(36 + i * 7, 303 - h / 2, 4, h, i <= v * 0.8 ? cyan : dim, 2);
    }) +
    line(36 + v * 5.6, 272, 36 + v * 5.6, 332, light, 3);
  return [
    s,
    (v / 10).toFixed(1) + " s",
    v === 60
      ? "Side by side at 6.0 seconds. The blue car takes the lead in the next frame."
      : v < 60
        ? "Orange leads. Watch the blue car close the gap."
        : "Blue leads. The replay signal peaked when the cars drew level.",
  ];
}
const photo = (src, x = 0, y = 0, w = 640, h = 340, fx = "") =>
  `<image href="${src}.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" style="${fx}"/>`;
const clipArt = (name, x, y, w, h, art) =>
  `<clipPath id="${name}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${name})">${art}</g>`;
function colorize(v, k) {
  const x = v * 6.4;
  return [
    photo("valley", 0, 0, 640, 340, "filter:grayscale(1)") +
      clipArt(
        "wipe",
        0,
        0,
        x,
        340,
        photo(
          "valley",
          0,
          0,
          640,
          340,
          [
            "",
            "filter:sepia(.65) saturate(2.1)",
            "filter:hue-rotate(24deg) saturate(1.35)",
          ][k],
        ),
      ) +
      line(x, 0, x, 340, light, 3) +
      circle(x, 170, 19, light) +
      text(x, 176, "↔", ink),
    v + "%",
    k
      ? "An alternate palette changes the mood without changing the shapes."
      : "The original colors are on the left. Grayscale alone cannot tell us which colors were there.",
  ];
}
function keys(v, k) {
  let s = text(320, 44, "Same word · PLANET", cyan);
  for (let j = 0; j < 2; j++) {
    let set = j ? k : 1 - k,
      x = set ? [0, 100, 222, 560, 658, 794] : [0, 214, 425, 535, 650, 794],
      h = set ? [74, 99, 52, 68, 121, 105] : [130, 85, 65, 89, 100, 67],
      y = 85 + j * 106;
    s +=
      text(30, y + 30, set ? "B" : "A", j ? cyan : light) +
      repeat(v === 1 ? 1 : 6, (i) => {
        let left = 64 + x[i] * 0.57;
        return (
          rect(
            left,
            y,
            v === 1 ? (x[5] + h[5]) * 0.57 : v === 2 ? 14 : h[i] * 0.57,
            45,
            j ? cyan : "#98a8bc",
            6,
          ) +
          (v === 3 ? text(left + h[i] * 0.285, y + 29, "PLANET"[i], ink) : "")
        );
      });
  }
  s +=
    line(64, 272, 577, 272, dim) +
    repeat(4, (i) => text(75 + i * 163, 304, i * 300 + " ms"));
  return [
    s,
    ["", "Total", "Presses", "Holds"][v],
    v === 1
      ? "The total times look similar. Individual pauses are hidden."
      : v === 2
        ? "Each mark is a key press. Compare the gap after the third press."
        : k
          ? "Typist B pauses for 286 ms after the letter A. The bar width shows how long each key was held."
          : "After the letter A, typist A pauses for 45 ms and B for 286 ms. These differences can reveal identity.",
  ];
}
function trace(v, k) {
  let peaks = [40, 109, 151, 212, 282, 365, 442, 526],
    amps = [82, 51, 63, 94, 39, 78, 62, 85],
    s = "",
    hits = 0,
    falseHits = 0,
    points = [];
  for (let i = 0; i < 560; i++) {
    let j = peaks.indexOf(i),
      value = (rand(i + 5) - 0.5) * (k ? 33 : 12);
    if (j >= 0) value = amps[j];
    else if (peaks.includes(i - 1)) value = -16;
    else if (k && [66, 256, 399, 482].includes(i)) value = 36;
    let x = i + 39,
      y = 245 - value * 2;
    if (value >= v) {
      if (j >= 0) hits++;
      else falseHits++;
      s += circle(x, y, 5, j >= 0 ? cyan : peach);
    }
    points.push(x + "," + y);
  }
  return [
    repeat(5, (i) => line(39, 45 + i * 50, 599, 45 + i * 50, "#243956")) +
      '<polyline points="' +
      points.join(" ") +
      '" fill="none" stroke="#98cafa" stroke-width="1.8"/>' +
      s +
      line(39, 245 - v * 2, 599, 245 - v * 2, peach) +
      text(315, 29, "Threshold " + v + " µV", peach) +
      repeat(5, (i) => text(58 + i * 130, 316, i * 25 + " ms")),
    v + " µV",
    hits +
      " of 8 spikes detected · " +
      falseHits +
      " noise samples above threshold. Try a threshold just above the noise.",
  ];
}
function compress(v, k) {
  let n = k ? 100 : 50,
    m = (n * v) / 8;
  return [
    text(320, 47, "Original  /  " + n * 4 + " MB") +
      rect(50, 65, 540, 27, dim, 6) +
      text(320, 142, "Compressed  /  " + m + " MB", m <= 50 ? cyan : peach) +
      rect(50, 161, (540 * v) / 32, 28, m <= 50 ? cyan : peach, 6) +
      repeat(180, (i) => {
        let x = Math.round((i / 179) * (2 ** v - 1)) / (2 ** v - 1);
        return rect(
          50 + i * 3,
          225,
          3.1,
          49,
          "hsl(" + (206 - x * 26) + " 72% " + (12 + 71 * x) + "%)",
        );
      }) +
      text(320, 312, "Precision preview", light),
    v + " bits",
    (m <= 50 ? "Fits" : "Too large") +
      " for 50 MB. Weight storage only. The gradient shows rounding, not measured model accuracy.",
  ];
}
function tubes(v, k) {
  const predicted = [65, 83, 47, 74, 94, 58],
    measured = [71, 80, 49, 64, 89, 56],
    score = k ? measured : predicted;
  let s = repeat(6, (i) => {
    let x = 53 + i * 92,
      h = score[i] * 1.85,
      c = ["#ffad60", "#1fd7b0", "#9586ff", "#ff7389", "#45acf5", "#d7dc68"][i];
    return (
      '<g opacity="' +
      (score[i] >= v ? 1 : 0.48) +
      '"><defs><clipPath id="tube' +
      i +
      '"><rect x="' +
      x +
      '" y="61" width="66" height="210" rx="29"/></clipPath></defs>' +
      rect(x - 3, 40, 72, 235, "#b4def022", 31) +
      '<g clip-path="url(#tube' +
      i +
      ')">' +
      rect(x, 271 - h, 66, h, c) +
      '<ellipse cx="' +
      (x + 33) +
      '" cy="' +
      (271 - h) +
      '" rx="33" ry="6" fill="' +
      c +
      '"/>' +
      rect(x + 9, 64, 6, 191, "#ffffff66", 3) +
      repeat(8, (j) => rect(x + 48, 95 + j * 20, 16, 2, "#ffffff88")) +
      "</g>" +
      rect(x - 2, 32, 70, 34, "#42637d", 7) +
      repeat(8, (j) => rect(x + 4 + j * 8, 37, 3, 24, "#163449")) +
      text(
        x + 32,
        308,
        "ABCDEF"[i] + " " + score[i],
        score[i] >= v ? cyan : light,
      ) +
      "</g>"
    );
  });
  return [
    s + line(30, 271 - v * 1.85, 610, 271 - v * 1.85, light, 2),
    v + " / 100",
    score.filter((a) => a >= v).length +
      " of 6 pass. " +
      (k
        ? "Compare with predictions. " +
          score.filter((a, i) => a >= v !== predicted[i] >= v).length +
          " changed sides."
        : "Switch to measured scores to check the predictions."),
  ];
}
function review(v, k) {
  let words = (
      k
        ? "I expected the worst but absolutely loved it"
        : "The movie looked promising but felt painfully dull"
    ).split(" "),
    z = (k ? -1 : 1) * [0, 0, 0, 25, 72, 20, 15, -78, -94][v];
  return [
    text(320, 82, words.slice(0, Math.min(4, v)).join(" ")) +
      text(320, 128, words.slice(4, v).join(" "), cyan) +
      rect(65, 207, 510, 18, dim, 9) +
      circle(320 + z * 2.45, 216, 15, z > 0 ? cyan : peach) +
      text(123, 268, "Negative", peach) +
      text(511, 268, "Positive", cyan),
    v + " / 8",
    "Illustrative sentiment · " +
      (z === 0 ? "uncertain" : z > 0 ? "positive" : "negative") +
      ". Try the full sentence.",
  ];
}
function decode(v, k) {
  const source = k ? "desert" : "valley",
    t = v / 40;
  let art = rect(0, 0, 640, 340, "#08111e");
  art +=
    text(115, 38, "fMRI pattern", cyan) +
    text(434, 38, "Image estimate", light);
  const seed = k ? 94 : 18;
  art +=
    cortex(0, 5, 57, 210, 195, true, k) +
    repeat(36, (i) => {
      let h =
        5 + Math.abs(Math.cos(i * 0.38 + 2 * k) * 18 + Math.sin(i * 0.8) * 6);
      return rect(18 + i * 5.4, 268 - h / 2, 3, h, i % 3 ? cyan : peach, 1);
    });
  art += path("M211 174H246M236 164L246 174L236 184", "none", cyan, 2);
  art +=
    '<defs><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".47" numOctaves="3" seed="' +
    seed +
    '"/><feColorMatrix type="saturate" values=".38"/></filter></defs>';
  art += clipArt(
    "imageEstimate",
    261,
    58,
    357,
    235,
    photo(
      source,
      251,
      48,
      377,
      255,
      "filter:blur(" +
        ((1 - t) ** 2 * 17 + 0.5) +
        "px) saturate(" +
        (0.45 + t * 0.6) +
        ")",
    ) +
      '<rect x="261" y="58" width="357" height="235" fill="#677788" opacity="' +
      (1 - t) ** 2 +
      '"/><rect x="261" y="58" width="357" height="235" filter="url(#grain)" opacity="' +
      (1 - t) ** 1.75 +
      '"/>',
  );
  art +=
    text(115, 320, "Mock signal", cyan) +
    text(434, 320, "Step " + v + " / 40", light);
  return [
    art,
    v + " / 40",
    v < 9
      ? "Start with noise. The simulated fMRI pattern represents the information guiding the image."
      : v < 32
        ? "Broad shapes emerge before fine details. Try the other pattern to change the scene."
        : "This illustration reveals a reference photograph. An actual reconstruction is an estimate of what the person saw.",
  ];
}
let playback = 0;
function stopPlayback() {
  cancelAnimationFrame(playback);
  playback = 0;
  let btn = $("#run");
  if (btn) btn.textContent = "Play steps ▷";
}
function extra(id) {
  stopPlayback();
  $("#companion")?.remove();
  $("#run")?.remove();
  if (![8, 22, 9].includes(id)) return;
  if (id === 22 || id === 9) {
    const btn = document.createElement("button");
    btn.id = "run";
    btn.textContent = "Play steps ▷";
    btn.onclick = () => {
      if (playback) {
        stopPlayback();
        return;
      }
      const start = performance.now();
      btn.textContent = "Pause Ⅱ";
      function tick(time) {
        input.value = Math.max(
          0,
          Math.min(40, Math.floor((time - start) / 108)),
        );
        drawStudy();
        if (+input.value === 40) stopPlayback();
        else playback = requestAnimationFrame(tick);
      }
      playback = requestAnimationFrame(tick);
    };
    $("#options").append(btn);
  }
  if (id === 9) return;
  const box = document.createElement("div");
  box.id = "companion";
  if (id === 8) {
    box.innerHTML =
      '<details><summary>See my 2023 results</summary><p>For the Algonauts Challenge, I predicted fMRI responses from images. I trained a GAN to produce response patterns that a second network tried to distinguish from recorded ones.</p><div class="results"><strong>0.54 <span>Vision Transformer GAN</span></strong><strong>0.24 <span>Stable Diffusion</span></strong></div><p>Correlation with recorded responses in two experimental runs. Training times differed.</p><img src="brain-result.png" alt="Cortical surface showing the correlation between predicted and measured responses"><button id="map">Show inner surface</button></details>';
    let inner = false;
    box.querySelector("#map").onclick = (e) => {
      inner = !inner;
      box.querySelector("img").src = inner
        ? "brain-result2.png"
        : "brain-result.png";
      e.currentTarget.textContent = inner
        ? "Show outer surface"
        : "Show inner surface";
    };
  }
  box.insertAdjacentHTML(
    "beforeend",
    '<button id="pair">' +
      (id === 8
        ? "Reverse direction · fMRI → image"
        : "Related work · Image → fMRI") +
      " ↗</button>",
  );
  box.querySelector("#pair").onclick = () => {
    const peer = id === 8 ? 22 : 8;
    if (location.search.includes("embed")) parent.postMessage({ peer }, "*");
    else location.hash = peer;
  };
  $("article").append(box);
}

let idx = 0,
  option = 0;
const picker = $("select"),
  input = $("input");
picker.innerHTML = studies
  .map(([id, title]) => '<option value="' + id + '">' + title + "</option>")
  .join("");
function loadStudy() {
  idx = Math.max(
    0,
    studies.findIndex((s) => "#" + s[0] === location.hash),
  );
  const [id, title, year, question, story, label, lo, hi, value, options] =
    studies[idx];
  picker.value = id;
  stopPlayback();
  $("#visual").classList.toggle(
    "scrub",
    [0, 6, 15, 16, 17, 18, 21].includes(id),
  );
  option = 0;
  $("#meta").textContent = year;
  const real = [15, 16, 17, 18, 21].includes(id);
  $(".mock").textContent = real ? "Original project output" : "Simulated demo";
  $("footer small").textContent = real
    ? "Original project output"
    : "Simulated data";

  const images = {
    valley: ["Tunnel_view_(5957083048).jpg", "Tim Wilson", "by"],
    desert: ["DirtRoadPaintedDesert.JPG", "Jan Kronsell", ""],
    brain: ["MRI_brain_sagittal_section.jpg", "everyone’s idle", "by-sa"],
    stop: ["Stop_sign_us.jpg", "Dori", ""],
  };
  const list =
    {
      22: ["valley", "desert"],
      0: ["valley"],
      1: ["stop"],

      8: ["valley", "stop"],
      9: ["desert", "valley"],
    }[id] || [];
  $("#credit").innerHTML =
    list
      .map((n) => {
        let [url, by, lic] = images[n];
        return (
          '<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:' +
          url +
          '">' +
          by +
          "</a> · " +
          (lic
            ? '<a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/' +
              lic +
              '/2.0/">CC ' +
              lic.toUpperCase() +
              " 2.0</a>"
            : "Public domain")
        );
      })
      .join(" / ") +
    (list.length ? " · Cropped or overlaid for illustration" : "");
  $("h1").textContent = question;
  $("#context").textContent = story;
  $("label").textContent = label;
  input.min = lo;
  input.max = hi;
  input.value = value;
  $("#options").replaceChildren(
    ...options.map((t, i) => {
      let b = document.createElement("button");
      b.textContent = t;
      b.onclick = () => {
        if (id === 6) input.value = i ? 0 : 60;
        else if (id === 1) input.value = i;
        else option = i;
        drawStudy();
      };
      return b;
    }),
  );
  extra(id);
  $("#notes").innerHTML = renderTechnical(id);
  const next = studies[(idx + 1) % studies.length];
  $("#next").textContent = "Next · " + next[1] + " →";
  $("#next").onclick = () => (location.hash = next[0]);
  drawStudy();
}
function drawStudy() {
  let s = studies[idx],
    [art, out, caption] = s[10](+input.value, option);
  $("#visual").innerHTML =
    '<svg viewBox="0 0 640 340" role="img" aria-label="' +
    s[1] +
    " · " +
    out +
    '">' +
    art +
    "</svg>";
  $("output").textContent = out;
  $("#feedback").textContent = caption;
  if (s[0] !== 6)
    document
      .querySelectorAll("#options button:not(#run)")
      .forEach((b, i) =>
        b.setAttribute(
          "aria-pressed",
          i === (s[0] === 1 ? +input.value : option),
        ),
      );
}
picker.onchange = () => (location.hash = picker.value);
input.oninput = () => {
  stopPlayback();
  drawStudy();
};
window.onhashchange = loadStudy;
loadStudy();
// Drag directly across a scene or use the accessible range control.
const visual = $("#visual");
function scrub(e) {
  if (![0, 6, 15, 16, 17, 18, 21].includes(studies[idx][0])) return;
  const bounds = visual.getBoundingClientRect();
  input.value = Math.round(
    (Number(input.max) * (e.clientX - bounds.left)) / bounds.width,
  );
  drawStudy();
}
visual.onpointerdown = (e) => {
  if (![0, 6, 15, 16, 17, 18, 21].includes(studies[idx][0])) return;
  visual.setPointerCapture(e.pointerId);
  scrub(e);
};
visual.onpointermove = (e) => {
  if (visual.hasPointerCapture(e.pointerId)) scrub(e);
};

if (location.search.includes("embed")) {
  document.body.classList.add("embed");
  new ResizeObserver(() =>
    parent.postMessage(
      { height: Math.ceil(document.body.getBoundingClientRect().height) + 6 },
      "*",
    ),
  ).observe(document.body);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") parent.postMessage({ closeStudy: true }, "*");
  });
}
