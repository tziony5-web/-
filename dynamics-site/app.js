{
const C = window.COURSE, U = window.UNITS, L = window.LECTURES, T = window.TUTORIALS,
  H = window.HOMEWORK, Q = window.QUIZZES, R = window.RECORDINGS || [];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// מבודד קטעי נוסחה בתוך טקסט עברי כדי שהסדר שלהם לא יתהפך
const fm = s => esc(s).replace(/[^\u0590-\u05FF]+/g, m => {
  const a = m.match(/^[\s,.:;"]*/)[0], b = m.match(/[\s,.:;"]*$/)[0], core = m.slice(a.length, m.length - b.length);
  return /[A-Za-z\u0370-\u03FF]/.test(core) && /[^A-Za-z\s]/.test(core) ? `${a}<bdi dir="ltr">${core}</bdi>${b}` : m;
});
const tex = s => { try { return katex.renderToString(s, { throwOnError: false, displayMode: false }); } catch (e) { return esc(s); } };
const unitOf = id => U.find(u => u.id === id);

// התקדמות נשמרת רק בדפדפן הזה
let done = {};
try { done = JSON.parse(localStorage.getItem("dyn-done") || "{}"); } catch (e) {}
const save = () => { try { localStorage.setItem("dyn-done", JSON.stringify(done)); } catch (e) {} };

const recId = r => `rec-${r.kind === "הרצאה" ? "l" : "t"}-${r.date}-${r.group || r.n || ""}`.replace(/[^a-zA-Z0-9-]/g, "");

function nav(cur) {
  const link = (h, t, d) => `<a href="#${h}" class="${cur === h ? "on" : ""}">${d === undefined ? "" : `<span class="d ${d ? "y" : ""}"></span>`}${esc(t)}</a>`;
  $("#nav").innerHTML =
    link("home", "דף הבית") +
    `<h4>פרקים</h4>` + U.map(u => link("unit-" + u.id, `${u.n}. ${u.title.split(":")[0]}`, !!done[u.id])).join("") +
    `<h4>סיכומונים</h4>` + link("recordings", `הקלטות זום (${R.length})`) + link("lectures", "הרצאות") + link("tutorials", "תרגולים") +
    `<h4>תרגול</h4>` + link("formulas", "דף נוסחאות") + link("homework", "תרגילי בית") + link("quizzes", "בחנים קודמים") +
    `<h4>מקורות</h4><a href="${C.moodle}" target="_blank" rel="noopener">הקורס במודל</a><a href="${C.book}" target="_blank" rel="noopener">ספר הקורס</a>`;
}

function hero() {
  // מסלול של חלקיק עם המשיק, הנורמל ומעגל העקמומיות: הרעיון של פרק 2
  return `<svg viewBox="0 0 520 360" role="img" aria-label="מסלול חלקיק עם וקטור משיק, נורמל ומעגל עקמומיות">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--vec)"/></marker>
  <marker id="ab" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>
  <line x1="40" y1="320" x2="500" y2="320" stroke="var(--line)" stroke-width="2" marker-end="url(#ab)"/>
  <line x1="40" y1="320" x2="40" y2="20" stroke="var(--line)" stroke-width="2" marker-end="url(#ab)"/>
  <circle cx="300" cy="218" r="92" fill="none" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 6"/>
  <circle cx="300" cy="218" r="4" fill="var(--acc)"/>
  <text x="312" y="238" fill="var(--mute)" font-size="16" direction="ltr">ρ = 1/κ</text>
  <path d="M60 300 C 140 280, 180 140, 260 128 S 420 170, 480 60" fill="none" stroke="var(--path)" stroke-width="6" stroke-linecap="round"/>
  <line x1="40" y1="320" x2="268" y2="127" stroke="var(--mute)" stroke-width="2" stroke-dasharray="4 5"/>
  <text x="140" y="230" fill="var(--mute)" font-size="18" font-style="italic">r(t)</text>
  <line x1="268" y1="127" x2="368" y2="130" stroke="var(--vec)" stroke-width="5" marker-end="url(#ah)"/>
  <line x1="268" y1="127" x2="290" y2="200" stroke="var(--vec)" stroke-width="5" marker-end="url(#ah)"/>
  <text x="372" y="122" fill="var(--vec)" font-size="22" font-weight="700" direction="ltr">t̂</text>
  <text x="250" y="200" fill="var(--vec)" font-size="22" font-weight="700" direction="ltr">n̂</text>
  <circle cx="268" cy="127" r="10" fill="var(--ink)"/>
  <text x="44" y="344" fill="var(--mute)" font-size="16">O</text>
  </svg>`;
}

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
    cd = `<div class="count"><div><strong>${d}</strong>ימים</div><div><strong>${h}</strong>שעות</div><div><b>${esc(ex.title)}</b><br><span class="lead" style="font-size:15px">${esc(when)}</span></div></div>`;
  }
  const n = U.filter(u => done[u.id]).length;
  return `<div class="hero"><div>
    <h1>כל הקורס, בפרקים קצרים</h1>
    <p class="lead">פרקים לפי הסילבוס, סיכומון לכל הקלטה ותרגול, והכל מבוסס רק על ספר הקורס וחומרי המודל.</p>
    ${cd}
    <div class="bar" aria-label="התקדמות"><i style="width:${(n / U.length * 100).toFixed(0)}%"></i></div>
    <p class="lead" style="font-size:15px">סימנת ${n} מתוך ${U.length} פרקים כנלמדו.</p>
  </div>${hero()}</div>
  <h2>פרקים</h2>
  <div class="grid">${U.map(u => `<a class="tile" href="#unit-${u.id}"><span class="n">פרק ${u.n} · ${esc(u.weeks)}</span><h3>${esc(u.title)}</h3><small>${esc(u.lead)}</small>${done[u.id] ? `<small style="color:var(--ok)">✓ נלמד</small>` : ""}</a>`).join("")}</div>
  <h2>הקלטות אחרונות</h2>
  ${R.length ? [...R].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(recCard).join("") + `<p><a href="#recordings">לכל ${R.length} הסיכומונים</a></p>` : emptyRec()}
  <p class="lead" style="font-size:14px;margin-top:40px">${esc(C.grading)}</p>`;
}

const links = (arr, kind) => arr.map(n => `<a class="chip" href="#${kind}-${n}">${kind === "lecture" ? "הרצאה" : "תרגול"} ${n}</a>`).join("");

function unit(id) {
  const u = unitOf(id); if (!u) return notFound();
  const recs = R.filter(r => (r.units || []).includes(u.id));
  return `<span class="n" style="color:var(--path);font-weight:800">פרק ${u.n} · ${esc(u.weeks)} · ספר: ${esc(u.book)}</span>
  <h1>${esc(u.title)}</h1><p class="lead">${esc(u.lead)}</p>
  <div class="meta">${links(u.lectures, "lecture")}${links(u.tutorials, "tutorial")}${u.hw.map(n => `<a class="chip" href="#homework">ת"ב ${n}</a>`).join("")}</div>
  <h2>החומר</h2>${u.body.map(p => `<p>${fm(p)}</p>`).join("")}
  ${u.formulas.length ? `<h2>נוסחאות</h2>${u.formulas.map(([k, f]) => `<div class="f"><span>${esc(k)}</span><div class="scroll">${tex(f)}</div></div>`).join("")}` : ""}
  ${u.steps.length ? `<h2>איך ניגשים לשאלה</h2><ol class="steps">${u.steps.map(s => `<li>${fm(s)}</li>`).join("")}</ol>` : ""}
  ${u.mistakes.length ? `<h2>טעויות נפוצות מהבחנים</h2><ul class="warn">${u.mistakes.map(s => `<li>${fm(s)}</li>`).join("")}</ul>` : ""}
  ${recs.length ? `<h2>הקלטות על הנושא</h2>${recs.map(recCard).join("")}` : ""}
  <p style="margin-top:32px"><button class="done ${done[u.id] ? "y" : ""}" id="mark" data-id="${u.id}">${done[u.id] ? "✓ סימנתי שלמדתי" : "סמן שלמדתי את הפרק"}</button></p>`;
}

function itemPage(list, n, kind) {
  const it = list.find(x => x.n === +n); if (!it) return notFound();
  const recs = R.filter(r => r.kind === (kind === "lecture" ? "הרצאה" : "תרגול") && r.n === it.n);
  return `<span style="color:var(--path);font-weight:800">${kind === "lecture" ? "הרצאה" : "תרגול"} ${it.n}</span>
  <h1>${esc(it.title)}</h1>
  <div class="meta">${it.units.map(id => `<a class="chip" href="#unit-${id}">פרק ${unitOf(id).n}: ${esc(unitOf(id).title.split(":")[0])}</a>`).join("")}</div>
  <h2>מה היה</h2><ul>${it.points.map(p => `<li>${fm(p)}</li>`).join("")}</ul>
  ${recs.length ? `<h2>מההקלטה</h2>${recs.map(recCard).join("")}` : ""}
  <p class="lead" style="font-size:14px">${kind === "lecture" ? "מבוסס על רשימות ההרצאה במודל." : "מבוסס על דף התרגול והפתרונות המלאים במודל."} <a href="${C.moodle}" target="_blank" rel="noopener">לקובץ במודל</a></p>`;
}

function listPage(list, kind, title, lead) {
  return `<h1>${title}</h1><p class="lead">${lead}</p><div class="grid">${list.map(it => `<a class="tile" href="#${kind}-${it.n}"><span class="n">${kind === "lecture" ? "הרצאה" : "תרגול"} ${it.n}</span><h3>${esc(it.title)}</h3><small>${esc(it.points[0])}</small></a>`).join("")}</div>`;
}

function recCard(r) {
  return `<div class="rec" id="${recId(r)}"><h3>${esc(r.kind)} · ${esc(r.title)} <small>${esc(r.dateText || r.date)}${r.who ? " · " + esc(r.who) : ""}${r.dur ? " · " + esc(r.dur) : ""}</small></h3>
  ${r.src === "notes" ? `<p class="lead" style="font-size:14px">אין כתוביות להקלטה הזו במודל. הסיכום לפי הרשימות ודפי התרגול של אותו שבוע.</p>` : ""}
  ${r.units && r.units.length ? `<div class="meta">${r.units.map(id => `<a class="chip" href="#unit-${id}">פרק ${unitOf(id).n}</a>`).join("")}</div>` : ""}
  <ul>${(r.summary || []).map(s => `<li>${fm(s)}</li>`).join("")}</ul>
  ${r.key && r.key.length ? `<p><b>לזכור:</b> ${r.key.map(k => `<bdi>${fm(k)}</bdi>`).join(" · ")}</p>` : ""}</div>`;
}

const emptyRec = () => `<div class="empty">ההקלטות במודל נמשכות עכשיו. ברגע שהכתוביות יגיעו, יופיע כאן סיכומון קצר לכל הקלטה.</div>`;

function recordings() {
  return `<h1>הקלטות זום</h1><p class="lead">סיכומון קצר לכל הקלטה מ"Course media" במודל, מתוך הכתוביות האוטומטיות. הכתוביות לפעמים משבשות מונחים, אז כל מושג נבדק מול הספר והרשימות.</p>
  ${R.length ? ["הרצאה", "תרגול"].map(k => `<h2>${k === "הרצאה" ? "הרצאות" : "תרגולים"}</h2>` + R.filter(r => r.kind === k).sort((a, b) => b.date.localeCompare(a.date)).map(recCard).join("")).join("") : emptyRec()}
  <p class="lead" style="font-size:14px">להקלטות בלי כתוביות במודל (הרצאה 9.11 ושלושה תרגולים) יש סיכום לפי הרשימות ודפי התרגול. לשני האוספים של הרצאות אוריאל משנים קודמות אין כתוביות בכלל.</p>`;
}

function formulas() {
  return `<h1>דף נוסחאות</h1><p class="lead">כל הנוסחאות מדף הנוסחאות של הקורס (2027), מסודרות לפי פרק.</p>
  ${U.filter(u => u.formulas.length).map(u => `<h2><a href="#unit-${u.id}" style="color:inherit;text-decoration:none">${u.n}. ${esc(u.title)}</a></h2>${u.formulas.map(([k, f]) => `<div class="f"><span>${esc(k)}</span><div class="scroll">${tex(f)}</div></div>`).join("")}`).join("")}`;
}

function homework() {
  return `<h1>תרגילי בית</h1><p class="lead">דף בית עולה לאתר הקורס אחרי התרגול. הפתרונות במודל חלקיים, אז מסומן מה קיים.</p>
  <div class="grid">${H.map(h => `<a class="tile" href="#unit-${h.unit}"><span class="n">דף בית ${h.n}</span><h3>${esc(h.title)}</h3><small>${h.sol ? esc(h.sol) : "אין פתרון במודל"} · פרק ${unitOf(h.unit).n}</small></a>`).join("")}</div>`;
}

function quizzes() {
  return `<h1>בחנים קודמים</h1><p class="lead">כל מה שיש במודל תחת "בחנים". מסמכי הטעויות הנפוצות שולבו בכל פרק בחלק "טעויות נפוצות".</p>
  ${Q.map(q => `<h2>${esc(q.year)}</h2><ul>${q.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`).join("")}
  <p><a href="${C.moodle}" target="_blank" rel="noopener">לבחנים במודל</a></p>`;
}

function search(term) {
  const t = term.trim().toLowerCase(); if (!t) return home();
  const hits = [];
  const add = (href, title, texts) => { const m = texts.find(x => x.toLowerCase().includes(t)); if (m) hits.push({ href, title, m }); };
  U.forEach(u => add("unit-" + u.id, `פרק ${u.n}: ${u.title}`, [u.title, u.lead, ...u.body, ...u.steps, ...u.mistakes, ...u.formulas.map(f => f[0])]));
  L.forEach(l => add("lecture-" + l.n, `הרצאה ${l.n}: ${l.title}`, [l.title, ...l.points]));
  T.forEach(l => add("tutorial-" + l.n, `תרגול ${l.n}: ${l.title}`, [l.title, ...l.points]));
  R.forEach(r => add("recordings", `${r.kind} ${r.dateText || r.date}: ${r.title}`, [r.title, ...(r.summary || []), ...(r.key || [])]));
  const hl = s => { const i = s.toLowerCase().indexOf(t); return esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + t.length)) + "</mark>" + esc(s.slice(i + t.length)); };
  return `<h1>חיפוש</h1><p class="lead">${hits.length} תוצאות עבור "${esc(term)}"</p>${hits.map(h => `<div class="hit"><a href="#${h.href}">${esc(h.title)}</a><div>${hl(h.m)}</div></div>`).join("")}`;
}

const notFound = () => `<h1>לא נמצא</h1><p><a href="#home">לדף הבית</a></p>`;

function route() {
  const h = (location.hash || "#home").slice(1);
  let html;
  if (h === "home") html = home();
  else if (h.startsWith("unit-")) html = unit(h.slice(5));
  else if (h === "lectures") html = listPage(L, "lecture", "הרצאות", "סיכומון לכל הרצאה לפי רשימות ההרצאה במודל.");
  else if (h === "tutorials") html = listPage(T, "tutorial", "תרגולים", "מה נלמד ונפתר בכל תרגול.");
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
  window.scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const b = e.target.closest("#mark");
  if (b) { const id = b.dataset.id; done[id] = !done[id]; save(); route(); }
});
$("#menu").addEventListener("click", () => $("#nav").classList.toggle("open"));
let st;
$("#q").addEventListener("input", e => { clearTimeout(st); st = setTimeout(() => { $("#main").innerHTML = search(e.target.value); }, 150); });
addEventListener("hashchange", route);
route();
}
