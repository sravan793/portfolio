const PROJECTS = [
  { name: "SpendWise", tag: "full-stack", desc: "An expense tracker that remembers what you spent. FastAPI on the back, React on the front, deployed and alive.", tags: ["FastAPI", "Postgres", "React"], link: "https://spendwise-5gea.onrender.com", color: "mint" },
  { name: "Photon", tag: "graphics", desc: "A raytracer written in plain JavaScript, no libraries. Shadows, reflections and glass on a canvas.", tags: ["JavaScript", "Canvas"], link: "https://sravan793.github.io/photon/", color: "lav" },
  { name: "Ping", tag: "real-time", desc: "A chat app where messages land live. React with Supabase, auth included.", tags: ["React", "Supabase"], link: "https://sravan793.github.io/ping/", color: "peach" },
  { name: "GitCard", tag: "tool", desc: "Type a GitHub username and get a clean profile card with languages, stars and followers.", tags: ["HTML", "GitHub API"], link: "https://sravan793.github.io/gitcard/", color: "sky" },
  { name: "TextDiff", tag: "developer tool", desc: "Compare two blocks of text and see exactly what changed, word by word.", tags: ["JavaScript"], link: "https://sravan793.github.io/textdiff/", color: "mint" },
  { name: "BugFinder", tag: "web · AI", desc: "Turns an ordinary bug report into something a developer can actually act on.", tags: ["Web", "AI"], link: "https://bugfinder.manus.space", color: "lav" }
];

(function(){
  document.getElementById("rail").innerHTML = PROJECTS.map((p, i) => `
    <a class="tcard" href="${p.link}" target="_blank" rel="noopener">
      <div class="top"><span>${p.tag}</span><span class="live"><i></i>live</span></div>
      <div class="num">${String(i + 1).padStart(2, "0")}</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <span class="go">open ↗</span>
    </a>`).join("");
})();

(function(){
  document.getElementById("chapters").innerHTML = PROJECTS.map((p, i) => `
    <div class="chapter r">
      <div class="side"><b>${String(i + 1).padStart(2, "0")}</b>${p.tag}</div>
      <div class="body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="tile ${p.color}" data-tilt data-ini="${p.name.slice(0, 2).toUpperCase()}">
          <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
          <a class="open" href="${p.link}" target="_blank" rel="noopener">view project ↗</a>
        </div>
      </div>
    </div>`).join("");
})();

(function(){
  const SK = [
    ["Python", "back-end, scripts, data"],
    ["HTML", "structure"],
    ["CSS", "styling, layout"],
    ["GitHub", "version control, actions"]
  ];
  document.getElementById("skillGrid").innerHTML = SK.map(s => `<div class="skill r"><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");
})();

(function(){
  const words = ["PYTHON", "HTML", "CSS", "GITHUB"];
  const row = (outline) => words.map((w, i) => `<span>${(outline && i % 2 === 0) ? `<i>${w}</i>` : w} ✦ </span>`).join("");
  document.getElementById("mq").innerHTML = row(false) + row(false);
})();

(function(){
  const c = document.getElementById("curtain");
  if(sessionStorage.getItem("seen")){ c.remove(); return; }
  sessionStorage.setItem("seen","1");
  setTimeout(() => c.classList.add("up"), 850);
  setTimeout(() => c.remove(), 1900);
})();

(function(){
  const words = ["Let's build", "Say hi", "Small builds", "Music & movies"];
  const row = words.map((w,i) => `<span>${i % 2 ? `<em>${w}</em>` : w} ✦ </span>`).join("");
  document.getElementById("bigband").innerHTML = row + row;
})();

(function(){
  const h = document.getElementById("headline");
  const html = h.innerHTML;
  let i = 0;
  h.innerHTML = html.split(" ").map(w => `<span class="w" style="animation-delay:${(i++) * 55}ms">${w}</span>`).join(" ");
})();

(function(){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .1 });
  document.querySelectorAll(".r").forEach(el => io.observe(el));
})();

(function(){
  const els = document.querySelectorAll(".stat b");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.n, pad = +(el.dataset.pad || 0), t0 = performance.now();
      function step(t){
        const k = Math.min(1, (t - t0) / 900), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        el.textContent = pad ? String(v).padStart(pad, "0") : String(v);
        if(k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: .5 });
  els.forEach(el => io.observe(el));
})();

(function(){
  const bar = document.getElementById("bar");
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }, { passive: true });
})();

(function(){
  if(!window.matchMedia || !window.matchMedia("(pointer:fine)").matches) return;
  const dot = document.getElementById("dot"), ring = document.getElementById("ring");
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  window.addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = "translate(" + x + "px," + y + "px)";
  });
  document.addEventListener("pointerover", (e) => {
    ring.classList.toggle("big", !!e.target.closest("a,button,.tile,.skill"));
  });
  (function loop(){
    rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
    ring.style.transform = "translate(" + rx + "px," + ry + "px)";
    requestAnimationFrame(loop);
  })();
})();

(function(){
  document.querySelectorAll("[data-tilt]").forEach(el => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      el.style.transform = "perspective(900px) rotateY(" + (px * 6) + "deg) rotateX(" + (-py * 6) + "deg)";
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
})();

(function(){
  document.querySelectorAll("[data-tilt]").forEach(el => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
})();

(function(){
  if(!window.matchMedia || !window.matchMedia("(pointer:fine)").matches) return;
  const els = [...document.querySelectorAll("nav a, .contact .row a, .tile .open, .stat")];
  els.forEach(el => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.transform = "translate(" + (dx * 10) + "px," + (dy * 8) + "px)";
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
})();
