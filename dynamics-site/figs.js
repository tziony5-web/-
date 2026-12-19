// איורים (SVG) לפרקים ולדוגמאות מההרצאות והתרגולים. צבעים דרך משתני CSS כדי לעבוד גם במצב כהה.
// מוסכמה: כחול = מסלול/גוף, אדום = וקטורים (מהירות, כוח), צהוב = עזר (זוויות, מעגלים), אפור = צירים.
{
const defs = id => `<defs>
 <marker id="r${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--vec)"/></marker>
 <marker id="k${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--mute)"/></marker>
 <marker id="b${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--path)"/></marker>
 <marker id="g${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ok)"/></marker></defs>`;
const T = (x, y, t, c = "var(--ink)", s = 17, w = 400) => `<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="${w}" direction="ltr" text-anchor="middle">${t}</text>`;
const A = (id, x1, y1, x2, y2, c = "r", w = 4) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${{ r: "var(--vec)", k: "var(--mute)", b: "var(--path)", g: "var(--ok)" }[c]}" stroke-width="${w}" marker-end="url(#${c}${id})"/>`;
const svg = (id, body, label) => `<svg viewBox="0 0 520 330" role="img" aria-label="${label}">${defs(id)}${body}</svg>`;

window.FIGS = {
polar: { cap: "קואורדינטות פולריות: r̂ בכיוון החלקיק, θ̂ ניצב לו בכיוון הגדלת θ. כשהחלקיק זז, שני וקטורי היחידה מסתובבים איתו.",
  svg: () => svg("p", `
  ${A("p", 60, 290, 480, 290, "k", 2)}${A("p", 60, 290, 60, 30, "k", 2)}${T(490, 312, "x", "var(--mute)")}${T(44, 34, "y", "var(--mute)")}
  <path d="M120 290 A60 60 0 0 0 108 254" fill="none" stroke="var(--acc)" stroke-width="3"/>${T(138, 268, "θ", "var(--acc)", 20, 700)}
  <line x1="60" y1="290" x2="300" y2="150" stroke="var(--path)" stroke-width="3" stroke-dasharray="7 6"/>${T(170, 205, "r", "var(--path)", 20, 700)}
  <path d="M220 60 C 300 90, 330 150, 300 150 S 260 240, 380 270" fill="none" stroke="var(--line)" stroke-width="3"/>
  ${A("p", 300, 150, 378, 105)}${A("p", 300, 150, 345, 228)}
  ${T(398, 102, "r̂", "var(--vec)", 21, 700)}${T(362, 248, "θ̂", "var(--vec)", 21, 700)}
  <circle cx="300" cy="150" r="9" fill="var(--ink)"/>${T(60, 315, "O", "var(--mute)")}`, "חלקיק בקואורדינטות פולריות עם וקטורי היחידה r̂ ו־θ̂") },

path: { cap: "קואורדינטות מסלול: t̂ משיק למסלול, n̂ פונה למרכז מעגל העקמומיות ברדיוס ρ=1/κ. התאוצה מתפרקת לחלק משיקי s̈ ולחלק נורמלי κṡ².",
  svg: () => svg("s", `
  <circle cx="270" cy="230" r="100" fill="none" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 6"/>
  <circle cx="270" cy="230" r="4" fill="var(--acc)"/>${T(300, 250, "ρ = 1/κ", "var(--acc)", 16)}
  <line x1="270" y1="230" x2="270" y2="130" stroke="var(--acc)" stroke-width="2"/>
  <path d="M40 300 C 120 280, 170 135, 270 130 S 430 170, 490 50" fill="none" stroke="var(--path)" stroke-width="6" stroke-linecap="round"/>
  ${A("s", 270, 130, 380, 132)}${A("s", 270, 130, 270, 200, "r", 4)}
  ${T(398, 128, "t̂", "var(--vec)", 21, 700)}${T(250, 196, "n̂", "var(--vec)", 21, 700)}
  ${A("s", 270, 130, 340, 75, "g", 3)}${T(362, 72, "a", "var(--ok)", 19, 700)}
  <circle cx="270" cy="130" r="9" fill="var(--ink)"/>${T(80, 280, "s", "var(--path)", 19, 700)}`, "מסלול עם משיק, נורמל ומעגל עקמומיות") },

rod: { cap: "חרוז על מוט מסתובב (תרגולים 1, 3, 4): המוט יכול לדחוף רק בניצב אליו, ולכן הנורמל N בכיוון θ̂. בלי חיכוך אין כוח בכיוון r̂, אז r̈ − rθ̇² = 0.",
  svg: () => svg("d", `
  <circle cx="110" cy="260" r="10" fill="var(--mute)"/>${T(92, 292, "O", "var(--mute)")}
  <line x1="110" y1="260" x2="460" y2="70" stroke="var(--path)" stroke-width="10" stroke-linecap="round"/>
  <path d="M190 260 A80 80 0 0 0 180 222" fill="none" stroke="var(--acc)" stroke-width="3"/>${T(212, 246, "θ", "var(--acc)", 20, 700)}
  <line x1="110" y1="260" x2="480" y2="260" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M60 210 A70 70 0 0 1 120 190" fill="none" stroke="var(--acc)" stroke-width="3" marker-end="url(#gd)"/>${T(70, 186, "θ̇", "var(--acc)", 19, 700)}
  <rect x="300" y="140" width="40" height="34" rx="8" fill="var(--ink)" transform="rotate(-28 320 157)"/>
  ${A("d", 320, 157, 365, 240)}${T(385, 252, "N", "var(--vec)", 20, 700)}
  ${A("d", 320, 157, 400, 114, "g", 3)}${T(420, 112, "ṙ", "var(--ok)", 19, 700)}`, "חרוז על מוט מסתובב עם כוח נורמלי") },

dome: { cap: "התנתקות מכיפה (הרצאה 4): מאזן כוחות לכיוון המרכז mg·cosθ − N = mv²/R, ושימור אנרגיה מהפסגה. ההתנתקות ברגע ש־N = 0.",
  svg: () => svg("e", `
  <path d="M60 290 A200 200 0 0 1 460 290" fill="var(--card)" stroke="var(--path)" stroke-width="5"/>
  <line x1="40" y1="290" x2="480" y2="290" stroke="var(--mute)" stroke-width="2"/>
  <line x1="260" y1="290" x2="260" y2="90" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="260" y1="290" x2="375" y2="126" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M260 230 A60 60 0 0 0 294 241" fill="none" stroke="var(--acc)" stroke-width="3"/>${T(284, 222, "θ", "var(--acc)", 19, 700)}
  <circle cx="375" cy="126" r="13" fill="var(--ink)"/>
  ${A("e", 375, 126, 375, 206)}${T(392, 214, "mg", "var(--vec)", 18, 700)}
  ${A("e", 375, 126, 410, 76, "r", 3)}${T(426, 72, "N", "var(--vec)", 18, 700)}
  ${A("e", 375, 126, 448, 176, "g", 3)}${T(470, 186, "v", "var(--ok)", 18, 700)}
  <circle cx="260" cy="90" r="6" fill="var(--ink)"/>${T(260, 76, "v = 0", "var(--mute)", 15)}${T(226, 280, "R", "var(--mute)", 18)}`, "חלקיק מחליק על כיפה וכוחות עליו") },

cart: { cap: "מטוטלת בקרון מאיץ (הרצאה 2.11): במערכת אינרציאלית המסה מאיצה ב־a. מהמשוואות T·sinθ = ma ו־T·cosθ = mg מקבלים tanθ = a/g.",
  svg: () => svg("c", `
  <rect x="90" y="70" width="340" height="190" rx="14" fill="none" stroke="var(--path)" stroke-width="5"/>
  <circle cx="150" cy="275" r="20" fill="var(--ink)"/><circle cx="370" cy="275" r="20" fill="var(--ink)"/>
  <line x1="40" y1="296" x2="480" y2="296" stroke="var(--mute)" stroke-width="2"/>
  <line x1="260" y1="70" x2="260" y2="220" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="260" y1="70" x2="196" y2="200" stroke="var(--ink)" stroke-width="3"/>
  <path d="M260 120 A50 50 0 0 1 238 115" fill="none" stroke="var(--acc)" stroke-width="3"/>${T(246, 140, "θ", "var(--acc)", 19, 700)}
  <circle cx="196" cy="200" r="14" fill="var(--ink)"/>
  ${A("c", 196, 200, 230, 130)}${T(236, 160, "T", "var(--vec)", 18, 700)}
  ${A("c", 196, 200, 196, 262)}${T(176, 256, "mg", "var(--vec)", 17, 700)}
  ${A("c", 440, 160, 500, 160, "g", 5)}${T(470, 146, "a", "var(--ok)", 20, 700)}`, "מטוטלת בתוך קרון שמאיץ") },

cm: { cap: "מערכת חלקיקים: r_i ממקור קבוע O, r_i' ממרכז המסה C. Σm_i r_i' = 0 מעצם ההגדרה של C. כוחות פנימיים f_ij מתבטלים בזוגות.",
  svg: () => svg("m", `
  <circle cx="70" cy="290" r="7" fill="var(--mute)"/>${T(54, 316, "O", "var(--mute)")}
  <circle cx="300" cy="150" r="10" fill="var(--acc)"/>${T(300, 132, "C", "var(--acc)", 20, 700)}
  <line x1="70" y1="290" x2="300" y2="150" stroke="var(--acc)" stroke-width="3" stroke-dasharray="7 6"/>${T(166, 200, "r_c", "var(--acc)", 17)}
  ${[[400, 90, 22], [420, 230, 16], [190, 100, 14], [230, 250, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--path)"/>`).join("")}
  ${A("m", 70, 290, 400, 108, "k", 2)}
  ${A("m", 300, 150, 382, 100, "b", 3)}${T(352, 112, "r_i'", "var(--path)", 16, 700)}
  ${T(410, 60, "m_i", "var(--path)", 17, 700)}${T(230, 214, "r_i", "var(--mute)", 16)}
  ${A("m", 398, 112, 414, 196)}${A("m", 418, 210, 402, 128)}
  ${T(454, 160, "f_ij = −f_ji", "var(--vec)", 15, 700)}`, "מערכת חלקיקים עם מרכז מסה") },

rot: { cap: "מטריצת סיבוב: הצירים הקבועים X, Y וצירי הגוף x', y' שסובבו בזווית ϕ. העמודות של A הן וקטורי הגוף כתובים בבסיס הקבוע.",
  svg: () => svg("x", `
  ${A("x", 160, 270, 450, 270, "k", 3)}${A("x", 160, 270, 160, 30, "k", 3)}${T(470, 276, "X", "var(--mute)", 19, 700)}${T(160, 22, "Y", "var(--mute)", 19, 700)}
  <g transform="rotate(-30 160 270)"><rect x="200" y="160" width="170" height="80" rx="6" fill="var(--card)" stroke="var(--path)" stroke-width="4"/></g>
  ${A("x", 160, 270, 412, 125, "b", 4)}${A("x", 160, 270, 40, 62, "b", 4)}${T(428, 120, "x'", "var(--path)", 19, 700)}${T(30, 54, "y'", "var(--path)", 19, 700)}
  <path d="M260 270 A100 100 0 0 0 247 220" fill="none" stroke="var(--acc)" stroke-width="3"/>${T(276, 248, "ϕ", "var(--acc)", 20, 700)}
  ${T(380, 318, "A = [ cosϕ  −sinϕ ; sinϕ  cosϕ ]", "var(--ink)", 16)}`, "צירים קבועים וצירי גוף מסובבים") },

wheel: { cap: "גלגול ללא החלקה: נקודת המגע P במהירות אפס והיא המרכז הרגעי. כל נקודה נעה בניצב לקו אל P, במהירות ω כפול המרחק ממנו, ולכן בראש הגלגל המהירות 2v.",
  svg: () => svg("w", `
  <line x1="30" y1="290" x2="490" y2="290" stroke="var(--mute)" stroke-width="3"/>
  <circle cx="250" cy="170" r="120" fill="var(--card)" stroke="var(--path)" stroke-width="6"/>
  <circle cx="250" cy="170" r="7" fill="var(--ink)"/><circle cx="250" cy="290" r="8" fill="var(--acc)"/>${T(250, 318, "P (v = 0)", "var(--acc)", 15, 700)}
  ${A("w", 250, 170, 330, 170)}${T(346, 164, "v", "var(--vec)", 18, 700)}
  ${A("w", 250, 50, 410, 50)}${T(436, 46, "2v", "var(--vec)", 18, 700)}
  <line x1="250" y1="290" x2="335" y2="85" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>
  <circle cx="335" cy="85" r="6" fill="var(--ink)"/>${A("w", 335, 85, 437, 127, "r", 3)}
  <path d="M190 90 A90 90 0 0 1 310 90" fill="none" stroke="var(--acc)" stroke-width="3" marker-end="url(#gw)"/>${T(250, 108, "ω", "var(--acc)", 20, 700)}
  ${T(236, 188, "O", "var(--ink)", 15)}`, "גלגל מתגלגל ללא החלקה עם וקטורי מהירות") },

cone: { cap: "מהירות זוויתית יחסית: גוף 2 (דיסקה) מסתובב ב־ω₂₁ ביחס לזרוע 1, שמסתובבת ב־ω₁₀ ביחס לעולם. ω₂₀ = ω₂₁ + ω₁₀, ובנוסחת הגוף הקשיח משתמשים תמיד ב־ω₂₀.",
  svg: () => svg("n", `
  <line x1="120" y1="300" x2="120" y2="40" stroke="var(--mute)" stroke-width="3" stroke-dasharray="6 6"/>
  ${A("n", 120, 140, 120, 60, "g", 5)}${T(150, 60, "ω₁₀", "var(--ok)", 18, 700)}
  <line x1="120" y1="200" x2="360" y2="200" stroke="var(--path)" stroke-width="9" stroke-linecap="round"/>${T(240, 228, "1", "var(--path)", 18, 700)}
  <ellipse cx="380" cy="200" rx="22" ry="80" fill="var(--card)" stroke="var(--path)" stroke-width="5"/>${T(416, 300, "2", "var(--path)", 18, 700)}
  ${A("n", 380, 200, 470, 200, "r", 5)}${T(482, 190, "ω₂₁", "var(--vec)", 18, 700)}
  ${A("n", 260, 120, 350, 40, "k", 3)}${T(372, 40, "ω₂₀", "var(--ink)", 18, 700)}
  <circle cx="120" cy="200" r="9" fill="var(--ink)"/>`, "זרוע מסתובבת ועליה דיסקה מסתובבת") },

inertia: { cap: "גוף קשיח מסתובב: התנע הזוויתי H = Īω לא חייב להיות מקביל ל־ω. הוא מקביל רק כשסובבים סביב ציר ראשי (טנזור אלכסוני).",
  svg: () => svg("i", `
  <line x1="260" y1="310" x2="260" y2="20" stroke="var(--mute)" stroke-width="2" stroke-dasharray="6 6"/>
  <g transform="rotate(-22 260 170)"><ellipse cx="260" cy="170" rx="160" ry="44" fill="var(--card)" stroke="var(--path)" stroke-width="5"/></g>
  ${A("i", 260, 170, 260, 50, "g", 5)}${T(286, 50, "ω", "var(--ok)", 20, 700)}
  ${A("i", 260, 170, 320, 60, "r", 5)}${T(348, 62, "H = Īω", "var(--vec)", 18, 700)}
  <circle cx="260" cy="170" r="8" fill="var(--ink)"/>${T(236, 196, "C", "var(--ink)", 16)}`, "דיסקה נטויה מסתובבת עם ω ו־H") }
};

// איזה איור שייך לכל פרק
window.UNIT_FIGS = { u1: ["polar"], u2: ["path"], u3: ["rod", "cart"], u4: ["dome"], u5: ["cm"], u6: ["rot"], u7: ["wheel", "cone"], u8: ["inertia"] };
window.fig = (k, small) => { const f = window.FIGS[k]; return f ? `<figure class="fig${small ? " sm" : ""}">${f.svg()}<figcaption>${f.cap}</figcaption></figure>` : ""; };
}
