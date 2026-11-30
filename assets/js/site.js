/* Shared layout + page renderers. Content comes from data/lab.js. */
{
const L = window.LAB;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const page = document.body.dataset.page;
const TAGS = {genome:"3D genome", search:"Protein–DNA search", protein:"Proteins & IDPs", methods:"Methods", other:"Collaboration"};
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmtDate = d => { const [y,m,dd] = String(d).split("-"); return m ? (dd ? `${+dd} ` : "") + `${MONTHS[+m-1]} ${y}` : y; };
const initials = n => n.replace(/\(.*?\)/g,"").split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(0,2).map(w => w[0]).join("");
const helixMark = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 3c0 7 14 7 14 13S9 22 9 29" fill="none" stroke="#3ff0d2" stroke-width="2.6" stroke-linecap="round"/><path d="M23 3c0 7-14 7-14 13s14 6 14 13" fill="none" stroke="#ff4f6d" stroke-width="2.6" stroke-linecap="round"/><path d="M11 7h10M12 25h8M13 12.5h6M13 19.5h6" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const avatarHelix = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70 C25 40 45 100 70 60 S100 30 100 30" fill="none" stroke="#3ff0d2" stroke-width="1.5"/><path d="M0 40 C25 80 45 10 70 50 S100 80 100 80" fill="none" stroke="#ff4f6d" stroke-width="1.5"/></svg>`;

/* header */
const nav = [["index.html","Home"],["research.html","Research"],["publications.html","Publications"],["people.html","People"],["news.html","News"],["gallery.html","Gallery"],["join.html","Join us"]];
const top = document.getElementById("top");
if (top) top.innerHTML = `<div class="wrap"><a class="brand" href="index.html"><img src="assets/img/logo-192.png" alt="Bhattacherjee Group logo" width="46" height="46"><span>${esc(L.site.name)}<small>${esc(L.site.tagline)}</small></span></a>
<nav class="nav" aria-label="Main">${nav.map(([h,t]) => `<a href="${h}"${h.startsWith(page) ? ' aria-current="page"' : ""}${h==="join.html" ? ' class="cta"' : ""}>${t}</a>`).join("")}</nav></div>`;

/* footer */
const foot = document.getElementById("foot");
const socials = [["scholar","Google Scholar"],["orcid","ORCID"],["github","GitHub"],["twitter","Social"]].filter(([k]) => L.site[k]);
if (foot) foot.innerHTML = `<div class="wrap">
<div><h3>${esc(L.site.name)}</h3><p>${esc(L.site.tagline)}<br>${esc(L.site.institute)}<br>${esc(L.site.city)}</p></div>
<div><h3>Visit or write</h3><ul><li>${esc(L.site.office)}</li><li><a href="mailto:${esc(L.site.email)}">${esc(L.site.email)}</a></li></ul></div>
<div><h3>Elsewhere</h3><ul>${socials.length ? socials.map(([k,t]) => `<li><a href="${esc(L.site[k])}">${t}</a></li>`).join("") : `<li><a href="https://www.jnu.ac.in/scis">SCIS, JNU</a></li>`}<li><a href="join.html">Openings</a></li><li><a href="gallery.html">Gallery</a></li></ul></div>
<div class="fine">© ${new Date().getFullYear()} ${esc(L.site.name)}. Simulations on this site are simplified teaching models written for the browser.</div></div>`;

/* shared bits */
const newsItems = [...L.news].sort((a,b) => String(b.date).localeCompare(String(a.date)));
const newsLi = n => `<li><span class="date">${esc(fmtDate(n.date))}</span><div><span class="tag${n.kind==="Grant" ? " new" : ""}">${esc(n.kind)}</span>${esc(n.text)}${n.link ? ` <a href="${esc(n.link)}">Read more</a>` : ""}</div></li>`;
const pubLinks = p => {
  const q = encodeURIComponent(p.t);
  return `<div class="links">${p.doi ? `<a href="https://doi.org/${esc(p.doi)}">DOI</a>` : ""}<a href="https://scholar.google.com/scholar?q=${q}">Find on Google Scholar</a><a href="https://pubmed.ncbi.nlm.nih.gov/?term=${q}">PubMed</a></div>`;
};
const authors = a => esc(a).replace(/A\. Bhattacherjee\*?/g, m => `<b>${m}</b>`);
const pubHTML = p => `<article class="pub"><div class="t">${esc(p.t)}${p.note ? `<span class="badge">${esc(p.note)}</span>` : ""}</div>
<div class="a">${authors(p.a)}</div><div class="j"><i>${esc(p.j)}</i>${p.v ? ` ${esc(p.v)}` : ""} (${p.y}) ${p.tags.map(t => `<span class="tag t-${t}">${TAGS[t]}</span>`).join("")}</div>${pubLinks(p)}</article>`;

/* HOME */
if (page === "index") {
  const s = id => document.getElementById(id);
  s("n-pubs").textContent = L.pubs.length;
  s("n-phd").textContent = L.alumni.filter(a => /PhD \d/.test(a.was)).length;
  s("n-team").textContent = L.people.length;
  s("home-news").innerHTML = newsItems.slice(0,5).map(newsLi).join("");
  const hl = L.pubs.filter(p => p.y >= Math.max(...L.pubs.map(q => q.y)) - 1).slice(0,4);
  s("home-pubs").innerHTML = hl.map(pubHTML).join("");
}

/* NEWS */
if (page === "news") {
  const box = document.getElementById("news-list");
  const kinds = ["All", ...new Set(newsItems.map(n => n.kind))];
  const bar = document.getElementById("news-tools");
  let k = "All";
  const draw = () => {
    bar.innerHTML = kinds.map(x => `<button class="chip" aria-pressed="${x===k}" data-k="${esc(x)}">${esc(x)}</button>`).join("");
    const rows = newsItems.filter(n => k === "All" || n.kind === k);
    box.innerHTML = rows.length ? rows.map(newsLi).join("") : `<li class="empty">Nothing here yet.</li>`;
  };
  bar.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) { k = b.dataset.k; draw(); } });
  draw();
}

/* PUBLICATIONS */
if (page === "publications") {
  const box = document.getElementById("pub-list"), q = document.getElementById("pub-q"), chips = document.getElementById("pub-tags"), cnt = document.getElementById("pub-count");
  let tag = "all";
  chips.innerHTML = `<button class="chip" data-t="all" aria-pressed="true">All</button>` + Object.entries(TAGS).map(([k,v]) => `<button class="chip" data-t="${k}" aria-pressed="false">${v}</button>`).join("");
  const draw = () => {
    const term = q.value.trim().toLowerCase();
    const rows = L.pubs.filter(p => (tag === "all" || p.tags.includes(tag)) && (!term || `${p.t} ${p.a} ${p.j} ${p.y}`.toLowerCase().includes(term)));
    cnt.textContent = `${rows.length} of ${L.pubs.length} papers`;
    if (!rows.length) { box.innerHTML = `<div class="empty">No papers match “${esc(q.value)}”. Try a shorter word, or choose All.</div>`; return; }
    const years = [...new Set(rows.map(p => p.y))].sort((a,b) => b - a);
    box.innerHTML = years.map(y => `<div class="yr">${y}</div>` + rows.filter(p => p.y === y).map(pubHTML).join("")).join("");
    chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.t === tag));
  };
  chips.addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) { tag = b.dataset.t; draw(); } });
  q.addEventListener("input", draw);
  const h = location.hash.slice(1); if (TAGS[h]) tag = h;
  draw();
  /* journal tally */
  const tally = {}; L.pubs.forEach(p => { const j = p.j.replace(/^Book chapter.*/, "Book chapters"); tally[j] = (tally[j]||0) + 1; });
  const top5 = Object.entries(tally).sort((a,b) => b[1]-a[1]).slice(0,6), mx = top5[0][1];
  document.getElementById("pub-bars").innerHTML = top5.map(([j,n]) => `<div class="bar"><span>${esc(j)}</span><i style="width:${n/mx*100}%"></i><b>${n}</b></div>`).join("");
}

/* PEOPLE */
if (page === "people") {
  const av = p => `<div class="avatar">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}">` : `${avatarHelix}<span>${esc(initials(p.name))}</span>`}</div>`;
  const P = L.pi;
  document.getElementById("pi").innerHTML = `${av(P)}<div><h2>${esc(P.name)}</h2><p class="muted" style="margin-top:-.4em">${esc(P.role)}, ${esc(L.site.institute)}</p>${P.bio.map(b => `<p>${esc(b)}</p>`).join("")}
<div class="grid2" style="margin-top:20px"><div><h3>Career</h3><ul class="kv">${P.career.map(([y,t]) => `<li><span class="date">${esc(y)}</span><span>${esc(t)}</span></li>`).join("")}</ul></div>
<div><h3>Honours</h3><ul class="kv">${P.honours.map(([y,t]) => `<li><span class="date">${esc(y)}</span><span>${esc(t)}</span></li>`).join("")}</ul></div></div>
<p class="muted" style="margin-top:18px;font-size:15px">${esc(P.service)}</p></div>`;
  document.getElementById("team").innerHTML = L.people.map(p => `<div class="person">${av(p)}<h3>${esc(p.name)}</h3><div class="r">${esc(p.role)}</div><p>${esc(p.from)}</p>${p.topic ? `<p>${esc(p.topic)}</p>` : ""}</div>`).join("");
  document.getElementById("alumni").innerHTML = L.alumni.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.was)}</td><td>${esc(a.now)}</td></tr>`).join("");
}

/* RESEARCH funding */
if (page === "research") {
  const f = document.getElementById("fund-list");
  if (f) f.innerHTML = L.funding.map(x => `<li><span class="date">${esc(x.status)}</span><div><b>${esc(x.agency)}</b><br><span class="muted">${esc(x.title)}</span></div></li>`).join("");
}

/* JOIN copy email */
const cp = document.getElementById("copy-mail");
if (cp) {
  document.getElementById("mail").textContent = L.site.email;
  cp.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(L.site.email); cp.textContent = "Copied"; }
    catch { cp.textContent = "Select and copy"; }
    setTimeout(() => cp.textContent = "Copy address", 2000);
  });
}

/* GALLERY: photos come from data/gallery.js */
if (page === "gallery") {
  const G = window.GALLERY || [], box = document.getElementById("gal");
  const camera = `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="12" width="40" height="28" rx="5" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="24" cy="26" r="8" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M16 12l3-5h10l3 5" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`;
  box.innerHTML = G.map((g, i) => `<figure>${g.src ? `<button data-i="${i}" aria-label="Open photo: ${esc(g.caption)}"><img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy"></button>` : `<div class="ph"><div>${camera}Photo to be added</div></div>`}<figcaption>${esc(g.caption)}<small>${esc(g.date ? fmtDate(g.date) : "")}</small></figcaption></figure>`).join("");
  const shown = G.map((g, i) => g.src ? i : -1).filter(i => i >= 0);
  const lb = document.getElementById("lb"), im = lb.querySelector("img"), cap = lb.querySelector("p");
  let cur = 0;
  const show = i => { cur = i; im.src = G[i].src; im.alt = G[i].caption; cap.textContent = G[i].caption; lb.hidden = false; lb.querySelector(".x").focus(); };
  const step = d => { const k = shown.indexOf(cur); show(shown[(k + d + shown.length) % shown.length]); };
  box.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) show(+b.dataset.i); });
  lb.querySelector(".x").addEventListener("click", () => lb.hidden = true);
  lb.querySelector(".pv").addEventListener("click", () => step(-1));
  lb.querySelector(".nx").addEventListener("click", () => step(1));
  document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
}
}
