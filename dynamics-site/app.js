{
const C = window.COURSE, U = window.UNITS, L = window.LECTURES, T = window.TUTORIALS,
  H = window.HOMEWORK, Q = window.QUIZZES, R = window.RECORDINGS || [], UF = window.UNIT_FIGS || {};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// מבודד קטעי נוסחה בתוך טקסט עברי כדי שהסדר שלהם לא יתהפך
const fm = s => esc(s).replace(/[^\u0590-\u05FF]+/g, m => {
  const a = m.match(/^[\s,.:;"]*/)[0], b = m.match(/[\s,.:;"]*$/)[0], core = m.slice(a.length, m.length - b.length);
  return /[A-Za-z\u0370-\u03FF]/.test(core) && /[^A-Za-z\s]/.test(core) ? `${a}<bdi dir="ltr">${core}</bdi>${b}` : m;
});
const tex = s => { try { return katex.renderToString(s, { throwOnError: false, displayMode: false }); } catch (e) { return esc(s); } };
const unitOf = id => U.find(u => u.id === id);
const fig = (k, sm) => window.fig ? window.fig(k, sm) : "";
const short = u => u.title.split(":")[0];

// התקדמות נשמרת רק בדפדפן הזה
let done = {};
try { done = JSON.parse(localStorage.getItem("dyn-done") || "{}"); } catch (e) {}
const save = () => { try { localStorage.setItem("dyn-done", JSON.stringify(done)); } catch (e) {} };
let recFilter = "all";

// איור ספציפי להקלטות שיש בהן דוגמה מוכרת
const REC_FIG = { "הרצאה 2026-11-02": "cart", "הרצאה 2026-11-30": "wheel", "הרצאה 2026-12-07": "cone", "הרצאה 2026-12-14": "inertia",
  "תרגול 2026-11-08": "rod", "תרגול 2026-11-02": "rod", "תרגול 2026-11-01": "rod", "תרגול 2026-12-13": "cone", "תרגול 2026-12-14": "cone",
  "תרגול 2026-12-07": "wheel", "תרגול 2026-11-09": "path", "הרצאה 2026-11-09": "dome" };
const recFig = r => REC_FIG[`${r.kind} ${r.date}`] || (UF[(r.units || [])[0]] || [])[0];

function nav(cur) {
  const link = (h, t, d) => `<a href="#${h}" class="${cur === h ? "on" : ""}">${d === undefined ? "" : `<span class="d ${d ? "y" : ""}"></span>`}${esc(t)}</a>`;
  $("#nav").innerHTML =
    link("home", "דף הבית") +
    `<h4>פרקים</h4>` + U.map(u => link("unit-" + u.id, `${u.n}. ${short(u)}`, !!done[u.id])).join("") +
    `<h4>סיכומונים</h4>` + link("recordings", `הקלטות (${R.length})`) + link("lectures", "הרצאות") + link("tutorials", "תרגולים") +
    `<h4>תרגול</h4>` + link("formulas", "דף נוסחאות") + link("homework", "תרגילי בית") + link("quizzes", "בחנים קודמים") +
    `<h4>מקורות</h4><a href="${C.moodle}" target="_blank" rel="noopener">הקורס במודל ↗</a><a href="${C.book}" target="_blank" rel="noopener">ספר הקורס ↗</a>`;
}

const crumbs = (...items) => `<div class="crumbs"><a href="#home">ראשי</a>${items.map(([h, t]) => ` / ${h ? `<a href="#${h}">${esc(t)}</a>` : esc(t)}`).join("")}</div>`;
const pager = (prev, next) => `<div class="pager">${prev ? `<a href="#${prev[0]}" class="pg">→ ${esc(prev[1])}</a>` : "<span></span>"}${next ? `<a href="#${next[0]}" class="pg nx">${esc(next[1])} ←</a>` : "<span></span>"}</div>`;

function nextExam() {
  const now = Date.now();
  return C.exams.map(e => ({ ...e, t: new Date(e.date).getTime() })).find(e => e.t > now);
}

function home() {
  const ex = nextExam();
  let cd = "";
  if (ex) {
    const ms = ex.t - Date.now(), d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5);
    const when = new Date(ex.t).toLocaleString("he-IL", { weekday: "long", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
    cd = `<div class="count"><div><strong>${d}</strong>ימים</div><div><strong>${h}</strong>שעות</div><div class="cw"><b>${esc(ex.title)}</b><span>${esc(when)}</span></div></div>`;
  }
  const n = U.filter(u => done[u.id]).length;
  const nextU = U.find(u => !done[u.id]);
  const latest = [...R].sort((a, b) => b.date.localeCompare(a.date))[0];
  return `<div class="hero"><div>
    <h1>כל הקורס, בפרקים קצרים</h1>
    <p class="lead">פרקים לפי הסילבוס, איורים, וסיכומון לכל הקלטה ותרגול. הכל מבוסס רק על ספר הקורס וחומרי המודל.</p>
    ${cd}
    ${nextU ? `<a class="cta" href="#unit-${nextU.id}">המשך ללמוד: פרק ${nextU.n}, ${esc(short(nextU))}</a>` : `<p class="lead">סימנת את כל הפרקים. בהצלחה בבוחן!</p>`}
    <div class="bar" aria-label="התקדמות"><i style="width:${(n / U.length * 100).toFixed(0)}%"></i></div>
    <p class="note">סימנת ${n} מתוך ${U.length} פרקים כנלמדו.</p>
  </div>${fig("path")}</div>
  <div class="quick">
    <a href="#recordings"><b>${R.length}</b>סיכומוני הקלטות${latest ? `<small>האחרונה: ${esc(latest.dateText)}</small>` : ""}</a>
    <a href="#formulas"><b>${U.reduce((s, u) => s + u.formulas.length, 0)}</b>נוסחאות לפי פרק<small>מדף הנוסחאות 2027</small></a>
    <a href="#quizzes"><b>${Q.length}</b>אוספי בחנים<small>2013 עד היום</small></a>
  </div>
  <h2>פרקים</h2>
  <div class="grid">${U.map(u => `<a class="tile ${done[u.id] ? "dn" : ""}" href="#unit-${u.id}"><span class="n">פרק ${u.n} · ${esc(u.weeks)}${done[u.id] ? " · נלמד ✓" : ""}</span><h3>${esc(u.title)}</h3><small>${esc(u.lead)}</small></a>`).join("")}</div>
  <p class="note" style="margin-top:40px">${esc(C.grading)}</p>`;
}

const chips = (arr, kind) => arr.map(n => `<a class="chip" href="#${kind}-${n}">${kind === "lecture" ? "הרצאה" : "תרגול"} ${n}</a>`).join("");

function unit(id) {
  const u = unitOf(id); if (!u) return notFound();
  const i = U.indexOf(u), recs = R.filter(r => (r.units || []).includes(u.id)).sort((a, b) => a.date.localeCompare(b.date));
  const figs = UF[u.id] || [];
  const secs = [["s-body", "החומר"], u.formulas.length && ["s-f", "נוסחאות"], u.steps.length && ["s-steps", "איך ניגשים"], u.mistakes.length && ["s-err", "טעויות נפוצות"], recs.length && ["s-rec", `הקלטות (${recs.length})`]].filter(Boolean);
  return `${crumbs(["", "פרק " + u.n])}
  <span class="kicker">פרק ${u.n} · ${esc(u.weeks)} · ספר: ${esc(u.book)}</span>
  <h1>${esc(u.title)}</h1><p class="lead">${esc(u.lead)}</p>
  <div class="meta">${chips(u.lectures, "lecture")}${chips(u.tutorials, "tutorial")}${u.hw.map(n => `<a class="chip" href="#homework">ת"ב ${n}</a>`).join("")}</div>
  <div class="toc">${secs.map(([h, t]) => `<button data-go="${h}">${t}</button>`).join("")}</div>
  <section id="s-body"><h2>החומר</h2><div class="two"><div>${u.body.map(p => `<p>${fm(p)}</p>`).join("")}</div><div>${figs.map(k => fig(k)).join("")}</div></div></section>
  ${u.formulas.length ? `<section id="s-f"><h2>נוסחאות</h2>${u.formulas.map(([k, f]) => `<div class="f"><span>${esc(k)}</span><div class="scroll">${tex(f)}</div></div>`).join("")}</section>` : ""}
  ${u.steps.length ? `<section id="s-steps"><h2>איך ניגשים לשאלה</h2><ol class="steps">${u.steps.map(s => `<li>${fm(s)}</li>`).join("")}</ol></section>` : ""}
  ${u.mistakes.length ? `<section id="s-err"><h2>טעויות נפוצות מהבחנים</h2><ul class="warn">${u.mistakes.map(s => `<li>${fm(s)}</li>`).join("")}</ul></section>` : ""}
  ${recs.length ? `<section id="s-rec"><h2>הקלטות על הנושא</h2>${recs.map(r => recCard(r)).join("")}</section>` : ""}
  <p style="margin-top:32px"><button class="done ${done[u.id] ? "y" : ""}" id="mark" data-id="${u.id}">${done[u.id] ? "✓ סימנתי שלמדתי" : "סמן שלמדתי את הפרק"}</button></p>
  ${pager(U[i - 1] && ["unit-" + U[i - 1].id, `פרק ${U[i - 1].n}`], U[i + 1] && ["unit-" + U[i + 1].id, `פרק ${U[i + 1].n}`])}`;
}

function itemPage(list, n, kind) {
  const it = list.find(x => x.n === +n); if (!it) return notFound();
  const i = list.indexOf(it), word = kind === "lecture" ? "הרצאה" : "תרגול";
  const recs = R.filter(r => r.kind === word && r.n === it.n).sort((a, b) => a.date.localeCompare(b.date));
  const figs = [...new Set(it.units.flatMap(id => UF[id] || []))];
  return `${crumbs([kind === "lecture" ? "lectures" : "tutorials", kind === "lecture" ? "הרצאות" : "תרגולים"], ["", word + " " + it.n])}
  <span class="kicker">${word} ${it.n}</span>
  <h1>${esc(it.title)}</h1>
  <div class="meta">${it.units.map(id => `<a class="chip" href="#unit-${id}">פרק ${unitOf(id).n}: ${esc(short(unitOf(id)))}</a>`).join("")}</div>
  <div class="two"><div><h2>מה היה</h2><ul class="pts">${it.points.map(p => `<li>${fm(p)}</li>`).join("")}</ul>
  <p class="note">${kind === "lecture" ? "מבוסס על רשימות ההרצאה במודל." : "מבוסס על דף התרגול והפתרונות המלאים במודל."} <a href="${C.moodle}" target="_blank" rel="noopener">לקובץ במודל ↗</a></p></div>
  <div>${figs.map(k => fig(k)).join("")}</div></div>
  ${recs.length ? `<h2>מההקלטות</h2>${recs.map(r => recCard(r)).join("")}` : ""}
  ${pager(list[i - 1] && [`${kind}-${list[i - 1].n}`, `${word} ${list[i - 1].n}`], list[i + 1] && [`${kind}-${list[i + 1].n}`, `${word} ${list[i + 1].n}`])}`;
}

function listPage(list, kind, title, lead) {
  const word = kind === "lecture" ? "הרצאה" : "תרגול";
  return `${crumbs(["", title])}<h1>${title}</h1><p class="lead">${lead}</p><div class="grid">${list.map(it => {
    const f = (UF[it.units[0]] || [])[0], nr = R.filter(r => r.kind === word && r.n === it.n).length;
    return `<a class="tile pic" href="#${kind}-${it.n}">${f ? `<div class="th">${window.FIGS[f].svg()}</div>` : ""}<span class="n">${word} ${it.n}${nr ? ` · ${nr} הקלטות` : ""}</span><h3>${esc(it.title)}</h3><small>${fm(it.points[0])}</small></a>`;
  }).join("")}</div>`;
}

function recCard(r) {
  const f = recFig(r);
  return `<article class="rec">
  <div class="rh"><span class="tag ${r.kind === "הרצאה" ? "lec" : "tut"}">${esc(r.kind)}</span><span class="dt">${esc(r.dateText || r.date)}</span><span class="who">${esc(r.who || "")}${r.dur ? " · " + esc(r.dur) : ""}</span></div>
  <h3>${esc(r.title)}</h3>
  ${r.src === "notes" ? `<p class="note">אין כתוביות להקלטה הזו במודל. הסיכום לפי הרשימות ודפי התרגול של אותו שבוע.</p>` : ""}
  <div class="two"><div>
  <ul class="pts">${(r.summary || []).map(s => `<li>${fm(s)}</li>`).join("")}</ul>
  ${r.key && r.key.length ? `<div class="key"><b>לזכור</b>${r.key.map(k => `<span>${fm(k)}</span>`).join("")}</div>` : ""}
  ${r.units && r.units.length ? `<div class="meta">${r.units.map(id => `<a class="chip" href="#unit-${id}">פרק ${unitOf(id).n}: ${esc(short(unitOf(id)))}</a>`).join("")}</div>` : ""}
  </div><div>${f ? fig(f, true) : ""}</div></div></article>`;
}

function recordings() {
  const opts = [["all", "הכל"], ["הרצאה", "הרצאות"], ["תרגול", "תרגולים"], ...U.filter(u => R.some(r => (r.units || []).includes(u.id))).map(u => [u.id, `פרק ${u.n}`])];
  const list = R.filter(r => recFilter === "all" || r.kind === recFilter || (r.units || []).includes(recFilter)).sort((a, b) => b.date.localeCompare(a.date));
  return `${crumbs(["", "הקלטות"])}<h1>הקלטות זום</h1><p class="lead">סיכומון קצר לכל הקלטה מ"Course media" במודל, מתוך הכתוביות האוטומטיות. הכתוביות משבשות מונחים, אז כל מושג הוצלב מול הרשימות ודפי התרגול.</p>
  <div class="filters" role="group" aria-label="סינון">${opts.map(([v, t]) => `<button data-f="${v}" class="${recFilter === v ? "on" : ""}">${t}</button>`).join("")}</div>
  <p class="note">${list.length} הקלטות, מהחדשה לישנה.</p>
  ${list.map(r => recCard(r)).join("")}
  <p class="note">לשני האוספים של הרצאות אוריאל משנים קודמות אין כתוביות במודל, ולכן אין להם סיכומון.</p>`;
}

function formulas() {
  const us = U.filter(u => u.formulas.length);
  return `${crumbs(["", "דף נוסחאות"])}<h1>דף נוסחאות</h1><p class="lead">כל הנוסחאות מדף הנוסחאות של הקורס (2027), מסודרות לפי פרק.</p>
  <div class="toc">${us.map(u => `<button data-go="f-${u.id}">${u.n}. ${esc(short(u))}</button>`).join("")}</div>
  ${us.map(u => `<section id="f-${u.id}"><h2><a href="#unit-${u.id}" class="hl">${u.n}. ${esc(u.title)}</a></h2>${u.formulas.map(([k, f]) => `<div class="f"><span>${esc(k)}</span><div class="scroll">${tex(f)}</div></div>`).join("")}</section>`).join("")}`;
}

function homework() {
  return `${crumbs(["", "תרגילי בית"])}<h1>תרגילי בית</h1><p class="lead">דף בית עולה לאתר הקורס אחרי התרגול. הפתרונות במודל חלקיים, אז מסומן מה קיים.</p>
  <div class="grid">${H.map(h => `<a class="tile" href="#unit-${h.unit}"><span class="n">דף בית ${h.n} · פרק ${unitOf(h.unit).n}</span><h3>${esc(h.title)}</h3><small class="${h.sol ? "ok" : ""}">${h.sol ? "✓ " + esc(h.sol) : "אין פתרון במודל"}</small></a>`).join("")}</div>`;
}

function quizzes() {
  return `${crumbs(["", "בחנים קודמים"])}<h1>בחנים קודמים</h1><p class="lead">כל מה שיש במודל תחת "בחנים". הטעויות הנפוצות מהבחנים שולבו בכל פרק, בחלק "טעויות נפוצות".</p>
  <div class="grid">${Q.map(q => `<div class="tile"><h3>${esc(q.year)}</h3><ul>${q.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>
  <p><a href="${C.moodle}" target="_blank" rel="noopener">לבחנים במודל ↗</a></p>`;
}

function search(term) {
  const t = term.trim().toLowerCase(); if (!t) return null;
  const hits = [];
  const add = (href, title, texts) => { const m = texts.find(x => x.toLowerCase().includes(t)); if (m) hits.push({ href, title, m }); };
  U.forEach(u => add("unit-" + u.id, `פרק ${u.n}: ${u.title}`, [u.title, u.lead, ...u.body, ...u.steps, ...u.mistakes, ...u.formulas.map(f => f[0])]));
  L.forEach(l => add("lecture-" + l.n, `הרצאה ${l.n}: ${l.title}`, [l.title, ...l.points]));
  T.forEach(l => add("tutorial-" + l.n, `תרגול ${l.n}: ${l.title}`, [l.title, ...l.points]));
  R.forEach(r => add("recordings", `${r.kind} ${r.dateText || r.date}: ${r.title}`, [r.title, ...(r.summary || []), ...(r.key || [])]));
  const hl = s => { const i = s.toLowerCase().indexOf(t); return esc(s.slice(Math.max(0, i - 60), i)) + "<mark>" + esc(s.slice(i, i + t.length)) + "</mark>" + esc(s.slice(i + t.length, i + t.length + 80)); };
  return `<h1>חיפוש</h1><p class="lead">${hits.length} תוצאות עבור "${esc(term)}"</p>${hits.map(h => `<div class="hit"><a href="#${h.href}">${esc(h.title)}</a><div>${hl(h.m)}</div></div>`).join("") || `<p>לא נמצא. נסה מילה אחרת, למשל "קוריוליס" או "שטיינר".</p>`}`;
}

const notFound = () => `<h1>לא נמצא</h1><p><a href="#home">לדף הבית</a></p>`;

function route(keepScroll) {
  const h = (location.hash || "#home").slice(1);
  let html;
  if (h === "home") html = home();
  else if (h.startsWith("unit-")) html = unit(h.slice(5));
  else if (h === "lectures") html = listPage(L, "lecture", "הרצאות", "סיכומון לכל הרצאה לפי רשימות ההרצאה במודל, עם האיורים וההקלטות של אותו נושא.");
  else if (h === "tutorials") html = listPage(T, "tutorial", "תרגולים", "מה נלמד ונפתר בכל תרגול, עם האיורים וההקלטות של שחק ושל אסף.");
  else if (h.startsWith("lecture-")) html = itemPage(L, h.slice(8), "lecture");
  else if (h.startsWith("tutorial-")) html = itemPage(T, h.slice(9), "tutorial");
  else if (h === "recordings") html = recordings();
  else if (h === "formulas") html = formulas();
  else if (h === "homework") html = homework();
  else if (h === "quizzes") html = quizzes();
  else html = notFound();
  $("#main").innerHTML = html;
  nav(h);
  $("#nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
  if (!keepScroll) window.scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const b = e.target.closest("#mark");
  if (b) { const id = b.dataset.id; done[id] = !done[id]; save(); route(true); return; }
  const g = e.target.closest("[data-go]");
  if (g) { const el = document.getElementById(g.dataset.go); if (el) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
  const f = e.target.closest("[data-f]");
  if (f) { recFilter = f.dataset.f; route(true); }
});
$("#menu").addEventListener("click", () => { const o = $("#nav").classList.toggle("open"); $("#menu").setAttribute("aria-expanded", String(o)); });
let st;
$("#q").addEventListener("input", e => { clearTimeout(st); st = setTimeout(() => { const r = search(e.target.value); if (r) $("#main").innerHTML = r; else route(); }, 150); });
addEventListener("hashchange", () => { $("#q").value = ""; route(); });
route();
}
