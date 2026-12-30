/* =========================================================
   Manoj Krishna — portfolio v2 ("building things, staying curious")
   Edit the DATA section to update skills, certs and projects.
   ========================================================= */

/* ---------------- DATA ---------------- */
const SKILLS = [
  { name: "Machine Learning",        ns: "ai", icon: "fa-solid fa-brain", color: "#ecebe6", level: "intermediate", desc: "Building and evaluating models in Python: data prep, supervised learning and model tuning." },
  { name: "Artificial Intelligence", ns: "ai", icon: "fa-solid fa-robot", color: "#ecebe6", level: "intermediate", desc: "Microsoft Azure AI Fundamentals certified: computer vision, NLP and generative AI services on the cloud." },
  { name: "Deep Learning",           ns: "ai", icon: "fa-solid fa-network-wired",       color: "#fff", level: "intermediate", desc: "Neural networks (CNNs, RNNs), training loops, regularization and evaluating model performance." },
  { name: "TensorFlow / Keras",      ns: "ai", icon: "fa-solid fa-layer-group",         color: "#fff", level: "intermediate", desc: "Building, training and saving deep learning models with TensorFlow and the Keras API." },
  { name: "Scikit-learn",            ns: "ai", icon: "fa-solid fa-chart-line",          color: "#fff", level: "intermediate", desc: "Classical ML: regression, classification, clustering, pipelines and cross-validation." },
  { name: "Pandas & NumPy",          ns: "ai", icon: "fa-solid fa-table",               color: "#fff", level: "proficient",   desc: "Data cleaning, wrangling and numerical computing to prepare datasets for analysis and models." },
  { name: "NLP",                     ns: "ai", icon: "fa-solid fa-comments",            color: "#fff", level: "intermediate", desc: "Text preprocessing, embeddings and language services such as sentiment analysis and entity extraction." },
  { name: "Computer Vision",         ns: "ai", icon: "fa-solid fa-eye",                 color: "#fff", level: "intermediate", desc: "Image classification and object detection, including cloud vision services." },
  { name: "Generative AI & LLMs",    ns: "ai", icon: "fa-solid fa-wand-magic-sparkles", color: "#fff", level: "intermediate", desc: "Prompt engineering, LLM APIs and building GenAI features on cloud platforms." },
  { name: "AWS",          ns: "cloud",   icon: "fa-brands fa-aws",      color: "#ff9900", level: "proficient",   desc: "Deploying and managing scalable cloud infrastructure, optimizing for performance and cost." },
  { name: "Google Cloud", ns: "cloud",   icon: "fa-brands fa-google",   color: "#4285f4", level: "proficient",   desc: "Associate Cloud Engineer — deploying and operating solutions on GCP for scalability and reliability." },
  { name: "Java",         ns: "backend", icon: "fa-brands fa-java",     color: "#e76f00", level: "intermediate", desc: "Object-oriented design and building robust applications." },
  { name: "Spring Boot",  ns: "backend", icon: "fa-solid fa-leaf",      color: "#6db33f", level: "proficient",   desc: "Building scalable services with Spring Boot and integrating with other technologies." },
  { name: "Python",       ns: "backend", icon: "fa-brands fa-python",   color: "#ffd43b", level: "proficient",   desc: "Leveraging modern Python for efficient application development and problem-solving." },
  { name: "JavaScript",   ns: "web",     icon: "fa-brands fa-js",       color: "#f7df1e", level: "intermediate", desc: "Dynamic web applications with modern ES6+ features." },
  { name: "HTML",         ns: "web",     icon: "fa-brands fa-html5",    color: "#e34f26", level: "proficient",   desc: "Structured, semantic pages following modern standards." },
  { name: "CSS",          ns: "web",     icon: "fa-brands fa-css3-alt", color: "#2965f1", level: "proficient",   desc: "Responsive layouts, modern techniques and cross-browser styling." },
  { name: "SQL",          ns: "tools",   icon: "fa-solid fa-database",  color: "#3ee6ff", level: "proficient",   desc: "Designing relational schemas, writing complex queries, keeping data consistent and fast." },
  { name: "Git",          ns: "tools",   icon: "fa-brands fa-git-alt",  color: "#f05032", level: "proficient",   desc: "Version control, branching, merging and collaborative workflows." },
];

const CERTS = [
  { name: "Microsoft Certified: Azure AI Fundamentals",         issuer: "Microsoft · AI-900",     cat: "AI / ML",    date: "Mar 2023", img: "img/ai-900.jpg",                 url: "" },
  { name: "AWS Certified Cloud Practitioner",                   issuer: "Amazon Web Services",    cat: "CLOUD",      date: "Jun 2023", img: "img/aws.jpg",                    url: "https://www.credly.com/badges/0d1503d9-b4d9-477c-8125-ecea75fbc01e/public_url" },
  { name: "Google Associate Cloud Engineer",                    issuer: "Google Cloud",           cat: "CLOUD",      date: "Mar 2024", img: "img/AssociateCloudEngineer.png", url: "https://www.credly.com/badges/d0d35fbf-725c-4c9a-8397-04fd9fa9e6da/public_url" },
  { name: "OCI 2023 Certified Architect Associate",             issuer: "Oracle",                 cat: "CLOUD",      date: "Sep 2023", img: "img/oracle%20asso.jpg",          url: "" },
  { name: "OCI 2022 Certified Foundations Associate",           issuer: "Oracle",                 cat: "CLOUD",      date: "Jun 2023", img: "img/oracle%20found.jpg",         url: "" },
  { name: "Aviatrix Multicloud Network Associate",              issuer: "Aviatrix",               cat: "NETWORKING", date: "",         img: "img/av.jpg",                     url: "https://www.credly.com/badges/22a2fcbd-4d2b-4d80-8042-d8be4f6c9861/public_url" },
  { name: "Red Hat Certified Enterprise Application Developer", issuer: "Red Hat · EX183",        cat: "ENTERPRISE", date: "Sep 2023", img: "img/redhat.jpg",                 url: "https://www.credly.com/badges/95c0265d-f6ec-4b64-bd33-07e6490c1d54/public_url" },
  { name: "Certified Essentials RPA Professional",              issuer: "Automation Anywhere",    cat: "AUTOMATION", date: "2023",     img: "img/automation.png",             url: "" },
  { name: "Full Stack Open",                                    issuer: "University of Helsinki", cat: "WEB",        date: "",         img: "img/full%20stack.jpeg",          url: "" },
];
// TODO: paste verify links into url: "" above where you have them

// Add your projects here. state: "live" | "building"
const PROJECTS = [
  {
    name: "air-strings", state: "live",
    desc: "Pinch and stretch your hands to draw virtual strings, then sweep a finger across them to play. Each pluck triggers a note and a burst of petals. You can also play with a mouse.",
    stack: ["JavaScript", "MediaPipe", "Web Audio", "Canvas"],
    live: "https://airrstring.netlify.app/", cta: "Play Air Strings",
  },
  {
    name: "portfolio-v2", state: "live",
    desc: "This site. A neural-network themed portfolio with a training boot sequence, an interactive network map, a working terminal and an animated GPU crew — zero frameworks.",
    stack: ["HTML", "CSS", "JavaScript", "Canvas", "Netlify"],
    live: "https://manoojkrishna.netlify.app", repo: "https://github.com/manoojkrishna/Portfolio",
  },
];

const ROLES = ["machine learning", "deep learning", "computer vision", "nlp & llms", "building things", "staying curious"];
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* ---------------- SOUND + VIBRATION ----------------
   Every sound is synthesised with the Web Audio API (no audio files to load).
   Sounds only ever play right after a click or tap, and the speaker button in
   the nav turns sound and vibration off (remembered in this browser). */
const sfx = (() => {
  let ctx = null, master = null, on = true;
  try { on = localStorage.getItem("sfx") !== "off"; } catch (e) {}
  const audio = () => {
    if (!on) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = .5; master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };
  const buzz = p => { if (on && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };
  // one oscillator note with a quick envelope and an optional pitch slide
  function tone({ f = 440, to = f, dur = .15, type = "sine", vol = .3, at = 0, filter = 0, q = 1 }) {
    const c = audio(); if (!c) return;
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (filter) { const bq = c.createBiquadFilter(); bq.type = "bandpass"; bq.frequency.value = filter; bq.Q.value = q; o.connect(bq); node = bq; }
    node.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
  }
  // a burst of filtered noise (whooshes, crunches, page flips)
  function noise({ dur = .2, vol = .25, at = 0, type = "bandpass", f = 1200, to = f, q = 1 }) {
    const c = audio(); if (!c) return;
    const t = c.currentTime + at, len = Math.ceil(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(), bq = c.createBiquadFilter(), g = c.createGain();
    src.buffer = buf; bq.type = type; bq.Q.value = q;
    bq.frequency.setValueAtTime(f, t); bq.frequency.exponentialRampToValueAtTime(Math.max(40, to), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bq); bq.connect(g); g.connect(master); src.start(t); src.stop(t + dur + .05);
  }
  // the real recorded bark (assets/Dogbark.wav): three barks at these spots [start, length] in seconds.
  // Played with a plain <audio> element so it works from Netlify, a local server, or a double-clicked file.
  const BARKS = [[.65, .42], [2.74, .88], [5.34, .72]];
  let barkNext = -1;
  const barkSrc = new Audio("assets/Dogbark.wav");
  barkSrc.preload = "auto";
  let barkStop = 0;
  function realBark(which) {
    if (!on) return true;
    const i = which ?? (barkNext = (barkNext + 1) % BARKS.length), [off, len] = BARKS[i];
    const a = barkSrc;
    const fallback = () => { woof(0); woof(.2, 1.06); };
    clearTimeout(barkStop);
    try { a.pause(); } catch (e) {}
    if (a.readyState >= 1) { try { a.currentTime = off; } catch (e) {} }
    else a.addEventListener("loadedmetadata", () => { try { a.currentTime = off; } catch (e) {} }, { once: true });
    // play() is called right inside the tap, which phones require for sound
    const p = a.play();
    if (p && p.catch) p.catch(fallback);
    const arm = () => { clearTimeout(barkStop); barkStop = setTimeout(() => a.pause(), len * 1000 + 60); };
    if (a.readyState >= 3) arm(); else a.addEventListener("playing", arm, { once: true });
    return true;
  }

  const woof = (at = 0, pitch = 1) => {
    tone({ f: 520 * pitch, to: 240 * pitch, dur: .16, type: "sawtooth", vol: .35, at, filter: 950, q: 1.4 });
    tone({ f: 260 * pitch, to: 140 * pitch, dur: .14, type: "square", vol: .12, at, filter: 600, q: 1 });
    noise({ dur: .08, vol: .12, at, f: 1800, q: .8 });
  };
  const S = {
    bark() { realBark(); buzz([40, 60, 40]); },
    woof() { realBark(0); buzz(30); },
    throw() { noise({ dur: .35, vol: .22, f: 500, to: 2400, q: 1.2 }); buzz(15); },
    bounce(v = 1) { tone({ f: 170, to: 70, dur: .12, vol: .35 * v }); noise({ dur: .05, vol: .08 * v, type: "lowpass", f: 900 }); buzz(Math.round(18 * v)); },
    pickup() { tone({ f: 300, to: 200, dur: .08, type: "triangle", vol: .2 }); },
    flip() { noise({ dur: .07, vol: .18, type: "highpass", f: 2500 }); noise({ dur: .07, vol: .14, type: "highpass", f: 3200, at: .09 }); buzz(12); },
    spin() { tone({ f: 180, to: 420, dur: .5, type: "triangle", vol: .12 }); tone({ f: 420, to: 160, dur: .7, type: "triangle", vol: .1, at: .5 }); buzz([10, 40, 10, 40, 10]); },
    roar() { tone({ f: 140, to: 55, dur: .6, type: "sawtooth", vol: .3, filter: 400, q: .8 }); noise({ dur: .55, vol: .16, type: "lowpass", f: 700, to: 200 }); buzz([80, 30, 60]); },
    crunch() { [0, .08, .17].forEach(at => noise({ dur: .06, vol: .25, type: "highpass", f: 1400, at })); buzz([15, 50, 15, 50, 15]); },
    disk() { tone({ f: 900, dur: .03, type: "square", vol: .1 }); tone({ f: 120, to: 160, dur: .45, type: "square", vol: .05, at: .05, filter: 500 }); buzz(20); },
    hi() { tone({ f: 520, to: 700, dur: .09, type: "triangle", vol: .22 }); tone({ f: 700, to: 900, dur: .11, type: "triangle", vol: .2, at: .1 }); buzz(15); },
    meow(p = 1) { tone({ f: 560 * p, to: 900 * p, dur: .18, type: "triangle", vol: .22 }); tone({ f: 900 * p, to: 480 * p, dur: .28, type: "triangle", vol: .2, at: .17 }); buzz(20); },
    pulse() { tone({ f: 180, to: 760, dur: .28, vol: .16 }); tone({ f: 360, to: 1500, dur: .22, vol: .06, at: .02 }); buzz(18); },
    chime() { tone({ f: 784, dur: .35, vol: .2 }); tone({ f: 1175, dur: .5, vol: .18, at: .1 }); tone({ f: 1568, dur: .6, vol: .12, at: .2 }); buzz([20, 40, 30]); },
    click() { tone({ f: 1200, to: 900, dur: .04, type: "square", vol: .06 }); },
  };
  const api = {};
  Object.keys(S).forEach(k => (api[k] = (...a) => { if (on) try { S[k](...a); } catch (e) {} }));
  api.enabled = () => on;
  api.set = v => { on = v; try { localStorage.setItem("sfx", v ? "on" : "off"); } catch (e) {} if (v) api.click(); };
  return api;
})();

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];


/* ---------------- COPY DETECTION ----------------
   If this site is served from anywhere other than its real home, show a banner
   pointing visitors to the original. Add a custom domain to OWN_HOSTS when you get one. */
const ORIGINAL_URL = "https://manoojkrishna.netlify.app/";
const OWN_HOSTS = ["manoojkrishna.netlify.app"];
(function cloneGuard() {
  const h = location.hostname.toLowerCase();
  const own = h === "" || h === "localhost" || h === "127.0.0.1" || h === "[::1]" ||
    OWN_HOSTS.some(d => h === d || h === "www." + d || h.endsWith("--" + d));   // includes Netlify deploy previews
  if (own) return;
  document.title = "[COPY] " + document.title;
  console.warn("This is an unauthorised copy of Dondapati Manoj Krishna's portfolio. Original: " + ORIGINAL_URL);
  const show = () => {
    const bar = document.createElement("div");
    bar.className = "clone-bar";
    bar.setAttribute("role", "alert");
    const msg = document.createElement("span");
    msg.textContent = "⚠ This is a copy of Manoj Krishna's portfolio. ";
    const a = document.createElement("a");
    a.href = ORIGINAL_URL; a.textContent = "Visit the original →"; a.rel = "noopener";
    bar.append(msg, a);
    document.body.prepend(bar);
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", show) : show();
})();

/* ---------------- WAKE-UP SOUND (plays with the loading screen) ----------------
   Tries to play straight away. Browsers often block sound until the visitor has
   interacted, so in that case the boot screen shows "press any key / tap to wake
   up" and starts the sound (and the synced animation) on that tap.
   The nav's mute button turns it off too. */
function wakeSound() {
  const res = { audio: null, started: Promise.resolve(false) };
  if (!sfx.enabled()) return res;
  const a = new Audio("assets/wakeup.mp3");
  a.preload = "auto"; a.volume = .7;
  res.audio = a;
  const p = a.play();
  res.started = p && p.then ? p.then(() => true, () => false) : Promise.resolve(true);
  return res;
}

/* ---------------- BOOT: live sound-wave line ----------------
   Draws an oscilloscope-style line whose height follows the loudness of
   assets/wakeup.mp3 (sampled every 25 ms below), keyed to the audio clock. */
const WAKE_ENV = [0,0,28,5,3,1,1,1,0,0,0,8,64,7,5,3,2,2,2,1,1,1,1,1,0,0,3,28,21,18,18,19,18,17,17,18,18,17,18,17,17,19,20,20,18,18,24,21,21,18,21,21,20,18,19,20,19,18,19,21,19,18,17,18,20,19,21,23,23,22,21,22,20,18,18,19,19,17,18,19,17,17,16,17,15,15,16,18,18,18,18,17,18,18,18,19,19,19,19,18,19,17,19,21,18,18,22,23,22,21,22,21,20,17,19,20,24,26,34,37,50,41,15,22,16,11,30,46,62,63,79,99,19,11,8,10,9,42,48,55,54,55,43,28,35,30,16,13,14,13,24,24,27,28,25,14,10,16,7,6,5,4,4,3,3,3,4,5,14,11,7,0,0,0,0];
function bootWave(cv) {
  const ctx = cv.getContext("2d");
  let audio = null, running = true, flashT = 0, t = 0;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
    cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size(); addEventListener("resize", size);
  const level = () => {
    if (!audio) return 0;
    const i = Math.floor(audio.currentTime / .025);
    return (WAKE_ENV[i] || 0) / 99;
  };
  (function draw() {
    if (!running) return;
    t += .016;
    const W = cv.clientWidth, H = cv.clientHeight, mid = H / 2;
    const a = Math.min(1, level() * 1.6), amp = 4 + a * H * .42;
    ctx.clearRect(0, 0, W, H);
    // faint centre line
    ctx.strokeStyle = "rgba(57,255,122,.12)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(W, mid); ctx.stroke();
    // the wave: a few mixed sines, tapered at both ends
    const glow = flashT > 0 ? 1 : .55 + a * .45;
    ctx.strokeStyle = `rgba(57,255,122,${glow})`; ctx.lineWidth = 1.6 + a * 1.4;
    ctx.shadowColor = "rgba(57,255,122,.8)"; ctx.shadowBlur = 8 + a * 18 + flashT * 30;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 3) {
      const u = x / W, taper = Math.sin(u * Math.PI);
      const y = mid + taper * amp * (
        Math.sin(u * 22 + t * 9) * .55 + Math.sin(u * 57 - t * 14) * .3 * a + Math.sin(u * 9 + t * 3) * .25);
      x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke(); ctx.shadowBlur = 0;
    flashT = Math.max(0, flashT - .03);
    requestAnimationFrame(draw);
  })();
  return {
    follow(a) { audio = a; cv.classList.add("is-live"); },
    flash() { flashT = 1; },
    stop() { running = false; removeEventListener("resize", size); },
  };
}

/* Delaunay triangulation (Bowyer–Watson) — used to cut natural-looking glass shards */
function delaunay(points) {
  const big = 1e5;
  const st = [[-big, -big], [big * 2, -big], [-big, big * 2]];
  let tris = [[st[0], st[1], st[2]]];
  const circ = t => {
    const [a, b, c] = t, d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
    const a2 = a[0] * a[0] + a[1] * a[1], b2 = b[0] * b[0] + b[1] * b[1], c2 = c[0] * c[0] + c[1] * c[1];
    const ux = (a2 * (b[1] - c[1]) + b2 * (c[1] - a[1]) + c2 * (a[1] - b[1])) / d;
    const uy = (a2 * (c[0] - b[0]) + b2 * (a[0] - c[0]) + c2 * (b[0] - a[0])) / d;
    return [ux, uy, (a[0] - ux) ** 2 + (a[1] - uy) ** 2];
  };
  tris = tris.map(t => (t.c = circ(t), t));
  for (const p of points) {
    const bad = tris.filter(t => (p[0] - t.c[0]) ** 2 + (p[1] - t.c[1]) ** 2 < t.c[2]);
    const edges = [];
    bad.forEach(t => [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]].forEach(e => {
      const i = edges.findIndex(f => (f[0] === e[0] && f[1] === e[1]) || (f[0] === e[1] && f[1] === e[0]));
      i >= 0 ? edges.splice(i, 1) : edges.push(e);
    }));
    tris = tris.filter(t => !bad.includes(t));
    edges.forEach(e => { const t = [e[0], e[1], p]; t.c = circ(t); tris.push(t); });
  }
  return tris.filter(t => !t.some(v => st.includes(v))).map(t => [t[0], t[1], t[2]]);
}

/* ---------------- GLASS SHATTER ----------------
   Takes a picture of the loading screen (black glass + its text) and breaks it
   into pieces that fall away under gravity, centre first. No crack lines or flash.
   Calls done() once the screen behind is uncovered. */
function glassShatter(screenEl, ix, iy, done = () => {}) {
  const W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, 1.5);
  // 1. snapshot: black glass with the boot text drawn where it was
  const snap = document.createElement("canvas");
  snap.width = W * dpr; snap.height = H * dpr;
  const sc = snap.getContext("2d"); sc.scale(dpr, dpr);
  sc.fillStyle = "#000"; sc.fillRect(0, 0, W, H);
  const log = $("#boot-log", screenEl);
  if (log) {
    const cs = getComputedStyle(log), r = log.getBoundingClientRect();
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.9;
    sc.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    sc.textBaseline = "top";
    log.innerText.split("\n").forEach((line, i) => {
      sc.fillStyle = /Training complete/.test(line) ? "#39ff7a" : "rgba(255,255,255,.88)";
      sc.fillText(line, r.left, r.top + i * lh + (lh - parseFloat(cs.fontSize)) / 2);
    });
  }
  // 2. cut the glass into irregular shards: random points, dense near the impact,
  //    joined into triangles (Delaunay) — no rings, no grid
  const maxR = Math.hypot(Math.max(ix, W - ix), Math.max(iy, H - iy));
  const pts = [[ix, iy]];
  for (let i = 0; i < 90; i++) {
    const a = Math.random() * Math.PI * 2, d = maxR * Math.pow(Math.random(), 1.9);
    pts.push([ix + Math.cos(a) * d, iy + Math.sin(a) * d]);
  }
  const step = 220;
  for (let x = 0; x <= W; x += step) pts.push([x, -2], [x, H + 2]);
  for (let y = step; y < H; y += step) pts.push([-2, y], [W + 2, y]);
  pts.push([W + 2, -2], [W + 2, H + 2], [-2, H + 2]);
  const tris = delaunay(pts);
  // real broken glass isn't all triangles: join about half of the neighbouring pairs into 4-sided pieces
  const used = new Set(), polys = [];
  tris.forEach((t, i) => {
    if (used.has(i)) return;
    used.add(i);
    if (Math.random() < .55) {
      for (let j = i + 1; j < tris.length; j++) {
        if (used.has(j)) continue;
        const shared = t.filter(v => tris[j].includes(v));
        if (shared.length !== 2) continue;
        const r1 = t.find(v => !shared.includes(v)), r2 = tris[j].find(v => !shared.includes(v));
        used.add(j); polys.push([r1, shared[0], r2, shared[1]]);
        return;
      }
    }
    polys.push(t);
  });
  const shards = polys.map(poly => {
    const cx = poly.reduce((s, v) => s + v[0], 0) / poly.length, cy = poly.reduce((s, v) => s + v[1], 0) / poly.length;
    const dx = cx - ix, dy = cy - iy, dist = Math.hypot(dx, dy) || 1, near = 1 / (1 + dist / 90);
    return {
      poly, cx, cy,
      // only a small kick away from the impact (strongest right at it); gravity does the rest
      vx: dx / dist * (30 + 380 * near) * (.6 + Math.random() * .8),
      vy: dy / dist * (30 + 380 * near) * (.6 + Math.random() * .8) - 40 * Math.random(),
      vr: (Math.random() - .5) * 2.2,                 // gentle in-plane turn
      flip: (Math.random() - .5) * 9,                 // 3D tumble speed (squash on one axis)
      flipAxis: Math.random() * Math.PI,
      // pieces near the impact fall first; the outer ones hang on a moment, then let go
      delay: (dist / maxR) * .42 + Math.random() * .1,
      g: 1500 + Math.random() * 700,
    };
  });
  // the glass is just the screen picture (no white crack lines)
  const glass = snap;

  // every piece gets its own small pre-drawn image, so each frame only moves small pictures
  function sprite(sh) {
    if (sh.img) return;
    const xs = sh.poly.map(v => v[0]), ys = sh.poly.map(v => v[1]);
    const x0 = Math.floor(Math.min(...xs)) - 1, y0 = Math.floor(Math.min(...ys)) - 1;
    const w = Math.ceil(Math.max(...xs)) + 1 - x0, h = Math.ceil(Math.max(...ys)) + 1 - y0;
    const c = document.createElement("canvas");
    c.width = Math.max(1, w * dpr); c.height = Math.max(1, h * dpr);
    const g = c.getContext("2d");
    g.scale(dpr, dpr); g.translate(-x0, -y0);
    g.beginPath(); g.moveTo(sh.poly[0][0], sh.poly[0][1]);
    for (let i = 1; i < sh.poly.length; i++) g.lineTo(sh.poly[i][0], sh.poly[i][1]);
    g.closePath();
    g.save(); g.clip();
    // copy only this piece's small patch of the glass, not the whole screen
    g.drawImage(glass, x0 * dpr, y0 * dpr, w * dpr, h * dpr, x0, y0, w, h);
    g.restore();
    g.strokeStyle = "rgba(255,255,255,.05)"; g.lineWidth = .6; g.stroke();   // the thin bright edge of broken glass
    sh.img = c; sh.x0 = x0; sh.y0 = y0; sh.w = w; sh.h = h;
  }
  // fall order: centre first, edges last
  const order = shards.slice().sort((p, q) => p.delay - q.delay);
  let built = 0;

  // 3. draw: the glass holds for a moment, then the pieces fall
  const cv = document.createElement("canvas");
  cv.className = "glass-shatter"; cv.setAttribute("aria-hidden", "true");
  cv.width = W * dpr; cv.height = H * dpr;
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
  const t0 = performance.now(), CRACK = .1, LOOSEN = .07;
  let uncovered = false;
  function hold() { ctx.drawImage(glass, 0, 0, W, H); }
  function frame(now) {
    // the browser's frame clock can start a hair before t0: never let time go negative
    const t = Math.max(0, (now - t0) / 1000);
    ctx.clearRect(0, 0, W, H);
    if (t < CRACK) {
      hold();
      // prepare the piece images a few at a time during the brief hold (no freeze later)
      const target = Math.min(order.length, Math.ceil((t / CRACK) * order.length * .45));   // the rest are prepared as they start to fall
      while (built < target) sprite(order[built++]);
      return requestAnimationFrame(frame);
    }
    if (!uncovered) { uncovered = true; done(); }
    const ft = t - CRACK;
    // the glass that is still hanging, drawn in one go, with holes where pieces have left
    ctx.drawImage(glass, 0, 0, W, H);
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "#000";                       // any opaque colour: this cuts the holes
    ctx.beginPath();
    let moving = 0;
    for (const sh of order) {
      if (ft < sh.delay - LOOSEN) break;
      moving++;
      ctx.moveTo(sh.poly[0][0], sh.poly[0][1]);
      for (let i = 1; i < sh.poly.length; i++) ctx.lineTo(sh.poly[i][0], sh.poly[i][1]);
      ctx.closePath();
    }
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    // the pieces on the move
    let alive = moving < order.length;
    for (let k = 0; k < moving; k++) {
      const sh = order[k];
      sprite(sh);
      const lt = ft - sh.delay;
      let x, y, rot = 0, sy = 1;
      if (lt < 0) {
        // loosening: a tiny settle as the piece breaks free
        const q = (lt + LOOSEN) / LOOSEN;
        x = Math.sin(q * 9 + sh.cx) * .8; y = q * q * 1.6;
      } else {
        x = sh.vx * lt; y = 1.6 + sh.vy * lt + .5 * sh.g * lt * lt;    // small kick, then smooth gravity
        rot = sh.vr * lt;
        sy = Math.max(.06, Math.abs(Math.cos(sh.flip * lt)));        // tumbling in 3D
        if (sh.cy + y - 220 > H || lt > 2.6) continue;
      }
      alive = true;
      ctx.save();
      ctx.globalAlpha = lt > 1.5 ? Math.max(0, 1 - (lt - 1.5) / .9) : 1;
      ctx.translate(sh.cx + x, sh.cy + y);
      if (rot || sy !== 1) { ctx.rotate(rot + sh.flipAxis); ctx.scale(1, sy); ctx.rotate(-sh.flipAxis); }
      ctx.drawImage(sh.img, sh.x0 - sh.cx, sh.y0 - sh.cy, sh.w, sh.h);
      ctx.restore();
    }
    if (alive) requestAnimationFrame(frame); else cv.remove();
  }
  requestAnimationFrame(frame);
  // safety net: if animation frames never run (e.g. a background tab), still uncover the site
  setTimeout(() => { if (!uncovered) { uncovered = true; done(); cv.remove(); } }, 3000);
}

/* ---------------- BOOT SEQUENCE ---------------- */
function boot() {
  const el = $("#boot"), log = $("#boot-log");
  let seen = false;
  try { seen = sessionStorage.getItem("booted") === "1"; } catch (e) {}
  if (seen || prefersReduced) { el.remove(); return Promise.resolve(); }

  document.body.classList.add("is-booting");
  const wake = wakeSound();
  // old-monitor look + a live sound-wave line
  el.insertAdjacentHTML("afterbegin", '<div class="boot__crt" aria-hidden="true"></div><canvas class="boot__wave" aria-hidden="true"></canvas>');
  const wave = bootWave($(".boot__wave", el));
  const lines = [
    ['<span class="c-muted">$</span> python train.py --model manoj-krishna --curiosity max', 260],
    ['<span class="c-muted">Loading dataset</span> education/latrobe v2025 ...', 220],
    ['data.la_trobe: <span class="c-warn">streaming</span> [Masters] · kl_university: <span class="c-ok">loaded</span> [B.Tech Hons]', 200],
    [`features: <span class="c-ok">${SKILLS.length} skills embedded</span> (python, tensorflow, scikit-learn, nlp, cv, llms ...)`, 180],
    ['checkpoints: <span class="c-ok">9 restored</span> (Azure AI, AWS, GCP, OCI, Red Hat, ...)', 180],
    ['epoch 1/3  ████░░░░░░  loss 0.842  · <span class="c-muted">building things</span>', 160],
    ['epoch 2/3  ███████░░░  loss 0.317  · <span class="c-muted">asking why</span>', 160],
    ['epoch 3/3  ██████████  loss 0.041  · <span class="c-muted">staying curious</span>', 200],
    ['', 80],
    ['<span class="c-ok">Training complete!</span> accuracy 97.4% · 1 engineer ready for inference.', 380],
  ];
  let cancelled = false;
  // ends the loading screen; e (optional) is the tap/click, so the glass breaks where it was hit
  const finish = e => {
    if (cancelled) return;
    cancelled = true;
    try { sessionStorage.setItem("booted", "1"); } catch (err) {}
    if (typeof wave !== "undefined") wave.stop();
    const reveal = () => {
      document.body.classList.remove("is-booting");
      // the big finish: the neuron sphere bursts and re-forms, the name sweeps in
      window.dispatchEvent(new Event("field:burst"));
      document.body.classList.add("is-woken");
      setTimeout(() => document.body.classList.remove("is-woken"), 2200);
      resolveBoot();
    };
    if (prefersReduced) {
      el.classList.add("is-done"); setTimeout(() => el.remove(), 700); reveal();
      return;
    }
    const ix = e && e.clientX ? e.clientX : innerWidth / 2, iy = e && e.clientY ? e.clientY : innerHeight / 2;
    // shatter the screen: the glass canvas covers it, so the real boot screen can go at once
    glassShatter(el, ix, iy, () => { el.remove(); reveal(); });
  };
  let resolveBoot;
  const p = new Promise(r => (resolveBoot = r));
  let gated = false, gateStart = 0;
  const skipBtn = $("#boot-skip");
  skipBtn.addEventListener("click", e => { e.stopPropagation(); finish(e); });
  const onInput = e => {
    if (cancelled) return;
    if (gated) return startFromGate();
    if (performance.now() - gateStart < 900) return;   // the same tap/Enter that woke it up
    finish(e);
  };
  el.addEventListener("click", onInput);
  window.addEventListener("keydown", function k(e) {
    if (cancelled) return window.removeEventListener("keydown", k);
    onInput(e);
  });

  // the normal, quick timeline (used when the sound can't play)
  async function plain() {
    for (const [html, wait] of lines) {
      if (cancelled) return;
      log.innerHTML += html + "\n";
      await new Promise(r => setTimeout(r, wait));
    }
    setTimeout(finish, 250);
  }
  // the timeline matched to assets/wakeup.mp3:
  //   0.05–0.3 s power-switch clicks · 0.65–2.85 s warm-up hum · 3.27 s big hit · 3.45 s second hit · ends ≈3.9 s
  function synced(audio) {
    wave.follow(audio);
    const cues = [[.28, () => el.classList.add("is-power")]];
    const body = lines.slice(0, -1).filter(([h]) => h);
    body.forEach(([html], i) => cues.push([.7 + i * (2.85 - .7) / (body.length - 1), () => { log.innerHTML += html + "\n"; }]));
    cues.push([2.95, () => el.classList.add("is-charge")]);
    cues.push([3.24, () => {
      log.innerHTML += "\n" + '<span class="boot__done">' + lines[lines.length - 1][0] + "</span>\n";
      el.classList.add("is-hit");
      wave.flash();
    }]);
    cues.push([3.45, finish]);
    let next = 0;
    const t0 = performance.now();
    (function tick() {
      if (cancelled) return;
      // follow the audio clock; fall back to wall time if the audio stalls
      const t = Math.max(audio.currentTime, audio.paused ? (performance.now() - t0) / 1000 : 0);
      while (next < cues.length && t >= cues[next][0]) cues[next++][1]();
      if (next < cues.length) requestAnimationFrame(tick);
    })();
  }
  // sound blocked: pause on a "tap to wake up" prompt; that tap is allowed to start the sound
  let gateEl = null;
  function showGate() {
    gated = true;
    gateEl = document.createElement("button");
    gateEl.type = "button";
    gateEl.className = "boot__gate";
    gateEl.innerHTML = '<span class="boot__gate-key"><i class="fa-solid fa-power-off"></i></span><b>press to power on</b><small>🔊 sound on · or press any key</small>';
    el.appendChild(gateEl);
    skipBtn.textContent = "skip (no sound)";
  }
  function startFromGate() {
    gated = false; gateStart = performance.now();
    if (gateEl) { gateEl.classList.add("is-pressed"); setTimeout(() => gateEl && gateEl.classList.add("is-out"), 220); setTimeout(() => gateEl && gateEl.remove(), 600); }
    skipBtn.textContent = "skip ↵";
    const a = wake.audio;
    try { a.currentTime = 0; } catch (e) {}
    const pr = a.play();
    synced(a);
    if (pr && pr.catch) pr.catch(() => {});   // if it still fails, the timeline runs on wall-clock time
  }
  // wait a moment to learn whether the browser let the sound play
  Promise.race([wake.started, new Promise(r => setTimeout(() => r(false), 450))])
    .then(ok => {
      if (cancelled) return;
      if (ok && wake.audio) synced(wake.audio);
      else if (wake.audio) { try { wake.audio.pause(); } catch (e) {} showGate(); }
      else plain();
    });
  return p;
}

/* ---------------- PARTICLE FIELD (fixed, whole page) ----------------
   A 3D point cloud that morphs into a different shape per section.
   - motion trails + additive glow, twinkling glints, breathing noise
   - cursor: vortex swirl + repel, plexus lines to the cursor
   - click: splash; section change: scatter then re-gather
   - scroll speed adds turbulence; parallax star-dust layer behind
   - HUD trackers with live coordinates on the hero sphere */
let setFieldSection = () => {};
function field() {
  const c = $("#field"), ctx = c.getContext("2d");
  const o = $("#fieldfx"), fx = o.getContext("2d");          // overlay: crisp HUD lines/text (no trails)
  const mobile = window.matchMedia("(max-width: 820px)").matches;
  const N = mobile ? 3200 : 8500;
  const DUST = mobile ? 160 : 380;
  const rnd = (a = 1) => (Math.random() * 2 - 1) * a;

  /* --- shape generators --- */
  const gen = {
    sphere(a) {
      for (let i = 0; i < N; i++) {
        const y = rnd(1), r = Math.sqrt(1 - y * y), th = Math.random() * Math.PI * 2, k = 1 + rnd(.02);
        a.set([Math.cos(th) * r * k, y * k, Math.sin(th) * r * k], i * 3);
      }
    },
    ring(a) {
      for (let i = 0; i < N; i++) {
        const u = Math.random() * Math.PI * 2, v = Math.random() * Math.PI * 2, R = 1.1, r = .24 + rnd(.03);
        a.set([(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)], i * 3);
      }
    },
    helix(a) {
      for (let i = 0; i < N; i++) {
        const t = rnd(1.5), strand = i % 2, ang = t * 4.2 + strand * Math.PI;
        if (i % 9 === 0) { const f = Math.random(); a.set([Math.cos(ang) * .5 * (1 - 2 * f), t, Math.sin(ang) * .5 * (1 - 2 * f)], i * 3); }
        else a.set([Math.cos(ang) * .5 + rnd(.03), t + rnd(.02), Math.sin(ang) * .5 + rnd(.03)], i * 3);
      }
    },
    galaxy(a) {
      for (let i = 0; i < N; i++) {
        const t = Math.pow(Math.random(), .75), arm = i % 3;
        const ang = t * 5 + arm * (Math.PI * 2 / 3) + rnd(.35 * (1 - t) + .08), rad = t * 1.5 + .05;
        a.set([Math.cos(ang) * rad, rnd(.07 * (1.2 - t)), Math.sin(ang) * rad], i * 3);
      }
    },
    cube(a) {
      for (let i = 0; i < N; i++) {
        const f = i % 6, u = rnd(.8), v = rnd(.8), s = f % 2 ? .8 : -.8;
        a.set(f < 2 ? [s, u, v] : f < 4 ? [u, s, v] : [u, v, s], i * 3);
      }
    },
    brain(a) { // two lobes for the AI/ML vibe (used by skills on hover of ai chip)
      for (let i = 0; i < N; i++) {
        const y = rnd(1), r = Math.sqrt(1 - y * y), th = Math.random() * Math.PI * 2, side = i % 2 ? 1 : -1;
        const fold = 1 + .06 * Math.sin(th * 9 + y * 7);
        a.set([side * .38 + Math.cos(th) * r * .62 * fold, y * .72 * fold, Math.sin(th) * r * .9 * fold], i * 3);
      }
    },
    field(a) { for (let i = 0; i < N; i++) a.set([rnd(3.2), rnd(2.2), rnd(2)], i * 3); },
  };
  const shapes = {};
  for (const k in gen) { shapes[k] = new Float32Array(N * 3); gen[k](shapes[k]); }

  const SECTION = {
    home:     { shape: "sphere", x: mobile ? .5 : .7,  y: mobile ? .3 : .5, s: mobile ? .32 : .25, a: 1 },
    map:      { shape: "ring",   x: .5,                y: .55,              s: .36,                a: .55 },
    about:    { shape: "field",  x: .5,                y: .5,               s: .32,                a: .5 },
    edu:      { shape: "helix",  x: mobile ? .5 : .8,  y: .55,              s: .3,                 a: .75 },
    skills:   { shape: "galaxy", x: .5,                y: .55,              s: .36,                a: .5 },
    certs:    { shape: "cube",   x: mobile ? .5 : .85, y: .5,               s: .26,                a: .5 },
    projects: { shape: "brain",  x: mobile ? .5 : .8,  y: .5,               s: .3,                 a: .6 },
    contact:  { shape: "sphere", x: mobile ? .5 : .74, y: .5,               s: .26,                a: .9 },
  };
  let cur = SECTION.home, curId = "home";
  const view = { x: cur.x, y: cur.y, s: cur.s, a: 0 };

  const pos = new Float32Array(shapes.field);
  const off = new Float32Array(N * 2), vel = new Float32Array(N * 2);
  const speed = new Float32Array(N).map(() => .025 + Math.random() * .05);
  const phase = new Float32Array(N).map(() => Math.random() * Math.PI * 2);
  const glint = new Uint8Array(N).map(() => (Math.random() < .012 ? 1 : 0));
  const sx = new Float32Array(N), sy = new Float32Array(N), sz = new Float32Array(N), depthArr = new Float32Array(N);
  const bucket = new Uint8Array(N);
  const ALPHA = [.1, .24, .42, .65, .9];
  const dust = Array.from({ length: DUST }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), tw: Math.random() * 6 }));

  const trackers = (() => {
    const sp = shapes.sphere, out = [];
    let seed; do { seed = Math.floor(Math.random() * N); } while (sp[seed * 3] < .2 || sp[seed * 3 + 2] > 0);
    for (let i = 0; i < N && out.length < 7; i += 7) {
      const d = Math.hypot(sp[i * 3] - sp[seed * 3], sp[i * 3 + 1] - sp[seed * 3 + 1], sp[i * 3 + 2] - sp[seed * 3 + 2]);
      if (d < .75 && d > .15) out.push(i);
    }
    return out;
  })();

  let w, h, dpr, rotY = 0, rotX = .35, tRotY = 0, tRotX = .35, time = 0, lastScroll = scrollY, turb = 0;
  const mouse = { x: -9999, y: -9999, nx: 0, ny: 0, vx: 0, vy: 0 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    for (const [cv, cx] of [[c, ctx], [o, fx]]) { cv.width = w * dpr; cv.height = h * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
  }
  function impulse(x0, y0, radius, force) {
    for (let i = 0; i < N; i++) {
      const dx = sx[i] - x0, dy = sy[i] - y0, d = Math.hypot(dx, dy) || 1;
      if (d < radius) { const f = (1 - d / radius) * force; vel[i * 2] += dx / d * f; vel[i * 2 + 1] += dy / d * f; }
    }
  }
  setFieldSection = id => {
    if (!SECTION[id] || id === curId) return;
    curId = id; cur = SECTION[id];
    $("#hud-shape").textContent = cur.shape.toUpperCase();
    if (prefersReduced) return;
    // scatter, then each particle re-gathers at its own speed
    for (let i = 0; i < N * 3; i++) pos[i] += rnd(.35);
  };

  window.addEventListener("pointermove", e => {
    mouse.vx = e.clientX - (mouse.x < -999 ? e.clientX : mouse.x); mouse.vy = e.clientY - (mouse.y < -999 ? e.clientY : mouse.y);
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.nx = e.clientX / w * 2 - 1; mouse.ny = e.clientY / h * 2 - 1;
  });
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  // end of the loading screen: blow the sphere apart, then let it re-gather
  window.addEventListener("field:burst", () => {
    if (prefersReduced) return;
    impulse(w / 2, h / 2, Math.max(w, h) * 1.2, 46);
    for (let i = 0; i < N * 3; i++) pos[i] += rnd(.5);
  });
  window.addEventListener("pointerdown", e => {
    if (e.target.closest("a, button, input, .cli, .cert, .node, .lightbox")) return;
    impulse(e.clientX, e.clientY, 300, 22);
    // a soft "pulse" when someone pokes the neuron sphere (hero or empty background)
    if (e.target.closest(".hero") || e.target.matches("body, main, section, .section, .field")) sfx.pulse();
  });
  window.addEventListener("scroll", () => { turb = Math.min(30, turb + Math.abs(scrollY - lastScroll) * .06); lastScroll = scrollY; }, { passive: true });

  const lerp = (a, b, t) => a + (b - a) * t;
  function frame() {
    if (document.hidden) return requestAnimationFrame(frame);
    time += .016;
    const target = shapes[cur.shape];
    const k = prefersReduced ? 1 : .05;
    view.x = lerp(view.x, cur.x, k); view.y = lerp(view.y, cur.y, k);
    view.s = lerp(view.s, cur.s, k); view.a = lerp(view.a, cur.a, prefersReduced ? 1 : .03);
    if (!prefersReduced) { tRotY += .0022; tRotX = .35 + mouse.ny * .25; }
    rotY = lerp(rotY, tRotY + mouse.nx * .5, .06); rotX = lerp(rotX, tRotX, .06);
    turb *= .92;
    const cy = Math.cos(rotY), sy_ = Math.sin(rotY), cx = Math.cos(rotX), sx_ = Math.sin(rotX);
    const CX = view.x * w, CY = view.y * h, S = view.s * Math.min(w, h * 1.25);
    const R = 150, breathe = prefersReduced ? 0 : .018;

    for (let i = 0; i < N; i++) {
      const j = i * 3, sp = prefersReduced ? 1 : speed[i], ph = phase[i];
      const tx = target[j] + Math.sin(time * 1.1 + ph) * breathe;
      const ty = target[j + 1] + Math.cos(time * .9 + ph * 1.3) * breathe;
      const tz = target[j + 2] + Math.sin(time * .7 + ph * .7) * breathe;
      pos[j] += (tx - pos[j]) * sp; pos[j + 1] += (ty - pos[j + 1]) * sp; pos[j + 2] += (tz - pos[j + 2]) * sp;

      const x1 = pos[j] * cy - pos[j + 2] * sy_, z1 = pos[j] * sy_ + pos[j + 2] * cy;
      const y2 = pos[j + 1] * cx - z1 * sx_, z2 = pos[j + 1] * sx_ + z1 * cx;
      const p = 3.2 / (3.2 + z2);
      const X = CX + x1 * S * p, Y = CY + y2 * S * p;

      const q = i * 2;
      const dx = X + off[q] - mouse.x, dy = Y + off[q + 1] - mouse.y, d = Math.hypot(dx, dy);
      if (d < R && d > .1) {
        const f = (1 - d / R);
        vel[q] += (dx / d * 1.6 - dy / d * 1.4) * f + mouse.vx * .04 * f;      // repel + swirl + drag along
        vel[q + 1] += (dy / d * 1.6 + dx / d * 1.4) * f + mouse.vy * .04 * f;
      }
      if (turb > .3) { vel[q] += rnd(turb * .08); vel[q + 1] += rnd(turb * .08); }
      vel[q] = (vel[q] - off[q] * .035) * .87; vel[q + 1] = (vel[q + 1] - off[q + 1] * .035) * .87;
      off[q] += vel[q]; off[q + 1] += vel[q + 1];
      sx[i] = X + off[q]; sy[i] = Y + off[q + 1];

      const len = Math.hypot(x1, y2, z2) || 1;
      const lum = Math.max(0, (-.5 * x1 - .55 * y2 - .65 * z2) / len);
      const depth = Math.min(1, Math.max(0, 1 - (z2 + 1.4) / 3.2));
      depthArr[i] = depth;
      bucket[i] = Math.min(4, Math.floor(depth * (.12 + .88 * Math.pow(lum, .8)) * 5));
      sz[i] = Math.max(.6, Math.min(2.2, p * (mobile ? 1.2 : 1.05)));
    }
    mouse.vx *= .8; mouse.vy *= .8;

    // trails: fade previous frame instead of clearing
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = prefersReduced ? "#000" : "rgba(0,0,0,.32)";
    ctx.fillRect(0, 0, w, h);

    // parallax star-dust (behind)
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.beginPath();
    for (const s of dust) {
      const yy = ((s.y * h - scrollY * (.05 + s.z * .25)) % h + h) % h;
      const size = .5 + s.z * 1.1;
      if ((Math.sin(time * 2 + s.tw) + 1) * .5 > .25) ctx.rect(s.x * w + mouse.nx * s.z * -12, yy, size, size);
    }
    ctx.fill();

    // main cloud, additive for soft glow where dense
    ctx.globalCompositeOperation = "lighter";
    for (let b = 0; b < 5; b++) {
      ctx.fillStyle = `rgba(255,255,255,${ALPHA[b] * view.a})`;
      ctx.beginPath();
      for (let i = 0; i < N; i++) if (bucket[i] === b && !glint[i]) ctx.rect(sx[i], sy[i], sz[i], sz[i]);
      ctx.fill();
    }
    // twinkling glints
    for (let i = 0; i < N; i++) {
      if (!glint[i]) continue;
      const t = (Math.sin(time * 3 + phase[i] * 5) + 1) * .5, a = t * t * depthArr[i] * view.a;
      if (a < .05) continue;
      ctx.fillStyle = `rgba(255,255,250,${a})`;
      ctx.fillRect(sx[i] - 1, sy[i] - 1, 2.6, 2.6);
      ctx.fillStyle = `rgba(255,255,250,${a * .35})`;
      ctx.fillRect(sx[i] - 4, sy[i] + .3, 9, .7); ctx.fillRect(sx[i] + .3, sy[i] - 4, .7, 9);
    }
    ctx.globalCompositeOperation = "source-over";

    // ---- overlay: plexus to cursor + HUD trackers (crisp, no trails) ----
    fx.clearRect(0, 0, w, h);
    if (mouse.x > -999 && !mobile) {
      fx.lineWidth = .6;
      let drawn = 0;
      for (let i = 0; i < N && drawn < 46; i += 3) {
        const d = Math.hypot(sx[i] - mouse.x, sy[i] - mouse.y);
        if (d < 170 && bucket[i] > 1) {
          fx.strokeStyle = `rgba(255,255,255,${(1 - d / 170) * .45 * view.a})`;
          fx.beginPath(); fx.moveTo(mouse.x, mouse.y); fx.lineTo(sx[i], sy[i]); fx.stroke();
          drawn++;
        }
      }
    }
    const heroVis = Math.max(0, 1 - scrollY / (h * .6)) * view.a;
    if (heroVis > .02 && curId === "home") {
      const ax = Math.min(CX + S * 1.55, w - 80), ay = CY - S * .45;
      fx.strokeStyle = `rgba(255,255,255,${.4 * heroVis})`;
      fx.fillStyle = `rgba(255,255,255,${.85 * heroVis})`;
      fx.lineWidth = 1;
      fx.font = "9px JetBrains Mono, monospace";
      fx.beginPath();
      trackers.forEach((t, n) => {
        const x = sx[t], y = sy[t], q = 6;
        fx.moveTo(x - q, y - q + 3); fx.lineTo(x - q, y - q); fx.lineTo(x - q + 3, y - q);
        fx.moveTo(x + q - 3, y - q); fx.lineTo(x + q, y - q); fx.lineTo(x + q, y - q + 3);
        fx.moveTo(x - q, y + q - 3); fx.lineTo(x - q, y + q); fx.lineTo(x - q + 3, y + q);
        fx.moveTo(x + q - 3, y + q); fx.lineTo(x + q, y + q); fx.lineTo(x + q, y + q - 3);
        fx.moveTo(x, y); fx.lineTo(ax, ay);
        if (n < trackers.length - 1) { fx.moveTo(x, y); fx.lineTo(sx[trackers[n + 1]], sy[trackers[n + 1]]); }
        const j = t * 3, f = v => (v >= 0 ? "+" : "") + v.toFixed(2);
        fx.fillText(`${f(pos[j])} ${f(pos[j + 1])} ${f(pos[j + 2])}`, x + 10, y - 8);
      });
      fx.rect(ax - 4, ay - 4, 8, 8);
      fx.stroke();
    }
    requestAnimationFrame(frame);
  }

  $("#hud-points").textContent = N.toLocaleString("en-US");
  const hx = $("#hud-x"), hy = $("#hud-y"), hs = $("#hud-scroll");
  const fmt = v => (v >= 0 ? "+" : "") + v.toFixed(3);
  setInterval(() => {
    hx.textContent = fmt(mouse.nx); hy.textContent = fmt(-mouse.ny);
    const max = document.documentElement.scrollHeight - innerHeight;
    hs.textContent = String(Math.round(max > 0 ? scrollY / max * 100 : 0)).padStart(3, "0");
  }, 80);

  window.addEventListener("resize", resize);
  resize(); frame();
}

/* ---------------- CURSOR FOLLOWER ---------------- */
function cursorFx() {
  const el = $("#cursor");
  if (!el || window.matchMedia("(hover: none)").matches) return;
  let x = -100, y = -100, tx = x, ty = y;
  window.addEventListener("pointermove", e => {
    tx = e.clientX; ty = e.clientY; el.classList.add("is-on");
    el.classList.toggle("is-hover", !!e.target.closest("a, button, .cert__frame, .pod, .node, .chip, input"));
  });
  document.addEventListener("pointerleave", () => el.classList.remove("is-on"));
  (function loop() {
    x += (tx - x) * .2; y += (ty - y) * .2;
    el.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------------- TEXT EFFECTS ---------------- */
const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";
function scramble(el, duration = 900) {
  const target = el.dataset.text;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const fixed = Math.floor(p * target.length);
    el.textContent = target.split("").map((ch, i) =>
      i < fixed ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join("");
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function textFx() {
  // name effect removed for now — a new one will go here (scramble() kept above for reuse)
  const t = $("#typed");
  if (prefersReduced) { t.textContent = ROLES[0]; return; }
  let r = 0, i = 0, del = false;
  (function loop() {
    const word = ROLES[r];
    t.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(loop, 1600); }
    if (del && i === 0) { del = false; r = (r + 1) % ROLES.length; }
    i += del ? -1 : 1;
    setTimeout(loop, del ? 35 : 75);
  })();
}

/* ---------------- ARCHITECTURE MAP ---------------- */
function arch() {
  /* The map is drawn as a feed-forward network:
     inputs (about / training-data / feature-set) → hidden neurons → manoj-core
     → hidden neurons → outputs (checkpoints / experiments / inference-api).
     Green signals travel forward; hovering a node lights its connections. */
  const box = $("#arch"), svg = $("#arch-wires"), core = $(".node--core", box);
  const nodes = $$(".node:not(.node--core)", box);
  const inputs = nodes.filter(n => parseFloat(n.style.getPropertyValue("--x")) < 50);
  const outputs = nodes.filter(n => parseFloat(n.style.getPropertyValue("--x")) > 50);
  const NS = "http://www.w3.org/2000/svg";
  const H1 = 5, H2 = 5;
  let edges = [], neurons = [], pulses = [], spawn = 0, last = 0, hot = null;

  const rel = el => {
    const b = box.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { l: r.left - b.left, r: r.right - b.left, t: r.top - b.top, b: r.bottom - b.top, cx: r.left - b.left + r.width / 2, cy: r.top - b.top + r.height / 2 };
  };
  const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.appendChild(e); return e; };

  function draw() {
    svg.innerHTML = ""; edges = []; neurons = []; pulses = [];
    if (getComputedStyle(svg).display === "none") return;
    const B = box.getBoundingClientRect(), C = rel(core);
    const ins = inputs.map(rel), outs = outputs.map(rel);
    const inRight = Math.max(...ins.map(r => r.r)), outLeft = Math.min(...outs.map(r => r.l));
    const x1 = (inRight + C.l) / 2, x2 = (C.r + outLeft) / 2;
    const col = (x, n) => Array.from({ length: n }, (_, i) => ({ x, y: B.height * (.14 + .72 * i / (n - 1)) }));
    const h1 = col(x1, H1), h2 = col(x2, H2);
    // points on the core's left / right edges where wires attach
    const coreIn = h1.map((_, i) => ({ x: C.l, y: C.t + (C.b - C.t) * (.2 + .6 * i / (H1 - 1)) }));
    const coreOut = h2.map((_, i) => ({ x: C.r, y: C.t + (C.b - C.t) * (.2 + .6 * i / (H2 - 1)) }));

    const link = (a, b, from, to) => {
      const mx = (a.x + b.x) / 2;
      const el = mk("path", { d: `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`, class: "wire" });
      const e = { el, from, to, len: el.getTotalLength() };
      edges.push(e); return e;
    };
    ins.forEach((r, i) => h1.forEach((p, j) => link({ x: r.r, y: r.cy }, p, "in" + i, "h1" + j)));
    h1.forEach((p, j) => link(p, coreIn[j], "h1" + j, "core"));
    h2.forEach((p, j) => link(coreOut[j], p, "core", "h2" + j));
    h2.forEach((p, j) => outs.forEach((r, k) => link(p, { x: r.l, y: r.cy }, "h2" + j, "out" + k)));

    [...h1.map((p, j) => ["h1" + j, p]), ...h2.map((p, j) => ["h2" + j, p])].forEach(([id, p]) => {
      neurons.push({ id, el: mk("circle", { cx: p.x, cy: p.y, r: 7, class: "neuron" }) });
    });
    mk("text", { x: x1, y: B.height * .14 - 22, class: "layer-tag" }).textContent = "h₁";
    mk("text", { x: x2, y: B.height * .14 - 22, class: "layer-tag" }).textContent = "h₂";
    applyHot();
  }

  const nodeOf = id => id === "core" ? core : id.startsWith("in") ? inputs[+id.slice(2)] : id.startsWith("out") ? outputs[+id.slice(3)] : null;
  function flash(id) {
    const n = neurons.find(n => n.id === id), el = n ? n.el : nodeOf(id);
    if (!el) return;
    el.classList.add("is-fire");
    clearTimeout(el._ft); el._ft = setTimeout(() => el.classList.remove("is-fire"), 280);
  }
  function send(fromId) {
    const next = edges.filter(e => e.from === fromId);
    if (!next.length) return;
    const e = next[(Math.random() * next.length) | 0];
    pulses.push({ e, u: 0, dot: mk("circle", { r: 3, class: "packet", cx: e.el.getPointAtLength(0).x, cy: e.el.getPointAtLength(0).y }) });
  }

  // hover: light every wire on a path through the hovered node
  function applyHot() {
    edges.forEach(e => {
      let on = false;
      if (hot === "core") on = true;
      else if (hot && hot.startsWith("in")) on = e.from === hot || (e.from.startsWith("h1") && e.to === "core");
      else if (hot && hot.startsWith("out")) on = e.to === hot || (e.from === "core");
      e.el.classList.toggle("is-hot", on);
      e.el.classList.toggle("is-dim", !!hot && !on);
    });
  }

  function animate(now) {
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    spawn -= dt;
    if (spawn <= 0 && edges.length) {
      spawn = .45;
      const src = hot && hot.startsWith("in") ? hot : "in" + ((Math.random() * inputs.length) | 0);
      flash(src); send(src);
    }
    pulses = pulses.filter(p => {
      p.u += dt * 1.25;
      if (p.u >= 1) {
        p.dot.remove(); flash(p.e.to);
        if (!p.e.to.startsWith("out")) send(p.e.to);
        return false;
      }
      const pt = p.e.el.getPointAtLength(p.u * p.e.len);
      p.dot.setAttribute("cx", pt.x); p.dot.setAttribute("cy", pt.y);
      return true;
    });
    requestAnimationFrame(animate);
  }

  $$(".node", box).forEach(n => {
    const id = n === core ? "core" : inputs.includes(n) ? "in" + inputs.indexOf(n) : "out" + outputs.indexOf(n);
    n.addEventListener("click", () => document.getElementById(n.dataset.target).scrollIntoView({ behavior: "smooth" }));
    n.addEventListener("mouseenter", () => { hot = id; applyHot(); });
    n.addEventListener("mouseleave", () => { hot = null; applyHot(); });
  });
  window.addEventListener("resize", draw);
  if (document.fonts) document.fonts.ready.then(draw);
  draw();
  if (!prefersReduced) requestAnimationFrame(animate);
}

/* ---------------- SKILLS ---------------- */
function sparkPath() {
  let d = "M0,26", y = 26;
  for (let x = 10; x <= 200; x += 10) {
    y = Math.max(4, Math.min(30, y + (Math.random() - .55) * 9));
    d += ` L${x},${y.toFixed(1)}`;
  }
  return d;
}
function skills() {
  const grid = $("#skill-grid");
  const pct = { proficient: 86, intermediate: 64 };
  grid.innerHTML = SKILLS.map(s => `
    <article class="pod reveal" data-ns="${s.ns}" style="--pod-color:${s.color}" tabindex="0">
      <div class="pod__top">
        <i class="pod__icon ${s.icon}"></i>
        <div><div class="pod__name">${s.name}</div><div class="pod__ns">ns/${s.ns}</div></div>
        <span class="pod__status ${s.level === "intermediate" ? "pod__status--int" : ""}">${s.level}</span>
      </div>
      <div class="pod__meter"><span data-w="${pct[s.level]}%"></span></div>
      <svg class="pod__spark" viewBox="0 0 200 34" preserveAspectRatio="none"><path d="${sparkPath()}"/></svg>
      <p class="pod__desc">${s.desc}</p>
    </article>`).join("");

  $$("#skill-filters .chip").forEach(chip => chip.addEventListener("click", () => {
    $$("#skill-filters .chip").forEach(c => c.classList.toggle("is-active", c === chip));
    const ns = chip.dataset.ns;
    $$(".pod", grid).forEach(p => p.classList.toggle("is-hidden", ns !== "all" && p.dataset.ns !== ns));
  }));
}

/* ---------------- CERTS ---------------- */
function certs() {
  const grid = $("#badge-grid");
  grid.innerHTML = CERTS.map((c, i) => `
    <article class="cert reveal">
      <button class="cert__frame" data-i="${i}" aria-label="View ${c.name} certificate full size">
        <img src="${c.img}" alt="${c.name} certificate" loading="lazy">
        <span class="cert__zoom"><i class="fa-solid fa-expand"></i> VIEW</span>
      </button>
      <div class="cert__body">
        <span class="cert__cat">${String(i + 1).padStart(2, "0")} · ${c.cat}${c.date ? " · " + c.date.toUpperCase() : ""}</span>
        <h3 class="cert__name">${c.name}</h3>
        <div class="cert__foot">
          <span class="cert__issuer">${c.issuer}</span>
          ${c.url ? `<a class="cert__verify" href="${c.url}" target="_blank" rel="noopener">VERIFY <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ""}
        </div>
      </div>
    </article>`).join("");

  const lb = $("#lightbox"), img = $("#lb-img"), cap = $("#lb-cap");
  let idx = 0;
  const show = i => {
    idx = (i + CERTS.length) % CERTS.length;
    const c = CERTS[idx];
    img.src = c.img; img.alt = c.name + " certificate";
    cap.innerHTML = `<span>${String(idx + 1).padStart(2, "0")} / ${String(CERTS.length).padStart(2, "0")}</span> ${c.name} · ${c.issuer}` +
      (c.url ? ` · <a href="${c.url}" target="_blank" rel="noopener">verify ↗</a>` : "");
  };
  const open = i => { show(i); lb.hidden = false; document.body.style.overflow = "hidden"; };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  $$(".cert__frame", grid).forEach(b => b.addEventListener("click", () => open(+b.dataset.i)));
  $("#lb-close").addEventListener("click", close);
  $("#lb-prev").addEventListener("click", () => show(idx - 1));
  $("#lb-next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lightbox__stage")) close(); });
  window.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(idx + 1);
    if (e.key === "ArrowLeft") show(idx - 1);
  });
}

/* ---------------- PROJECTS ---------------- */
function projects() {
  $("#project-grid").innerHTML = PROJECTS.map(p => `
    <article class="proj reveal">
      <div class="proj__head">
        <span class="c-muted">experiment/${p.name}</span>
        <span class="proj__state ${p.state !== "live" ? "proj__state--pending" : ""}">● ${p.state}</span>
      </div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="proj__stack">${p.stack.map(s => `<span>${s}</span>`).join("")}</div>
      <div class="proj__links">
        ${p.live ? `<a href="${p.live}"${p.live.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><i class="fa-solid fa-globe"></i> ${p.cta || "live"}</a>` : ""}
        ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> source</a>` : ""}
      </div>
    </article>`).join("") + `
    <a class="proj proj--ghost reveal" href="https://github.com/manoojkrishna" target="_blank" rel="noopener">
      <span class="c-muted" style="font-family:var(--mono);font-size:.8rem">$ ls ./experiments --all</span>
      <h3>More on GitHub <i class="fa-solid fa-arrow-right"></i></h3>
    </a>`;
}

/* ---------------- SCROLL: reveal + active nav ---------------- */
function scrollFx() {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    $$(".pod__meter span", e.target).forEach(s => (s.style.width = s.dataset.w));
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$(".reveal").forEach(el => io.observe(el));

  const links = $$(".bar__nav a");
  const navIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    setFieldSection(e.target.id);
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => navIO.observe(s));

  const burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", () => { burger.classList.toggle("is-open"); nav.classList.toggle("is-open"); });
  links.forEach(a => a.addEventListener("click", () => { burger.classList.remove("is-open"); nav.classList.remove("is-open"); }));
}

/* ---------------- CLI MODE ---------------- */
function cli() {
  const wrap = $("#cli"), out = $("#cli-out"), form = $("#cli-form"), input = $("#cli-input"), body = $("#cli-body");
  const history = []; let hIdx = 0, greeted = false;
  const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const print = (html = "") => { out.innerHTML += html + "\n"; body.scrollTop = body.scrollHeight; };
  const sections = ["about", "edu", "skills", "certs", "projects", "contact"];
  const files = ["about.txt", "education.log", "skills.json", "certs/", "projects/", "contact.txt", "resume.pdf"];

  const C = {
    help: () => print(
`<span class="c-accent">available commands</span>
  whoami        who is this guy?
  about         short bio
  education     git log of my education
  skills        model.summary() of my skills
  certs         ls ./checkpoints
  projects      list experiments
  contact       how to reach me
  resume        download my CV
  cd &lt;section&gt;  jump to a section in GUI mode
  ls, cat       look around
  clear         clear the screen
  gui / exit    back to the website
<span class="c-muted">…there may also be a few hidden ones.</span>`),
    whoami: () => print("Dondapati Manoj Krishna — aspiring AI / ML engineer\nMaster of IT student @ La Trobe University · IT Intern @ Kids First Australia"),
    about: () => print("I learn by building. Curious about how models see, read and reason —\nso I build small versions with Python, TensorFlow and Scikit-learn until it clicks.\n<span class=\"c-ok\">status: open_to_work · curiosity: unbounded</span>"),
    education: () => print(
`<span class="c-warn">* e91b7d4</span> <span class="c-ok">(HEAD → main)</span> Master's — La Trobe University          current
<span class="c-warn">* a3f9c21</span> <span class="c-warn">(tag: v1.0)</span> B.Tech (Hons) CSE — KL University    2021–2025
<span class="c-warn">* 7c1e08b</span> Intermediate — Sri Chaitanya, Vijayawada           2019–2021`),
    skills: () => {
      print(`<span class="c-muted">NAME                       LAYER       STATUS</span>`);
      SKILLS.forEach(s => print(`${s.name.padEnd(27)}${s.ns.padEnd(12)}<span class="${s.level === "intermediate" ? "c-warn" : "c-ok"}">${s.level}</span>`));
    },
    certs: () => CERTS.forEach(c => print(`2024  <span class="c-accent">${c.cat.padEnd(11)}</span> ${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${esc(c.name)}</a>` : esc(c.name)}`)),
    projects: () => {
      print(`<span class="c-muted">NAME              STATE     URL</span>`);
      PROJECTS.forEach(p => print(`${p.name.padEnd(18)}<span class="c-ok">${p.state.padEnd(10)}</span>${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${p.live}</a>` : "-"}`));
    },
    contact: () => print(`github  → <a href="https://github.com/manoojkrishna" target="_blank" rel="noopener">github.com/manoojkrishna</a>\nresume  → type <span class="c-accent">resume</span>`),
    resume: () => { print("downloading resume.pdf …"); $("#cv-btn").click(); },
    ls: () => print(files.map(f => f.endsWith("/") ? `<span class="c-accent">${f}</span>` : f).join("   ")),
    cat: a => {
      const map = { "about.txt": "about", "education.log": "education", "skills.json": "skills", "contact.txt": "contact" };
      if (!a) return print("usage: cat &lt;file&gt;");
      if (map[a]) return C[map[a]]();
      if (a === "resume.pdf") return print("binary file — try <span class=\"c-accent\">resume</span> instead 😉");
      print(`cat: ${esc(a)}: No such file or directory`);
    },
    cd: a => {
      const alias = { education: "edu", home: "top", "~": "top", "..": "top" };
      const id = alias[a] || a;
      if (!id) return print("usage: cd &lt;" + sections.join("|") + "&gt;");
      const el = document.getElementById(id);
      if (!el) return print(`cd: no such section: ${esc(a)}`);
      close(); setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 150);
    },
    clear: () => (out.innerHTML = ""),
    gui: () => close(), exit: () => close(),
    date: () => print(new Date().toString()),
    echo: a => print(esc(a || "")),
    history: () => history.forEach((h, i) => print(`${String(i + 1).padStart(4)}  ${esc(h)}`)),
    pwd: () => print("/home/manoj"),
    // easter eggs
    sudo: a => {
      if (/^hire\s+manoj/i.test(a)) {
        print(`<span class="c-ok">[sudo] permission granted.</span>\nProvisioning offer letter… done.\nGreat choice. Let's talk → type <span class="c-accent">contact</span>`);
        if (window.confetti) confetti({ particleCount: 160, spread: 90, origin: { y: .6 }, colors: ["#ecebe6", "#9a9994", "#ffffff"], shapes: ["square"] });
      } else print(`<span class="c-err">manoj is not in the sudoers file. This incident will be reported.</span>\n<span class="c-muted">hint: try "sudo hire manoj"</span>`);
    },
    rm: a => print(/-rf/.test(a || "") ? `<span class="c-err">nice try.</span> this portfolio is immutable infrastructure 🛡️` : "rm: missing operand"),
    aws: a => /s3\s+ls/.test(a || "") ? C.certs() : print("usage: aws s3 ls"),
    kubectl: a => /get\s+(pods|po)/.test(a || "") ? C.skills() : /get\s+deploy/.test(a || "") ? C.projects() : print("try: kubectl get pods | kubectl get deployments"),
    terraform: () => print(`<span class="c-ok">No changes.</span> Your infrastructure (Manoj) matches the configuration.`),
    python: a => /train/.test(a || "") ? print(`epoch 1/1  ██████████  loss 0.012  acc 0.99\n<span class="c-ok">model saved → ./manoj.h5</span>`) : print("Python 3.12 · try: python train.py"),
    train: () => C.python("train.py"),
    "nvidia-smi": () => print(`GPU 0: Curiosity RTX ∞   |  util 100%  |  temp: fine  |  process: manoj.learn()`),
    pet: a => print(/cat/.test(a || "") ? "🐈 purrrrr… the cat has been forgiven. production is (probably) okay." : "pet what? 🐈"),
    why: () => print("because curiosity is the best loss function. 🧠"),
    paint: () => { print("opening paint… <span class=\"c-muted\">(where it all started)</span>"); setTimeout(() => { close(); window.dispatchEvent(new Event("egg:paint")); }, 350); },
    ping: a => print(`PING ${esc(a || "manoj")}: 64 bytes, time=0.42ms — <span class="c-ok">reachable, and replies fast.</span>`),
    neofetch: () => print(
`<span class="c-err">   ▄▄▄▄▄▄   </span>  <span class="c-ok">manoj</span>@<span class="c-ok">ml</span>
<span class="c-err">  █ ◉  ◉ █  </span>  ----------------
<span class="c-err">  █  ▄▄  █  </span>  <span class="c-accent">OS</span>: Human v21 (India → Australia build)
<span class="c-err">   ▀▀▀▀▀▀   </span>  <span class="c-accent">Uni</span>: La Trobe (Master's) · KL University (B.Tech)
               <span class="c-accent">AI/ML</span>: TensorFlow · Scikit-learn · NLP · CV · LLMs
               <span class="c-accent">Cloud</span>: AWS · GCP · OCI
               <span class="c-accent">Langs</span>: Java · Python · JS · SQL
               <span class="c-accent">Certs</span>: ${CERTS.length}
               <span class="c-accent">Mode</span>: building things, staying curious`),
  };
  C.mspaint = C.paint; C.edu = C.education; C.cv = C.resume; C.ll = C.ls; C.dir = C.ls;

  function run(raw) {
    const line = raw.trim();
    print(`<span class="c-ok">manoj@ml</span>:<span class="c-accent">~</span>$ <span class="cli__cmd">${esc(line)}</span>`);
    if (!line) return;
    history.push(line); hIdx = history.length;
    const [cmd, ...rest] = line.split(/\s+/);
    const key = cmd.toLowerCase();
    // only our own commands (never built-ins like "__proto__" or "constructor")
    const fn = Object.prototype.hasOwnProperty.call(C, key) ? C[key] : null;
    fn ? fn(rest.join(" ")) : print(`command not found: ${esc(cmd)} — type <span class="c-accent">help</span>`);
  }
  function open() {
    wrap.hidden = false;
    if (!greeted) {
      greeted = true;
      print(`<span class="c-muted">Last login: ${new Date().toDateString()} on ttys001</span>\nWelcome to <span class="c-ok">manoj-os</span>. Type <span class="c-accent">help</span> to get started.\n`);
    }
    setTimeout(() => input.focus(), 30);
  }
  function close() { wrap.hidden = true; }

  // easter egg: the footer cat walks across the keyboard
  let catBusy = false;
  window.addEventListener("egg:cat", async () => {
    if (catBusy) return;
    catBusy = true;
    open();
    await new Promise(r => setTimeout(r, 300));
    const keys = "asdfjkl;ghqwertyuiop[]zxcvbnm,./";
    let junk = "";
    for (let i = 0; i < 34; i++) {
      const ch = Math.random() < .35 && junk ? junk.slice(-1) : keys[(Math.random() * keys.length) | 0];
      junk += ch; input.value = junk;
      await new Promise(r => setTimeout(r, 35 + Math.random() * 60));
    }
    run(junk); input.value = "";
    await new Promise(r => setTimeout(r, 450));
    print(`<span class="c-ok">manoj@ml</span>:<span class="c-accent">~</span>$ <span class="cli__cmd">git push --force origin main</span>`);
    await new Promise(r => setTimeout(r, 500));
    print(`Enumerating objects: 9, done.\nWriting objects: 100% (9/9) <span class="c-muted">· author: 🐈 cat</span>\n<span class="c-ok">To production</span>  main → main (forced update)`);
    await new Promise(r => setTimeout(r, 450));
    print(`\n🐈 <span class="c-ok">sorry, the cat pushed to production.</span>\n<span class="c-muted">it's fine. everything is fine. (type "pet cat" to forgive it)</span>\n`);
    catBusy = false;
  });

  form.addEventListener("submit", e => { e.preventDefault(); run(input.value); input.value = ""; });
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && history.length) { e.preventDefault(); hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; }
    else if (e.key === "Tab") {
      e.preventDefault();
      const v = input.value, parts = v.split(" ");
      const pool = parts.length > 1 ? (parts[0] === "cd" ? sections : files) : Object.keys(C);
      const last = parts[parts.length - 1], hit = pool.filter(k => k.startsWith(last));
      if (hit.length === 1) { parts[parts.length - 1] = hit[0]; input.value = parts.join(" ") + (parts.length === 1 ? " " : ""); }
      else if (hit.length > 1) print(hit.join("   "));
    } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); C.clear(); }
  });
  body.addEventListener("click", () => input.focus());
  wrap.addEventListener("click", e => { if (e.target === wrap) close(); });
  $("#cli-open").addEventListener("click", open);
  $("#cli-open-2").addEventListener("click", open);
  $("#cli-close").addEventListener("click", close);
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && !wrap.hidden) close();
    if (e.key === "`" && wrap.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
  });
}

/* ---------------- MISC ---------------- */
function soundToggle() {
  const b = $("#sfx-btn"); if (!b) return;
  const sync = () => {
    const on = sfx.enabled();
    b.setAttribute("aria-pressed", String(on));
    b.title = on ? "Sound & vibration on (click to mute)" : "Sound & vibration off (click to unmute)";
    b.innerHTML = `<i class="fa-solid ${on ? "fa-volume-high" : "fa-volume-xmark"}"></i>`;
  };
  b.addEventListener("click", () => { sfx.set(!sfx.enabled()); sync(); });
  sync();
}

function misc() {
  $("#year").textContent = new Date().getFullYear();
  const t0 = Date.now(), up = $("#uptime");
  setInterval(() => {
    const s = Math.floor((Date.now() - t0) / 1000);
    up.textContent = `session uptime ${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }, 1000);
  cvButton();
}

/* ---------------- CV DOWNLOAD: full-screen animation ----------------
   Clicking any résumé link starts the real download straight away and plays
   a short scene on top of the page:
   1. a résumé sheet rises in and writes itself while a green scan line reads it
   2. the sheet folds down and drops into a download tray
   3. the tray lights up, a check draws in, confetti, then the scene fades out.
   Click anywhere or press Esc to skip. */
function cvButton() {
  const links = $$('a[href$="Manoj.pdf"]');
  if (!links.length) return;
  let busy = false;

  const ov = document.createElement("div");
  ov.className = "dl";
  ov.setAttribute("aria-hidden", "true");
  ov.innerHTML = `
    <div class="dl__stage">
      <div class="dl__sheet">
        <div class="dl__head"><b>MANOJ KRISHNA</b><span>Master of IT · La Trobe University</span></div>
        <div class="dl__block"><em>about</em><i style="--w:92%"></i><i style="--w:78%"></i><i style="--w:85%"></i></div>
        <div class="dl__block"><em>education</em><i style="--w:70%"></i><i style="--w:88%"></i></div>
        <div class="dl__block"><em>skills</em><span class="dl__chips"><u></u><u></u><u></u><u></u><u></u></span></div>
        <div class="dl__block"><em>certifications</em><i style="--w:82%"></i><i style="--w:64%"></i><i style="--w:74%"></i></div>
        <div class="dl__scan"></div>
      </div>
      <svg class="dl__tray" viewBox="0 0 120 60">
        <path class="dl__tray-box" d="M6 14 v32 a8 8 0 0 0 8 8 h92 a8 8 0 0 0 8 -8 v-32"/>
        <path class="dl__check" d="M44 30 l11 11 l22 -22"/>
      </svg>
      <p class="dl__status"><span class="dl__file">resume.pdf</span> <span class="dl__msg">compiling</span> <span class="dl__pct">0%</span></p>
      <p class="dl__thanks">Saved to your downloads. Thanks for stopping by ✦</p>
    </div>`;
  document.body.appendChild(ov);
  const pct = $(".dl__pct", ov), msg = $(".dl__msg", ov);
  $$(".dl__sheet i, .dl__sheet u", ov).forEach((el, k) => el.style.setProperty("--d", k * 75 + "ms"));
  let timers = [], raf = 0;

  function end() {
    timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf);
    ov.classList.add("is-out");
    setTimeout(() => { ov.className = "dl"; busy = false; }, 450);
  }
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  function play() {
    if (busy) return;
    busy = true;
    pct.textContent = "0%"; msg.textContent = "compiling";
    ov.className = "dl is-on";
    if (prefersReduced) {
      ov.classList.add("is-done", "is-reduced");
      return at(1800, end);
    }
    // phase 1: write + scan (counter runs alongside)
    at(250, () => {
      ov.classList.add("is-writing");
      const t0 = performance.now(), D = 1500;
      (function tick(now) {
        const p = Math.min(1, (now - t0) / D);
        pct.textContent = Math.round(p * 100) + "%";
        if (p < 1) raf = requestAnimationFrame(tick);
      })(t0);
    });
    // phase 2: drop into the tray
    at(1900, () => { msg.textContent = "downloading"; ov.classList.add("is-drop"); });
    // phase 3: saved
    at(2650, () => {
      ov.classList.add("is-done");
      msg.textContent = "saved"; pct.textContent = "✓"; sfx.chime();
      if (window.confetti) confetti({ particleCount: 110, spread: 80, startVelocity: 38, origin: { x: .5, y: .62 }, colors: ["#ffffff", "#39ff7a", "#9a9994"], shapes: ["square"], zIndex: 300 });
    });
    at(4600, end);
  }

  links.forEach(a => a.addEventListener("click", play));   // default download still happens
  ov.addEventListener("click", () => busy && end());
  window.addEventListener("keydown", e => { if (e.key === "Escape" && busy) end(); });
}

/* ---------------- EASTER EGG: paint ----------------
   A little retro paint window, opened with the terminal command `paint`,
   by pressing P three times, or by clicking "MS Paint" in the About story.
   It starts with a grade-1 style drawing: mountains, a house, a tree and birds. */
function paintEgg() {
  const W = 640, H = 400;
  const COLORS = ["#000000", "#7f7f7f", "#ffffff", "#c3c3c3", "#e0242b", "#ff8a1f", "#ffe11a", "#2fbf3a",
                  "#1a7a2b", "#33b6ff", "#1d4fd8", "#8a3ffc", "#ff6fb5", "#8b5a2b", "#5c3a1a", "#a8e6ff"];
  const TOOLS = [
    { id: "pencil", label: "✏", name: "Pencil" },
    { id: "brush", label: "🖌", name: "Brush" },
    { id: "spray", label: "💨", name: "Spray" },
    { id: "fill", label: "🪣", name: "Fill" },
    { id: "eraser", label: "▭", name: "Eraser" },
  ];
  const win = document.createElement("div");
  win.className = "paint";
  win.hidden = true;
  win.setAttribute("role", "dialog");
  win.setAttribute("aria-label", "Paint easter egg");
  win.innerHTML = `
    <div class="paint__win">
      <div class="paint__title">
        <span><b>🎨</b> mountains.bmp — Paint</span>
        <button class="paint__x" type="button" aria-label="Close paint">✕</button>
      </div>
      <div class="paint__menu"><span>File</span><span>Edit</span><span>View</span><span>Image</span><span>Colors</span><span>Help</span></div>
      <div class="paint__body">
        <div class="paint__tools">
          ${TOOLS.map((t, i) => `<button type="button" class="paint__tool${i === 1 ? " is-on" : ""}" data-tool="${t.id}" title="${t.name}" aria-label="${t.name}">${t.label}</button>`).join("")}
          <div class="paint__sizes">${[2, 5, 10].map((n, i) => `<button type="button" class="paint__size${i === 1 ? " is-on" : ""}" data-size="${n}" aria-label="Size ${n}"><i style="--s:${n}px"></i></button>`).join("")}</div>
          <button type="button" class="paint__tool" data-act="clear" title="Clear" aria-label="Clear canvas">🗑</button>
          <button type="button" class="paint__tool" data-act="save" title="Save as PNG" aria-label="Save drawing">💾</button>
        </div>
        <div class="paint__canvaswrap"><canvas class="paint__canvas" width="${W}" height="${H}"></canvas></div>
      </div>
      <div class="paint__palette">
        <div class="paint__current"><i class="paint__fg"></i></div>
        ${COLORS.map(c => `<button type="button" class="paint__color" data-color="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join("")}
      </div>
      <div class="paint__status"><span class="paint__pos">0, 0px</span><span>where it all started · grade 1 ✦</span></div>
    </div>`;
  document.body.appendChild(win);

  const cv = $(".paint__canvas", win), ctx = cv.getContext("2d", { willReadFrequently: true });
  const fgEl = $(".paint__fg", win), posEl = $(".paint__pos", win);
  let tool = "brush", size = 5, color = "#000000", drawing = false, lastP = null, drawn = false, sprayT = 0;
  fgEl.style.background = color;

  /* ---------- the grade-1 drawing ---------- */
  function wobble(points, w, col, close) {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = "round";
    ctx.beginPath();
    points.forEach(([x, y], i) => {
      const jx = x + (Math.random() - .5) * 2.5, jy = y + (Math.random() - .5) * 2.5;
      i ? ctx.lineTo(jx, jy) : ctx.moveTo(jx, jy);
    });
    if (close) ctx.closePath();
    ctx.stroke();
  }
  function scribbleFill(points, col) {
    ctx.fillStyle = col; ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath(); ctx.fill();
  }
  function kidDrawing() {
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
    // sky band, crayon style
    ctx.fillStyle = "#a8e6ff"; ctx.fillRect(0, 0, W, 34);
    // sun with rays
    ctx.fillStyle = "#ffe11a"; ctx.beginPath(); ctx.arc(578, 62, 30, 0, Math.PI * 2); ctx.fill();
    for (let a = 0; a < 12; a++) {
      const an = a / 12 * Math.PI * 2;
      wobble([[578 + Math.cos(an) * 38, 62 + Math.sin(an) * 38], [578 + Math.cos(an) * 56, 62 + Math.sin(an) * 56]], 4, "#ff8a1f");
    }
    // mountains with snow caps
    [[40, 300, 170, 110, 300, "#8b5a2b"], [190, 300, 300, 140, 410, "#7f7f7f"], [330, 300, 420, 160, 510, "#5c3a1a"]].forEach(([x0, y0, px, py, x1, col]) => {
      scribbleFill([[x0, y0], [px, py], [x1, y0]], col);
      scribbleFill([[px - (px - x0) * .28, py + (y0 - py) * .28], [px, py], [px + (x1 - px) * .28, py + (y0 - py) * .28], [px + 8, py + (y0 - py) * .22], [px - 6, py + (y0 - py) * .26]], "#fff");
      wobble([[x0, y0], [px, py], [x1, y0]], 3, "#000");
    });
    // grass
    ctx.fillStyle = "#2fbf3a"; ctx.fillRect(0, 300, W, 100);
    for (let x = 6; x < W; x += 14) wobble([[x, 302], [x + 4, 290], [x + 8, 302]], 2, "#1a7a2b");
    // house
    ctx.fillStyle = "#ffe11a"; ctx.fillRect(420, 230, 110, 90);
    wobble([[420, 230], [530, 230], [530, 320], [420, 320]], 3, "#000", true);
    scribbleFill([[408, 232], [475, 178], [542, 232]], "#e0242b");
    wobble([[408, 232], [475, 178], [542, 232]], 3, "#000", true);
    ctx.fillStyle = "#8b5a2b"; ctx.fillRect(462, 272, 26, 48);
    wobble([[462, 320], [462, 272], [488, 272], [488, 320]], 3, "#000");
    ctx.fillStyle = "#33b6ff"; ctx.fillRect(432, 248, 22, 20); ctx.fillRect(498, 248, 22, 20);
    wobble([[432, 248], [454, 248], [454, 268], [432, 268]], 2, "#000", true);
    wobble([[498, 248], [520, 248], [520, 268], [498, 268]], 2, "#000", true);
    // tree
    ctx.fillStyle = "#8b5a2b"; ctx.fillRect(573, 250, 18, 72);
    ctx.fillStyle = "#1a7a2b";
    [[582, 228, 34], [560, 244, 22], [604, 244, 22], [582, 206, 24]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#e0242b"; [[570, 226], [596, 236], [584, 210]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); });
    // birds
    [[120, 70], [160, 90], [210, 62], [330, 84]].forEach(([x, y]) => wobble([[x - 12, y], [x - 6, y - 7], [x, y], [x + 6, y - 7], [x + 12, y]], 2.5, "#000"));
    // a signature, like every kid did
    ctx.fillStyle = "#1d4fd8"; ctx.font = "bold 18px 'Comic Sans MS', 'Chalkboard SE', cursive"; ctx.fillText("manoj, age 6", 22, 380);
  }

  /* ---------- tools ---------- */
  const toCanvas = e => {
    const r = cv.getBoundingClientRect();
    return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height];
  };
  function line(a, b, w, col) {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  function spray(p) {
    ctx.fillStyle = color;
    const r = size * 3;
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2, d = Math.random() * r;
      ctx.fillRect(p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d, 1.4, 1.4);
    }
  }
  function flood(px, py) {
    px |= 0; py |= 0;
    const img = ctx.getImageData(0, 0, W, H), d = img.data;
    const idx = (x, y) => (y * W + x) * 4, i0 = idx(px, py);
    const tr = d[i0], tg = d[i0 + 1], tb = d[i0 + 2];
    const n = parseInt(color.slice(1), 16), fr = n >> 16 & 255, fg = n >> 8 & 255, fb = n & 255;
    if (tr === fr && tg === fg && tb === fb) return;
    const same = i => Math.abs(d[i] - tr) < 40 && Math.abs(d[i + 1] - tg) < 40 && Math.abs(d[i + 2] - tb) < 40;
    const stack = [[px, py]];
    while (stack.length) {
      let [x, y] = stack.pop();
      while (x >= 0 && same(idx(x, y))) x--;
      x++;
      let up = false, down = false;
      while (x < W && same(idx(x, y))) {
        const i = idx(x, y); d[i] = fr; d[i + 1] = fg; d[i + 2] = fb; d[i + 3] = 255;
        if (y > 0) { const s = same(idx(x, y - 1)); if (s && !up) stack.push([x, y - 1]); up = s; }
        if (y < H - 1) { const s = same(idx(x, y + 1)); if (s && !down) stack.push([x, y + 1]); down = s; }
        x++;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  function stroke(p) {
    if (tool === "spray") return spray(p);
    const w = tool === "pencil" ? 1.5 : tool === "eraser" ? size * 3 : size;
    line(lastP || p, p, w, tool === "eraser" ? "#ffffff" : color);
  }

  cv.addEventListener("pointerdown", e => {
    e.preventDefault();
    const p = toCanvas(e);
    if (tool === "fill") return flood(p[0], p[1]);
    drawing = true; lastP = null; cv.setPointerCapture(e.pointerId);
    stroke(p); lastP = p;
    if (tool === "spray") { clearInterval(sprayT); sprayT = setInterval(() => lastP && spray(lastP), 30); }
  });
  cv.addEventListener("pointermove", e => {
    const p = toCanvas(e);
    posEl.textContent = `${Math.max(0, p[0] | 0)}, ${Math.max(0, p[1] | 0)}px`;
    if (!drawing) return;
    stroke(p); lastP = p;
  });
  const stop = () => { drawing = false; lastP = null; clearInterval(sprayT); };
  cv.addEventListener("pointerup", stop); cv.addEventListener("pointercancel", stop);

  $$(".paint__tool[data-tool]", win).forEach(b => b.addEventListener("click", () => {
    tool = b.dataset.tool;
    $$(".paint__tool[data-tool]", win).forEach(x => x.classList.toggle("is-on", x === b));
    cv.dataset.tool = tool;
  }));
  $$(".paint__size", win).forEach(b => b.addEventListener("click", () => {
    size = +b.dataset.size;
    $$(".paint__size", win).forEach(x => x.classList.toggle("is-on", x === b));
  }));
  $$(".paint__color", win).forEach(b => b.addEventListener("click", () => { color = b.dataset.color; fgEl.style.background = color; }));
  $('[data-act="clear"]', win).addEventListener("click", () => { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H); });
  $('[data-act="save"]', win).addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = "my-drawing.png"; a.href = cv.toDataURL("image/png"); a.click();
  });

  function open() {
    if (!drawn) { kidDrawing(); drawn = true; }
    win.hidden = false; document.body.style.overflow = "hidden";
    win.classList.remove("is-in"); void win.offsetWidth; win.classList.add("is-in");
  }
  function close() { win.hidden = true; document.body.style.overflow = ""; stop(); }
  $(".paint__x", win).addEventListener("click", close);
  win.addEventListener("click", e => { if (e.target === win) close(); });

  // triggers: P P P, the "MS Paint" words in the story, and the terminal command
  let presses = [];
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && !win.hidden) return close();
    if (/input|textarea/i.test(document.activeElement.tagName) || !win.hidden) return;
    if (e.key.toLowerCase() !== "p" || e.metaKey || e.ctrlKey || e.altKey) return;
    const now = Date.now();
    presses = presses.filter(t => now - t < 900).concat(now);
    if (presses.length >= 3) { presses = []; open(); }
  });
  $$(".paint-trigger").forEach(el => el.addEventListener("click", open));
  window.addEventListener("egg:paint", open);
}

/* ---------------- ABOUT SCENE: clickable things in the kid's room ---------------- */
function kidRoom() {
  const root = $(".kidpc");
  if (!root) return;
  const svg = $(".kidpc__art", root);
  const say = {
    dog: ["Woof! 🐾", "Woof woof! Throw the ball! 🎾", "*happy tail wagging*", "Bark! …can I have the cookie?"],
    book: ["📖 Favourite book: How Things Work", "🔭 A space book, read 10 times", "📚 Comics hidden behind the textbooks", "🧩 Make Your Own Games — this started everything"],
    globe: ["🇮🇳 India → 🇦🇺 Australia", "🌏 One day I'll see the whole world", "✈️ Next stop: Melbourne?"],
    dino: ["RAWR! 🦖", "🦖 I'm a T-rex. Fear me.", "🦖 *tiny arms wave*"],
    snack: ["nom nom 🍪", "🥛 Milk break!", "🍪 Mom said only one…"],
    kid: ["Hi! I'm painting mountains 🏔️", "Look, I gave them snow on top! ❄️", "One day I'll build my own programs 💻"],
    floppy: ["💾 Saving mountains.bmp… done!", "💾 1.44 MB of pure art", "💾 Don't touch my game disks!"],
  };
  const where = { dog: [196, 316], book: [32, 258], globe: [30, 208], dino: [314, 84], snack: [370, 232], kid: [118, 136], floppy: [342, 272] };
  const count = {};
  let bubble = null, bubbleT = 0;

  function pop(act, text, at) {
    const list = say[act];
    if (!text && !list) return;
    if (!text) { const n = count[act] = ((count[act] ?? -1) + 1) % list.length; text = list[n]; }
    if (bubble) bubble.remove();
    clearTimeout(bubbleT);
    bubble = document.createElement("span");
    bubble.className = "kidpc__bubble";
    bubble.textContent = text;
    const R = root.getBoundingClientRect(), S = svg.getBoundingClientRect(), [x, y] = at || where[act];
    const px = S.left - R.left + x / 420 * S.width, py = S.top - R.top + y / 420 * S.height;
    bubble.style.left = px + "px"; bubble.style.top = py + "px";
    if (px < R.width * .3) bubble.classList.add("is-left");
    if (px > R.width * .7) bubble.classList.add("is-right");
    root.appendChild(bubble);
    bubbleT = setTimeout(() => { bubble && bubble.classList.add("is-out"); setTimeout(() => bubble && bubble.remove(), 300); }, 2200);
  }
  function play(el, cls = "is-act", ms = 900) {
    el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms);
  }
  function act(el) {
    const a = el.dataset.act;
    if (a === "paint") { sfx.chime(); return window.dispatchEvent(new Event("egg:paint")); }
    pop(a);
    if (a === "ball") return fetchBall();
    if (a === "dog") { if (fetching) return; play(el); sfx.bark(); }
    if (a === "book") { play($(".kidpc__popbook", el), "is-act", 1600); sfx.flip(); }
    if (a === "globe") { play($(".kidpc__globeball", el), "is-act", 1400); sfx.spin(); }
    if (a === "dino") { play($(".kidpc__dino", el), "is-act", 800); sfx.roar(); }
    if (a === "kid") { play($(".kidpc__head", el), "is-act", 900); sfx.hi(); }
    if (a === "floppy") { play(el, "is-act", 700); sfx.disk(); }
    if (a === "snack") { sfx.crunch(); const c = $(".kidpc__cookie", el); c.classList.add("is-eaten"); setTimeout(() => c.classList.remove("is-eaten"), 3500); }
  }
  /* ---------- fetch: throw the ball, the puppy brings it back ---------- */
  const dogMove = $(".kidpc__dogmove", root), ballEl = $(".kidpc__ball", root);
  const HOME = { x: 168, y: 381 };          // where the ball rests
  const MOUTH = { x: 181, y: 334 };         // puppy's mouth (standing pose), in dog space
  const C = 240;                            // flip axis of the dog drawing
  let fetching = false;
  const dog = { tx: 0, dy: 0, f: 1 };       // f = 1 faces left (the drawing's default)
  const ball = { x: HOME.x, y: HOME.y };
  function place() {
    dogMove.setAttribute("transform", `translate(${C + dog.tx} ${dog.dy}) scale(${dog.f} 1) translate(${-C} 0)`);
    ballEl.setAttribute("transform", `translate(${ball.x - HOME.x} ${ball.y - HOME.y})`);
  }
  const mouthWorld = () => ({ x: C + dog.tx + dog.f * (MOUTH.x - C), y: MOUTH.y + dog.dy });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function tween(ms, step) {
    return new Promise(res => {
      const t0 = performance.now();
      (function f(now) {
        const p = Math.min(1, (now - t0) / ms);
        step(p);
        p < 1 ? requestAnimationFrame(f) : res();
      })(t0);
    });
  }
  // run so the mouth ends up above x, with the paws at depth dy
  async function runTo(x, endDy, carry) {
    const m = mouthWorld();
    dog.f = x < m.x ? 1 : -1;
    const startTx = dog.tx, startDy = dog.dy;
    const endTx = x - C - dog.f * (MOUTH.x - C);
    const dist = Math.hypot(endTx - startTx, endDy - startDy);
    dogMove.classList.add("is-running");
    await tween(Math.max(250, dist / 0.22), p => {
      dog.tx = startTx + (endTx - startTx) * p;
      dog.dy = startDy + (endDy - startDy) * p - Math.abs(Math.sin(p * Math.PI * Math.max(2, dist / 30))) * 3;
      if (carry) { const mw = mouthWorld(); ball.x = mw.x; ball.y = mw.y + 3; }
      place();
    });
    dog.dy = endDy; place();
    dogMove.classList.remove("is-running");
  }
  async function fetchBall() {
    if (fetching) return;
    fetching = true;
    ballEl.classList.add("is-busy");
    // 1. throw: a high arc to a random spot on the floor, then two small bounces
    const tx = 30 + Math.random() * 370, ty = 396 + Math.random() * 8;
    const sx = ball.x, sy = ball.y;
    pop("dog", "Woof! 🎾", [200, 316]);
    sfx.throw(); setTimeout(() => sfx.woof(), 250);
    dogMove.classList.add("is-standing");
    await tween(800, p => {
      ball.x = sx + (tx - sx) * p;
      ball.y = sy + (ty - sy) * p - Math.sin(p * Math.PI) * 120;
      place();
    });
    for (const hgt of [18, 6]) { sfx.bounce(hgt / 18); await tween(220, p => { ball.y = ty - Math.sin(p * Math.PI) * hgt; place(); }); }
    // 2. the puppy runs over and grabs it
    await runTo(ball.x, ball.y - 386 + 3);
    const bx = ball.x, by = ball.y;
    await tween(180, p => { const mw = mouthWorld(); ball.x = bx + (mw.x - bx) * p; ball.y = by + (mw.y + 3 - by) * p; place(); });
    sfx.pickup();
    await wait(150);
    // 3. runs back home carrying the ball
    await runTo(HOME.x + 2, 0, true);
    // 4. turns around, drops the ball, lies down
    dog.f = 1; dog.tx = 0; dog.dy = 0;
    ball.x = HOME.x; ball.y = HOME.y;
    place();
    dogMove.classList.remove("is-standing");
    sfx.bark();
    pop("dog", ["Again! Again! 🐾", "Got it! 🎾", "Throw it further! 🐕", "Good throw! 🦴"][(Math.random() * 4) | 0], [200, 316]);
    ballEl.classList.remove("is-busy");
    fetching = false;
  }
  place();

  $$("[data-act]", root).forEach(el => {
    el.addEventListener("click", e => { e.stopPropagation(); act(el); });
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(el); } });
  });
}

/* ---------------- PHONE NOTICE: "best on a bigger screen" ----------------
   A small, dismissible card for phones and tablets. Shown once per visit,
   after the boot screen, and it never blocks the page. */
function pcHint() {
  const small = matchMedia("(max-width: 820px)").matches || matchMedia("(pointer: coarse)").matches;
  if (!small) return;
  try { if (sessionStorage.getItem("pcHintSeen") === "1") return; } catch (e) {}
  const el = document.createElement("div");
  el.className = "pc-hint";
  el.setAttribute("role", "status");
  el.innerHTML = `
    <span class="pc-hint__icon" aria-hidden="true"><i class="fa-solid fa-desktop"></i></span>
    <span class="pc-hint__text"><b>Best on a laptop or PC</b>
      <span>The room scene, terminal and hidden easter eggs work best on a bigger screen.</span></span>
    <button class="pc-hint__ok" type="button">Got it</button>`;
  const close = () => {
    el.classList.remove("is-in");
    try { sessionStorage.setItem("pcHintSeen", "1"); } catch (e) {}
    setTimeout(() => el.remove(), 450);
  };
  $(".pc-hint__ok", el).addEventListener("click", close);
  const show = () => {
    if (document.body.classList.contains("is-booting")) return setTimeout(show, 400);
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => el.isConnected && close(), 9000);
  };
  setTimeout(show, 1400);
}

/* ---------------- FOOTER SCENE: the ML lab crew ----------------
   A little lab-meets-office street: builders unload GPUs from a van and load
   the cluster, an engineer patches cables, two colleagues sketch a neural net on
   a whiteboard and two developers code. When the cluster is full the model trains. */
function footerScene() {
  const cv = $("#foot-scene");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const TAU = Math.PI * 2, PI = Math.PI, LED = "#39ff7a";
  const RIMC = "rgba(255,255,255,.34)";
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pickOf = a => a[(Math.random() * a.length) | 0];
  const GLYPHS = ["σ", "∇", "θ", "Σ", "fit()", "relu", "loss↓", "def", "np", "∂", "[ ]", "softmax", "attn", "y=Wx+b"];
  const SHIPS = ["model.fit() ✓", "loss ↓ 0.031", "accuracy 97% ✓", "checkpoint saved ✓", "new idea 💡", "curiosity++"];
  const mono = px => `${Math.round(px)}px "JetBrains Mono", ui-monospace, monospace`;

  /* ---------- colour + drawing primitives ----------
     every figure is drawn twice: first a soft white rim-light outline, then its fills */
  const shades = {};
  function shade(hex, f) {
    const key = hex + f;
    if (!shades[key]) {
      const n = parseInt(hex.slice(1), 16), c = v => Math.min(255, Math.round(v * f));
      shades[key] = `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
    }
    return shades[key];
  }
  let rim = false;
  function figure(fn) { rim = true; fn(); rim = false; fn(); }
  function seg(a, b, w, c) {
    ctx.lineCap = "round"; ctx.strokeStyle = rim ? RIMC : c; ctx.lineWidth = w + (rim ? 2.4 : 0);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  function curve(a, c, b, w, col) {
    ctx.lineCap = "round"; ctx.strokeStyle = rim ? RIMC : col; ctx.lineWidth = w + (rim ? 2.4 : 0);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]); ctx.stroke();
  }
  function fillPath(c) {
    if (rim) { ctx.strokeStyle = RIMC; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke(); }
    else { ctx.fillStyle = c; ctx.fill(); }
  }
  function ell(x, y, rx, ry, c, rot = 0, a0 = 0, a1 = TAU) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, a0, a1);
    if (a1 - a0 < TAU) ctx.closePath();
    fillPath(c);
  }
  function box(x, y, w, h, c, r = 0) {
    ctx.beginPath();
    if (r && ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
    fillPath(c);
  }
  function poly(pts, c) {
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
    fillPath(c);
  }
  function dot(x, y, r, c) { if (rim) return; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }

  /* ---------- people ---------- */
  const SKIN = ["#eac9a6", "#c9976d", "#9b6a48", "#6f4a33", "#f2d7bd", "#b47f58"];
  const HAIR = ["#16130f", "#3b2a1e", "#6b4a2b", "#cfcfcf", "#24201c", "#8a5a33"];
  const SHIRT = ["#e6e6e6", "#4b5b70", "#76866f", "#a35f50", "#2f3b4c", "#c4ad86", "#5d4c70", "#8f9aa6"];
  const PANTS = ["#262a33", "#3c4350", "#1d2127", "#55504a", "#2a3542", "#4a4f3c"];
  function makePerson(o = {}) {
    return Object.assign({
      h: rnd(66, 76), dir: 1, skin: pickOf(SKIN), hair: pickOf(HAIR),
      style: pickOf(["short", "short", "long", "bun", "curly", "crop"]),
      shirt: pickOf(SHIRT), pants: pickOf(PANTS), shoe: "#141414",
      hat: false, vest: false, phones: false, sleeves: pickOf(["long", "short"]),
    }, o);
  }
  // point from a joint: angle measured from straight down, positive = towards facing direction
  const at = (j, a, len, d) => [j[0] + d * Math.sin(a) * len, j[1] + Math.cos(a) * len];

  function joints(P, x, g, pose) {
    const h = P.h * s, d = P.dir, lean = pose.lean || 0;
    const hip = [x, g - pose.hipH * h];
    const sh = at(hip, PI - lean, .29 * h, d);
    const sp = [sh[0], sh[1] + .025 * h];
    const legs = pose.legs.map(L => { const k = at(hip, L.th, .245 * h, d); return { k, a: at(k, L.sh, .25 * h, d) }; });
    const arms = pose.arms.map(A => { const e = at(sp, A.u, .17 * h, d); return { e, w: at(e, A.f, .16 * h, d) }; });
    const hc = at(sh, PI - lean * .4 - (pose.nod || 0), .115 * h, d);
    return { h, d, hip, sh, sp, legs, arms, hc, lean };
  }

  function drawPerson(P, J, extra = {}) {
    const { h, d, hip, sh, sp, legs, arms, hc, lean } = J;
    const arm = (A, f) => {
      seg(sp, A.e, .056 * h, shade(P.shirt, f));
      seg(A.e, A.w, .046 * h, P.sleeves === "short" ? shade(P.skin, f) : shade(P.shirt, f));
      ell(A.w[0] + d * .012 * h, A.w[1], .025 * h, .025 * h, shade(P.skin, f));
    };
    const leg = (L, f) => {
      seg(hip, L.k, .09 * h, shade(P.pants, f));
      seg(L.k, L.a, .072 * h, shade(P.pants, f));
      seg([L.a[0] - d * .02 * h, L.a[1] + .012 * h], [L.a[0] + d * .08 * h, L.a[1] + .016 * h], .046 * h, P.shoe);
    };
    arm(arms[0], .68);
    leg(legs[0], .68);
    // torso, vest, pelvis, neck
    seg(at(hip, PI - lean, .05 * h, d), at(hip, PI - lean, .25 * h, d), .14 * h, P.shirt);
    if (P.vest) {
      seg(at(hip, PI - lean, .09 * h, d), at(hip, PI - lean, .24 * h, d), .148 * h, P.vest);
      const m = at(hip, PI - lean, .15 * h, d);
      seg([m[0] - .068 * h, m[1]], [m[0] + .068 * h, m[1]], .02 * h, "#ececec");
    }
    seg(hip, at(hip, PI - lean, .06 * h, d), .125 * h, P.pants);
    seg(sh, at(sh, PI - lean, .06 * h, d), .05 * h, P.skin);
    leg(legs[1], 1);
    // head
    const hx = hc[0], hy = hc[1];
    if (P.style === "long") seg([hx - d * .035 * h, hy - .01 * h], [hx - d * .05 * h, hy + .1 * h], .06 * h, P.hair);
    if (P.style !== "none") ell(hx - d * .012 * h, hy - .01 * h, .062 * h, .066 * h, P.hair);
    if (P.style === "bun") ell(hx - d * .062 * h, hy - .045 * h, .03 * h, .03 * h, P.hair);
    ell(hx + d * .006 * h, hy, .055 * h, .066 * h, P.skin);
    poly([[hx + d * .05 * h, hy - .012 * h], [hx + d * .072 * h, hy + .015 * h], [hx + d * .05 * h, hy + .021 * h]], P.skin);
    ell(hx - d * .006 * h, hy + .004 * h, .012 * h, .017 * h, shade(P.skin, .85));
    if (P.style === "curly") [[-.035, -.045], [0, -.058], [.032, -.05], [-.055, -.015]].forEach(([a, b]) => ell(hx + d * a * h, hy + b * h, .027 * h, .027 * h, P.hair));
    else if (P.style !== "none") ell(hx - d * .004 * h, hy - .045 * h, .056 * h, P.style === "crop" ? .022 * h : .03 * h, P.hair);
    dot(hx + d * .033 * h, hy - .008 * h, .0075 * h, "#151515");
    if (P.hat) {
      ell(hx - d * .002 * h, hy - .036 * h, .067 * h, .052 * h, P.hat, 0, PI, TAU);
      seg([hx - d * .07 * h, hy - .034 * h], [hx + d * .1 * h, hy - .034 * h], .016 * h, P.hat);
    }
    if (P.phones) {
      ctx.strokeStyle = rim ? RIMC : "#1b1b1b"; ctx.lineWidth = .016 * h + (rim ? 2.4 : 0);
      ctx.beginPath(); ctx.ellipse(hx, hy - .004 * h, .07 * h, .076 * h, 0, PI * 1.05, PI * 1.95); ctx.stroke();
      ell(hx - d * .006 * h, hy + .004 * h, .021 * h, .027 * h, "#222");
    }
    extra.mid && extra.mid();
    arm(arms[1], 1);
    extra.front && extra.front();
  }

  /* ---------- poses ---------- */
  function walkPose(p, mode) {
    const legs = [0, 1].map(j => {
      const ph = p + j * PI, th = .42 * Math.sin(ph);
      return { th, sh: th - (.06 + .95 * Math.max(0, Math.cos(ph + .2)) ** 2) };
    });
    let arms, lean = .04;
    if (mode === "box") { arms = [{ u: .3, f: 1.5 }, { u: .38, f: 1.55 }]; lean = -.03; }
    else if (mode === "dolly") { arms = [{ u: .8, f: 1.2 }, { u: .85, f: 1.25 }]; lean = .14; }
    else arms = [0, 1].map(j => { const u = -.36 * Math.sin(p + j * PI); return { u, f: u + .3 + .2 * Math.max(0, -Math.sin(p + j * PI)) }; });
    return { hipH: .515 + .008 * Math.cos(2 * p), lean, legs, arms };
  }
  function standPose(act = "idle", seed = 0) {
    const sway = Math.sin(t * 1.1 + seed) * .015;
    const legs = [{ th: -.04 + sway, sh: -.04 + sway }, { th: .06 + sway, sh: .03 + sway }];
    let arms = [{ u: .06, f: .14 }, { u: .02 + sway, f: .12 }], lean = sway * .5, nod = 0;
    if (act === "sip") { const c = (t + seed) % 6; arms[1] = c < 1.6 ? { u: .25, f: -2.55 } : { u: .12, f: 1.25 }; nod = c < 1.6 ? -.12 : 0; }
    if (act === "talk") arms[1] = { u: .35 + .18 * Math.sin(t * 3 + seed), f: 1.3 + .45 * Math.sin(t * 3.4 + seed) };
    if (act === "point") arms[1] = { u: 2.15 + .08 * Math.sin(t * 2), f: 2.3 + .1 * Math.sin(t * 2.4) };
    if (act === "reach") { arms = [{ u: .9, f: 1.6 + .2 * Math.sin(t * 5 + 1) }, { u: 1.5 + .06 * Math.sin(t * 3), f: 1.75 + .25 * Math.sin(t * 7) }]; lean = .08; }
    if (act === "cheer") { arms = [{ u: 2.7 + .2 * Math.sin(t * 9 + seed), f: 2.95 }, { u: 2.8 + .2 * Math.sin(t * 9 + seed + 1), f: 3.05 }]; lean = -.06; }
    return { hipH: .515, lean, legs, arms, nod };
  }
  function sitPose(act, seed, speed = 14) {
    const legs = [{ th: 1.42, sh: -.12 }, { th: 1.52, sh: .02 }];
    let arms, lean = .14 + Math.sin(t * 1.2 + seed) * .02;
    if (act === "cheer") { arms = [{ u: 2.6, f: 2.9 }, { u: 2.75 + .15 * Math.sin(t * 8), f: 3 }]; lean = -.28; }
    else arms = [0, 1].map(j => ({ u: .5, f: 1.42 + .07 * Math.sin(t * speed + j * 2.1 + seed) }));
    return { hipH: .275, lean, legs, arms };
  }

  /* ---------- state ---------- */
  let W = 0, H = 0, s = 1, G = 0, H0 = 72, narrow = false;
  const lay = {};
  let units = 7, cap = 12, deployT = 0, build = 1, boost = 0, t = 0, last = 0, running = false, spawn = 0;
  let flash = [];
  const glyphs = [], floats = [];
  const crew = {
    workers: [
      { kind: "box", P: makePerson({ hat: "#e9c64a", vest: "#c6e04c" }) },
      { kind: "dolly", P: makePerson({ hat: "#ececec", vest: "#e98a3a" }) },
      { kind: "robot" },
      { kind: "box", P: makePerson({ hat: "#e9c64a", vest: "#c6e04c" }) },
      { kind: "box", P: makePerson({ hat: "#ececec", vest: "#e98a3a", style: "long" }) },
    ].map((w, i) => Object.assign(w, {
      i, x: 0, dir: 1, state: i % 2 ? "toPick" : "toDrop", load: i % 2 ? 0 : 1,
      wait: i * .3, phase: i * 1.7, speed: w.kind === "robot" ? 1.1 : rnd(.9, 1.08),
    })),
    engineer: makePerson({ dir: -1, shirt: "#2f3b4c", sleeves: "long" }),
    presenter: makePerson({ dir: -1 }),
    listener: makePerson({ dir: -1 }),
    dev1: makePerson({ phones: true }),
    dev2: makePerson({ style: pickOf(["long", "bun"]) }),
  };
  const cat = { x: -60, wait: 7, phase: 0, mode: "walk", gy: 0, u: 0, clicks: [], x0: 0, x1: 0, g0: 0, g1: 0, keysT: 0, typeT: 0 };
  const drone = { x: 0, on: false, wait: 12, dir: 1 };
  const activeWorkers = () => crew.workers.filter(w => !narrow || w.i < 3);

  function resize() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    narrow = W < 700;
    // phones get a closer, larger view of the crew
    s = narrow ? Math.max(.62, Math.min(.9, W / 470)) : Math.max(.55, Math.min(1.25, W / 1000));
    H0 = 72 * s; G = H - 18;
    lay.vanX = 4; lay.vanW = (narrow ? 96 : 128) * s;
    lay.stack = lay.vanX + lay.vanW + 26 * s;
    lay.pick = lay.stack + 24 * s + .12 * H0;
    lay.rackA = W * (narrow ? .47 : .37);
    lay.rackB = lay.rackA + 54 * s;
    lay.engineer = lay.rackB + 23 * s + .27 * H0;
    lay.wb = W * .535;
    lay.presenter = lay.wb + .45 * H0 + .2 * H0;
    lay.listener = lay.presenter + .5 * H0;
    lay.dev1 = W * (narrow ? .7 : .675);
    lay.dev2 = W * .835;
    lay.lamp = W * .805;
    lay.plant = W - 16 * s;
    cap = narrow ? 6 : 12;
    if (flash.length !== cap) { flash = new Array(cap).fill(0); units = Math.min(units, cap - 1); }
    activeWorkers().forEach((w, n, all) => { if (!w.x || w.x > W) w.x = lay.pick + (lay.rackA - lay.pick) * ((n + .5) / all.length); });
    if (!running) draw();
  }

  /* ---------- props ---------- */
  function serverBox(x, y, w, h, n = -1) {
    box(x, y, w, h, "#2d323b", Math.min(2, h * .2));
    if (rim) return;
    ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(x + w * .1, y + h * .45, w * .45, Math.max(1, h * .1));
    const on = n < 0 || ((t * 3 + n * 1.7) | 0) % 3 !== 0;
    dot(x + w - h * .35, y + h * .5, Math.max(1, h * .12), on ? LED : "#3b3f46");
    if (n >= 0 && (((t * 2.2 + n) | 0) % 4)) dot(x + w - h * .75, y + h * .5, Math.max(1, h * .1), "#ffb347");
    if (n >= 0 && flash[n] > 0) { ctx.fillStyle = `rgba(255,255,255,${flash[n] * .8})`; ctx.fillRect(x, y, w, h); }
  }

  function van() {
    const k = s, x0 = lay.vanX, vw = lay.vanW, vh = 54 * k, base = G - 9 * k;
    figure(() => {
      box(x0 + 30 * k, base - vh, vw - 30 * k, vh, "#2b3038", 5 * k);
      poly([[x0, base], [x0, base - vh * .48], [x0 + 9 * k, base - vh * .8], [x0 + 34 * k, base - vh * .84], [x0 + 34 * k, base]], "#2b3038");
      poly([[x0 + 4 * k, base - vh * .5], [x0 + 11 * k, base - vh * .74], [x0 + 28 * k, base - vh * .76], [x0 + 28 * k, base - vh * .5]], "#55687a");
      box(x0 + vw - 2 * k, base - vh + 2 * k, 5 * k, vh - 6 * k, "#22262d", k);
      seg([x0 + vw + 2 * k, base - 3 * k], [x0 + vw + 22 * k, G - 1], 3 * k, "#4a4f57");
      [x0 + 20 * k, x0 + vw - 22 * k].forEach(wx => { ell(wx, base, 9.5 * k, 9.5 * k, "#111"); ell(wx, base, 4 * k, 4 * k, "#6b7078"); });
      // supply stack
      const bw = 22 * k, bh = 10 * k, sx = lay.stack;
      serverBox(sx - bw - k, G - bh, bw, bh); serverBox(sx + k, G - bh, bw, bh); serverBox(sx - bw / 2, G - 2 * bh - k, bw, bh);
      if (!rim) {
        ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.font = mono(Math.max(7, 8 * k)); ctx.textAlign = "left";
        ctx.fillText("⚡ GPU SUPPLY CO.", x0 + 38 * k, base - vh * .42);
        dot(x0 + 2 * k, base - 12 * k, 2 * k, "#ffd9a0");
      }
    });
  }

  function rack(cx, start, label) {
    const k = s, w = 46 * k, slot = 12 * k, pad = 5 * k, rh = 6 * slot + pad * 2, x = cx - w / 2, y = G - rh - 6 * k;
    figure(() => {
      box(x, y, w, rh, "#16181d", 2 * k);
      seg([x + 4 * k, y + rh], [x + 4 * k, G], 3 * k, "#2a2d33");
      seg([x + w - 4 * k, y + rh], [x + w - 4 * k, G], 3 * k, "#2a2d33");
      for (let i = 0; i < 6; i++) {
        const uy = y + rh - pad - (i + 1) * slot, n = start + i;
        if (n < units) serverBox(x + pad, uy + k, w - pad * 2, slot - 2 * k, n);
        else if (!rim) { ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(x + pad + 2 * k, uy + slot / 2, w - pad * 2 - 4 * k, 1); }
      }
    });
    ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.font = mono(Math.max(7, 8.5 * k)); ctx.textAlign = "center";
    ctx.fillText(label, cx, y - 6 * k);
    return { y, mid: y + rh * .45, right: x + w };
  }

  function whiteboard(x) {
    const h0 = H0, bx = x - .45 * h0, by = G - 1.05 * h0, bw = .9 * h0, bh = .55 * h0;
    figure(() => {
      seg([x - .36 * h0, G], [x - .36 * h0, by + bh], .03 * h0, "#3a3e45");
      seg([x + .36 * h0, G], [x + .36 * h0, by + bh], .03 * h0, "#3a3e45");
      box(bx, by, bw, bh, "#d9dbde", .015 * h0);
      seg([bx + .05 * h0, by + bh + .02 * h0], [bx + bw - .05 * h0, by + bh + .02 * h0], .02 * h0, "#7a7f87");
    });
    // a little neural network sketched on the board
    const u = bw / 10, v = bh / 6, layers = [[2, 3], [5, 4], [8, 2]];
    const pts = layers.map(([lx, n]) => Array.from({ length: n }, (_, i) => [bx + lx * u, by + (1 + (i + .5) * 4 / n) * v]));
    ctx.strokeStyle = "rgba(77,85,102,.55)"; ctx.lineWidth = Math.max(.7, .9 * s);
    ctx.beginPath();
    for (let l = 0; l < pts.length - 1; l++) pts[l].forEach(([x1, y1]) => pts[l + 1].forEach(([x2, y2]) => { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }));
    ctx.stroke();
    ctx.strokeStyle = "#4d5566"; ctx.lineWidth = Math.max(1, 1.3 * s); ctx.fillStyle = "#d9dbde";
    pts.flat().forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, .38 * u, 0, TAU); ctx.fill(); ctx.stroke(); });
  }

  function lamp(x) {
    const h0 = H0, top = G - 1.08 * h0;
    const gr = ctx.createLinearGradient(0, top, 0, G);
    gr.addColorStop(0, "rgba(255,220,160,.17)"); gr.addColorStop(1, "rgba(255,220,160,0)");
    ctx.fillStyle = gr; ctx.beginPath();
    ctx.moveTo(x - .11 * h0, top + .09 * h0); ctx.lineTo(x - .55 * h0, G); ctx.lineTo(x + .55 * h0, G); ctx.lineTo(x + .11 * h0, top + .09 * h0); ctx.fill();
    figure(() => {
      seg([x + .28 * h0, G - .02 * h0], [x + .28 * h0, top - .06 * h0], .025 * h0, "#30343a");
      curve([x + .28 * h0, top - .06 * h0], [x + .2 * h0, top - .14 * h0], [x, top - .02 * h0], .022 * h0, "#30343a");
      ell(x + .28 * h0, G - .015 * h0, .09 * h0, .02 * h0, "#30343a");
      poly([[x - .12 * h0, top + .09 * h0], [x - .06 * h0, top - .02 * h0], [x + .06 * h0, top - .02 * h0], [x + .12 * h0, top + .09 * h0]], "#3c4149");
    });
    dot(x, top + .085 * h0, .03 * h0, "#ffe2b0");
  }

  function plant(x) {
    const h0 = H0, py = G - .2 * h0;
    figure(() => {
      [[-1.9, .55], [-1.55, .7], [-1.25, .62], [-2.2, .45], [-.95, .45]].forEach(([a, len], i) => {
        const aa = a + Math.sin(t * 1.3 + i) * .04, L = len * h0;
        ell(x + Math.cos(aa) * L / 2, py + Math.sin(aa) * L / 2, L / 2, .05 * h0, i % 2 ? "#4f7a52" : "#3d6643", aa);
      });
      poly([[x - .1 * h0, G], [x - .13 * h0, py], [x + .13 * h0, py], [x + .1 * h0, G]], "#6b4f3a");
    });
  }

  function steam(x, y, h0, seed) {
    for (let j = 0; j < 2; j++) {
      ctx.beginPath();
      for (let i = 0; i <= 10; i++) {
        const yy = y - i * .022 * h0, xx = x + j * .03 * h0 + Math.sin(t * 2.5 + i * .6 + j * 2 + seed) * .025 * h0;
        i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy);
      }
      ctx.strokeStyle = `rgba(255,255,255,${.22 + .1 * Math.sin(t * 2 + j)})`; ctx.lineWidth = 1; ctx.stroke();
    }
  }

  function glow(x, y, r) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(190,215,255,${boost > 0 ? .22 : .12})`); g.addColorStop(1, "rgba(190,215,255,0)");
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  function station(x, P, kind, seed) {
    const h0 = P.h * s, deskY = G - .34 * h0, seatY = G - .235 * h0;
    const dx0 = x + .17 * h0, dx1 = x + 1.25 * h0;
    const scr = kind === "monitor" ? [x + .55 * h0, deskY - .28 * h0] : [x + .48 * h0, deskY - .2 * h0];
    glow(scr[0] - .05 * h0, scr[1], .75 * h0);
    figure(() => {   // chair
      seg([x - .2 * h0, seatY - .02 * h0], [x - .25 * h0, seatY - .42 * h0], .07 * h0, "#23262c");
      box(x - .2 * h0, seatY, .36 * h0, .045 * h0, "#23262c", .02 * h0);
      seg([x - .02 * h0, seatY + .04 * h0], [x - .02 * h0, G - .06 * h0], .035 * h0, "#3a3e45");
      seg([x - .16 * h0, G - .04 * h0], [x + .12 * h0, G - .04 * h0], .03 * h0, "#3a3e45");
    });
    const pose = deployT > 0 ? sitPose("cheer", seed) : sitPose("type", seed, boost > 0 ? 34 : 14);
    const J = joints(P, x, G, pose);
    figure(() => drawPerson(P, J));
    figure(() => {   // desk, screen, mug
      box(dx0, deskY, dx1 - dx0, .05 * h0, "#3d424b", .01 * h0);
      seg([dx0 + .05 * h0, deskY + .04 * h0], [dx0 + .05 * h0, G], .035 * h0, "#2b2f36");
      box(dx1 - .3 * h0, deskY + .05 * h0, .26 * h0, .29 * h0, "#2a2e35", .01 * h0);
      if (kind === "monitor") {
        const mx = x + .55 * h0;
        seg([mx + .04 * h0, deskY], [mx + .04 * h0, deskY - .12 * h0], .03 * h0, "#2b2f36");
        box(mx - .04 * h0, deskY - .016 * h0, .17 * h0, .018 * h0, "#2b2f36");
        box(mx, deskY - .45 * h0, .05 * h0, .33 * h0, "#15171b", .01 * h0);
        box(x + .25 * h0, deskY - .018 * h0, .2 * h0, .018 * h0, "#5a5f67");
      } else {
        const lx = x + .26 * h0;
        box(lx, deskY - .025 * h0, .28 * h0, .025 * h0, "#b9bec6", .005 * h0);
        poly([[lx + .28 * h0, deskY - .025 * h0], [lx + .3 * h0, deskY - .03 * h0], [lx + .22 * h0, deskY - .31 * h0], [lx + .2 * h0, deskY - .3 * h0]], "#b9bec6");
      }
      box(x + .95 * h0, deskY - .1 * h0, .07 * h0, .1 * h0, "#e6e6e6", .01 * h0);
    });
    steam(x + .975 * h0, deskY - .12 * h0, h0, seed);
    if (kind === "monitor" && !rim) { ctx.fillStyle = `rgba(190,215,255,${boost > 0 ? .9 : .55})`; ctx.fillRect(x + .55 * h0 - 1.5, deskY - .43 * h0, 1.5, .29 * h0); }
    return scr;
  }

  function carryBox(J) {
    const h = J.h, d = J.d, a = J.arms[0].w, b = J.arms[1].w, bw = .32 * h, bh = .15 * h;
    const cx = (a[0] + b[0]) / 2 + d * .07 * h, cy = (a[1] + b[1]) / 2 - .045 * h;
    serverBox(cx - bw / 2, cy - bh / 2, bw, bh);
  }
  function dolly(J, load, g) {
    const h = J.h, d = J.d, hand = J.arms[1].w, base = [hand[0] + d * .34 * h, g - .05 * h];
    seg(hand, base, .024 * h, "#8a9099");
    seg(base, [base[0] + d * .1 * h, base[1] + .012 * h], .022 * h, "#8a9099");
    for (let k = 0; k < load; k++) serverBox(base[0] - (d > 0 ? .2 : .09) * h, base[1] - .02 * h - (k + 1) * .145 * h, .29 * h, .135 * h);
    ell(base[0], g - .045 * h, .045 * h, .045 * h, "#151515");
    ell(base[0], g - .045 * h, .016 * h, .016 * h, "#6b7078");
  }

  function drawRobot(w) {
    const h = 72 * s, d = w.dir, x = w.x, party = deployT > 0;
    const g = G - (party ? Math.abs(Math.sin(t * 8)) * .08 * h : Math.abs(Math.sin(w.phase * 2)) * .008 * h);
    figure(() => {
      seg([x + d * .16 * h, g - .14 * h], [x + d * .42 * h, g - .14 * h], .022 * h, "#8a9099");
      if (w.load) serverBox(x + (d > 0 ? .18 : -.42) * h, g - .29 * h, .24 * h, .13 * h);
      box(x - .17 * h, g - .32 * h, .34 * h, .24 * h, "#c9ced6", .05 * h);
      box(x - .1 * h + d * .03 * h, g - .45 * h, .2 * h, .12 * h, "#d7dbe1", .04 * h);
      seg([x - d * .04 * h, g - .45 * h], [x - d * .04 * h, g - .53 * h], .012 * h, "#8a9099");
      [x - .1 * h, x + .1 * h].forEach(wx => { ell(wx, g - .06 * h, .055 * h, .055 * h, "#151515"); ell(wx, g - .06 * h, .02 * h, .02 * h, "#6b7078"); });
      if (!rim) {
        ctx.fillStyle = "#111"; ctx.fillRect(x - .04 * h + d * .04 * h, g - .42 * h, .12 * h, .05 * h);
        dot(x + d * .05 * h, g - .395 * h, .012 * h, LED);
        dot(x - d * .04 * h, g - .535 * h, .014 * h, ((t * 2) | 0) % 2 ? "#ff5a5a" : "#5a2a2a");
      }
    });
  }

  function drawWorker(w) {
    if (w.kind === "robot") return drawRobot(w);
    const P = w.P, party = deployT > 0;
    P.dir = w.dir;
    const g = G - (party ? Math.abs(Math.sin(t * 7 + w.i * 1.3)) * .1 * P.h * s : 0);
    const moving = w.wait <= 0 && !party;
    const mode = party ? "party" : w.kind === "dolly" ? "dolly" : w.load ? "box" : "free";
    let pose = party ? standPose("cheer", w.i) : moving ? walkPose(w.phase, mode) : standPose("idle", w.i);
    if (!party && !moving && mode === "box") pose.arms = [{ u: .3, f: 1.5 }, { u: .38, f: 1.55 }];
    if (!party && !moving && mode === "dolly") { pose.arms = [{ u: .8, f: 1.2 }, { u: .85, f: 1.25 }]; pose.lean = .14; }
    const J = joints(P, w.x, g, pose);
    figure(() => drawPerson(P, J, {
      mid: mode === "box" ? () => carryBox(J) : null,
      front: mode === "dolly" ? () => dolly(J, w.load, g) : null,
    }));
  }

  function drawCat() {
    if (cat.mode === "walk" && (cat.x < -40 || cat.x > W + 40)) return;
    const k = s * 1.1, x = cat.x, p = cat.phase, gy = cat.mode === "walk" ? G : cat.gy, by = gy - 9 * k;
    const air = cat.mode === "jump" || cat.mode === "hop";
    figure(() => {
      const tail = cat.mode === "keys" ? Math.sin(t * 9) * 5 * k : Math.sin(t * 3) * 2 * k;
      curve([x - 10 * k, by - 1 * k], [x - 19 * k, by - 2 * k], [x - 16 * k + tail, by - 13 * k], 2.2 * k, "#2a2a2a");
      [[-7, 0], [-5, PI], [6, PI * .5], [8, PI * 1.5]].forEach(([ox, o], i) => {
        let sw = Math.sin(p + o) * 2.6 * k, footY = gy - 1;
        if (air) { sw = (i < 2 ? -3 : 3) * k; footY = by + 5 * k; }
        if (cat.mode === "keys") { sw = 0; footY = i >= 2 ? gy - 1 - Math.max(0, Math.sin(p + i * PI)) * 4 * k : gy - 1; }
        seg([x + ox * k, by + 2 * k], [x + ox * k + sw, footY], 2.2 * k, "#2a2a2a");
      });
      ell(x, by, 11 * k, 5 * k, "#2a2a2a");
      ell(x + 11 * k, by - 4 * k, 4.6 * k, 4.2 * k, "#2a2a2a");
      poly([[x + 8 * k, by - 6 * k], [x + 8.6 * k, by - 11 * k], [x + 11 * k, by - 7.5 * k]], "#2a2a2a");
      poly([[x + 11.5 * k, by - 7.5 * k], [x + 13.6 * k, by - 11 * k], [x + 14.2 * k, by - 6 * k]], "#2a2a2a");
      dot(x + 13 * k, by - 4.6 * k, .9 * k, "#9dff8a");
    });
  }

  function catHit(mx, my) {
    if (cat.mode !== "walk" || cat.x < -20 || cat.x > W + 20) return false;
    const k = s * 1.1;
    return Math.abs(mx - (cat.x + 2 * k)) < 24 * k && Math.abs(my - (G - 9 * k)) < 20 * k;
  }
  function catJump() {
    const h0 = crew.dev1.h * s, deskY = G - .34 * h0;
    Object.assign(cat, { mode: "jump", u: 0, x0: cat.x, x1: lay.dev1 + .33 * h0, g0: G, g1: deskY });
    floats.push({ text: "meow?! 🐈", x: cat.x, y: G - 30 * s, life: 0 });
  }
  function catStep(dt) {
    const k = s * 1.1;
    if (cat.mode === "jump" || cat.mode === "hop") {
      cat.u = Math.min(1, cat.u + dt / (cat.mode === "jump" ? .75 : .5));
      const u = cat.u;
      cat.x = cat.x0 + (cat.x1 - cat.x0) * u;
      cat.gy = cat.g0 + (cat.g1 - cat.g0) * u - Math.sin(PI * u) * 46 * s;
      if (u >= 1) {
        if (cat.mode === "jump") {
          Object.assign(cat, { mode: "keys", keysT: 4.2, gy: cat.g1 });
          boost = 4.2;
          floats.push({ text: "🐈 cat is typing…", x: lay.dev1 + .5 * H0, y: G - 1.1 * H0, life: 0 });
          window.dispatchEvent(new Event("egg:cat"));
        } else { cat.mode = "walk"; cat.gy = G; }
      }
      return true;
    }
    if (cat.mode === "keys") {
      cat.phase += dt * 26; cat.keysT -= dt; cat.typeT -= dt;
      if (cat.typeT <= 0) {
        cat.typeT = .07;
        glyphs.push({ ch: pickOf("asdfjkl;qwertyuiop".split("")), x: cat.x + rnd(-8, 8) * k, y: cat.gy - 14 * k, vx: rnd(-14, 14) * s, vy: -rnd(20, 34) * s, life: 0, max: rnd(1, 1.6) });
      }
      if (cat.keysT <= 0) Object.assign(cat, { mode: "hop", u: 0, x0: cat.x, x1: cat.x + 46 * s, g0: cat.gy, g1: G });
      return true;
    }
    return false;
  }

  function drawDrone() {
    if (!drone.on) return;
    const k = s, x = drone.x, y = Math.max(34, G - 2.7 * H0) + Math.sin(t * 2.2) * 4 * k;
    figure(() => {
      seg([x, y + 4 * k], [x, y + 14 * k], 1, "#8a9099");
      serverBox(x - 10 * k, y + 14 * k, 20 * k, 9 * k);
      seg([x - 17 * k, y - 3 * k], [x + 17 * k, y - 3 * k], 2.4 * k, "#2f3237");
      ell(x, y, 11 * k, 4.6 * k, "#2f3237");
    });
    [-17, 17].forEach(o => { ctx.fillStyle = `rgba(255,255,255,${.25 + .2 * Math.sin(t * 40 + o)})`; ctx.beginPath(); ctx.ellipse(x + o * k, y - 6 * k, 9 * k, 1.4 * k, 0, 0, TAU); ctx.fill(); });
    dot(x - 11 * k, y + 1 * k, 1.4 * k, ((t * 3) | 0) % 2 ? "#ff5a5a" : "#511");
    dot(x + 11 * k, y + 1 * k, 1.4 * k, ((t * 3) | 0) % 2 ? "#511" : LED);
  }

  function deployFx(top) {
    const p = Math.min(1, (5 - deployT) / .8), k = s;
    const cx = narrow ? lay.rackA : (lay.rackA + lay.rackB) / 2, cy = top - 46 * k;
    ctx.save(); ctx.setLineDash([3 * k, 4 * k]); ctx.lineDashOffset = -t * 30;
    ctx.strokeStyle = `rgba(57,255,122,${.7 * p})`; ctx.lineWidth = 1.4;
    ctx.beginPath();
    (narrow ? [lay.rackA] : [lay.rackA, lay.rackB]).forEach(rx => { ctx.moveTo(rx, top); ctx.lineTo(cx, cy + 22 * k); });
    ctx.stroke(); ctx.restore();
    // a small network: activations sweep left to right
    const L = [3, 4, 4, 2], gx = 20 * k, gy = 11 * k;
    const nodes = L.map((n, l) => Array.from({ length: n }, (_, i) => [cx + (l - (L.length - 1) / 2) * gx, cy + (i - (n - 1) / 2) * gy]));
    const wave = (t * 1.6) % 1.4;
    ctx.lineWidth = 1;
    for (let l = 0; l < nodes.length - 1; l++) {
      const hot = Math.max(0, 1 - Math.abs(wave - (l + .5) / L.length) * 4);
      ctx.strokeStyle = `rgba(255,255,255,${p * (.12 + .5 * hot)})`;
      ctx.beginPath();
      nodes[l].forEach(([x1, y1]) => nodes[l + 1].forEach(([x2, y2]) => { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }));
      ctx.stroke();
    }
    nodes.forEach((col, l) => {
      const hot = Math.max(0, 1 - Math.abs(wave - l / (L.length - 1)) * 3);
      col.forEach(([x, y]) => {
        ctx.fillStyle = hot > .3 ? `rgba(57,255,122,${p * (.5 + .5 * hot)})` : `rgba(255,255,255,${p * .75})`;
        ctx.beginPath(); ctx.arc(x, y, 2.6 * k, 0, TAU); ctx.fill();
      });
    });
    const acc = (95 + ((build * 7) % 40) / 10).toFixed(1);
    ctx.fillStyle = `rgba(57,255,122,${p})`; ctx.font = mono(11 * Math.max(s, .9)); ctx.textAlign = "center";
    ctx.fillText(`model trained ✓  run #${build} · acc ${acc}%`, cx, cy - 40 * k);
  }

  /* ---------- frame ---------- */
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const fl = ctx.createLinearGradient(0, G, 0, H);
    fl.addColorStop(0, "rgba(255,255,255,.07)"); fl.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = fl; ctx.fillRect(0, G, W, H - G);
    ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.fillRect(0, G, W, 1);

    if (!narrow) { lamp(lay.lamp); whiteboard(lay.wb); }
    van();
    const ra = rack(lay.rackA, 0, "gpu-0");
    if (!narrow) {
      const rb = rack(lay.rackB, 6, "gpu-1");
      const party = deployT > 0;
      const P = crew.engineer, J = joints(P, lay.engineer, G, standPose(party ? "cheer" : "reach", 3));
      if (!party) {
        ctx.strokeStyle = "rgba(57,255,122,.55)"; ctx.lineWidth = Math.max(1, 1.4 * s);
        ctx.beginPath(); ctx.moveTo(rb.right, rb.mid);
        ctx.quadraticCurveTo((rb.right + J.arms[1].w[0]) / 2, G - .1 * H0, J.arms[1].w[0], J.arms[1].w[1]); ctx.stroke();
      }
      figure(() => drawPerson(P, J));
      const act = party ? "cheer" : ((t / 4) | 0) % 2 ? "talk" : "point";
      const J1 = joints(crew.presenter, lay.presenter, G, standPose(act, 5));
      figure(() => drawPerson(crew.presenter, J1));
      const J2 = joints(crew.listener, lay.listener, G, standPose(party ? "cheer" : "sip", 9));
      figure(() => drawPerson(crew.listener, J2));
    }
    if (deployT > 0) deployFx(ra.y);
    const scr = [station(lay.dev1, crew.dev1, "monitor", 1)];
    if (!narrow) { scr.push(station(lay.dev2, crew.dev2, "laptop", 2)); plant(lay.plant); }
    lay.scr = scr;
    activeWorkers().forEach(drawWorker);
    drawCat();
    drawDrone();

    ctx.textAlign = "center";
    glyphs.forEach(g => {
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0, 1 - g.life / g.max) * .8})`;
      ctx.font = mono(10 * Math.max(s, .85)); ctx.fillText(g.ch, g.x, g.y);
    });
    floats.forEach(f => {
      ctx.fillStyle = `rgba(57,255,122,${Math.max(0, 1 - f.life / 1.8)})`;
      ctx.font = mono(12 * Math.max(s, .9)); ctx.fillText(f.text, f.x, f.y);
    });
    ctx.font = mono(10.5 * Math.max(s, .9)); ctx.textAlign = "left"; ctx.fillStyle = "rgba(255,255,255,.55)";
    const crewN = narrow ? 3 : 9;
    ctx.fillText(deployT > 0 ? `run #${build} · status: trained · crew: ${crewN} online` : `run #${build} · loading gpus ${units}/${cap} · crew: ${crewN} online`, 0, 16);
    if (!narrow && !prefersReduced) { ctx.textAlign = "right"; ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillText("click the scene to run an experiment ↓", W, 16); }
  }

  function step(dt) {
    t += dt;
    boost = Math.max(0, boost - dt);
    for (let i = 0; i < cap; i++) flash[i] = Math.max(0, flash[i] - dt * 2);
    if (deployT > 0) { deployT -= dt; if (deployT <= 0) { units = 0; build++; } }

    activeWorkers().forEach(w => {
      if (deployT > 0) return;
      if (w.wait > 0) { w.wait -= dt; return; }
      const reach = w.kind === "dolly" ? .52 : w.kind === "robot" ? .46 : .3;
      const target = w.state === "toDrop" ? lay.rackA - 23 * s - reach * H0 - w.i * 4 * s : lay.pick + w.i * 6 * s;
      const dx = target - w.x;
      if (Math.abs(dx) < 1.5) {
        if (w.state === "toDrop") {
          const n = Math.min(w.load, cap - units);
          for (let k = 0; k < n; k++) flash[units++] = 1;
          w.load = 0; w.state = "toPick"; w.wait = .5; w.dir = -1;
          if (units >= cap && deployT <= 0) {
            deployT = 5;
            floats.push({ text: "model.fit() ✓", x: lay.dev1 + .5 * H0, y: G - 1.1 * H0, life: 0 });
          }
        } else { w.load = w.kind === "dolly" ? 2 : 1; w.state = "toDrop"; w.wait = .6; w.dir = 1; }
        return;
      }
      w.dir = Math.sign(dx);
      const v = 58 * s * w.speed * (w.load ? .85 : 1);
      w.x += w.dir * Math.min(Math.abs(dx), v * dt);
      w.phase += dt * 10 * w.speed * (w.load ? .85 : 1);
    });

    spawn -= dt;
    if (spawn <= 0 && deployT <= 0 && lay.scr) {
      spawn = boost > 0 ? .05 : .26;
      const [sx, sy] = pickOf(lay.scr);
      glyphs.push({ ch: pickOf(GLYPHS), x: sx, y: sy - 4 * s, vx: rnd(-8, 12) * s, vy: -rnd(16, 28) * s, life: 0, max: rnd(1.8, 2.8) });
    }
    for (let i = glyphs.length - 1; i >= 0; i--) {
      const g = glyphs[i]; g.life += dt; g.x += g.vx * dt; g.y += g.vy * dt;
      if (g.life > g.max || g.y < 26) glyphs.splice(i, 1);
    }
    for (let i = floats.length - 1; i >= 0; i--) {
      const f = floats[i]; f.life += dt; f.y -= 22 * s * dt;
      if (f.life > 1.8) floats.splice(i, 1);
    }
    if (catStep(dt)) {}
    else if (cat.x < -40 || cat.x > W + 40) { cat.wait -= dt; if (cat.wait <= 0) { cat.x = -38; cat.wait = rnd(16, 28); } }
    if (cat.mode === "walk" && cat.x >= -38 && cat.x <= W + 40) { cat.x += 30 * s * dt; cat.phase += dt * 9; }
    if (!drone.on) {
      drone.wait -= dt;
      if (drone.wait <= 0) { drone.on = true; drone.dir = Math.random() < .5 ? 1 : -1; drone.x = drone.dir > 0 ? -40 : W + 40; drone.wait = rnd(18, 30); }
    } else {
      drone.x += drone.dir * 60 * s * dt;
      if (drone.x < -50 || drone.x > W + 50) drone.on = false;
    }
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    step(dt); draw();
    requestAnimationFrame(loop);
  }

  cv.addEventListener("click", e => {
    if (prefersReduced) return;
    const r0 = cv.getBoundingClientRect(), mx = e.clientX - r0.left, my = e.clientY - r0.top;
    if (catHit(mx, my)) {
      // easter egg: click the cat three times and it jumps onto the keyboard
      const now = performance.now();
      cat.clicks = cat.clicks.filter(c => now - c < 2500).concat(now);
      floats.push({ text: ["meow", "mrrp?", "MEOW!"][Math.min(2, cat.clicks.length - 1)], x: cat.x, y: G - 30 * s, life: 0 });
      sfx.meow(1 + (cat.clicks.length - 1) * .12);
      if (cat.clicks.length >= 3) { cat.clicks = []; catJump(); }
      return;
    }
    boost = 2.6;
    floats.push({ text: pickOf(SHIPS), x: lay.dev1 + .5 * H0, y: G - 1.1 * H0, life: 0 });
  });

  resize();
  addEventListener("resize", resize);
  if (prefersReduced) { draw(); return; }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; last = 0; requestAnimationFrame(loop); }
    else if (!e.isIntersecting) running = false;
  }).observe(cv);
}

/* ---------------- INIT ---------------- */
skills(); certs(); projects();
field(); cursorFx();
scrollFx(); cli(); misc(); arch(); footerScene(); paintEgg(); kidRoom(); pcHint(); soundToggle();
boot().then(textFx);
