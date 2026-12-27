// 학생 특강 공통: 슬라이드 주소, 메뉴, 이전/다음, 복사, 저장
// 슬라이드 웹 게시 주소와 공개 시각(한국 시간). 시각을 바꾸려면 open 값만 고치면 됩니다.
const P = "https://docs.google.com/presentation/d/e/";
const SLIDES = {
  "1": { url: P + "2PACX-1vRGqOHKinEnwCqWQLrT_yNVKHaZjmBrRwhxMog69hEM53ye93fNFBlET7PMAs9ifwhGSgqCd5ploPEW/pub", open: "2026-12-28T00:00:00+09:00" },
  "2": { url: P + "2PACX-1vQ2iUfYrqFvBkQW1xgn31UV5ia1IjVeGAjRXqikv77n3hbo3pQE5YN8KlVwzukIVJ6U2jdyiLXeZCQP/pub", open: "2026-12-29T07:50:00+09:00" },
  "3": { url: P + "2PACX-1vTQstMj15_mJsO291cNe2j-1_2PmGW-AnpiMhCyOrfj1KP3lMHkh00NgN3jo1W3ZQbF5IomMBzDkux5/pub", open: "2026-12-30T07:50:00+09:00" },
};
const SESSIONS = [
  { key: "1", title: "1회차 · Gemini", pages: [
    ["d1.html", "1회차 홈"], ["parts.html", "실습 1 · PARTS와 검증"], ["guide.html", "실습 2 · 가이드 학습"],
    ["canvas.html", "실습 3 · Canvas 퀴즈"], ["skill.html", "실습 4 · 학습 코치 스킬"] ]},
  { key: "2", title: "2회차 · Notebook", pages: [
    ["d2.html", "2회차 홈"], ["notebook.html", "실습 1 · 2 노트북과 질문"], ["cards.html", "실습 3 · 카드와 퀴즈"],
    ["studio.html", "실습 4 · 스튜디오"], ["share.html", "공유 · 이어 쓰기"] ]},
  { key: "3", title: "3회차 · 구글 기본 · 인증", pages: [
    ["d3.html", "3회차 홈"], ["drive.html", "실습 1 · Drive"], ["docs.html", "실습 2 · Docs"],
    ["slides.html", "실습 3 · Slides"], ["cert.html", "실습 4 · Google 인증"] ]},
];
const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem("deu-kmed-student:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("deu-kmed-student:" + k, JSON.stringify(v)); } catch (e) {} },
};
(function build() {
  const here = location.pathname.split("/").pop() || "index.html";
  const cur = SESSIONS.find((s) => s.pages.some(([f]) => f === here));
  const h = document.createElement("header");
  h.className = "top";
  const tabs = `<a href="index.html" class="${here === "index.html" ? "on" : ""}">과정 홈</a>` +
    SESSIONS.map((s) => `<a href="${s.pages[0][0]}" class="${cur === s ? "on" : ""}">${s.title}</a>`).join("");
  h.innerHTML = `<div class="inner"><a class="brand" href="index.html">동의대 한의대 <span>학생 특강</span></a><nav class="menu sess">${tabs}</nav></div>` +
    (cur ? `<div class="sub"><div class="inner"><nav class="menu">${cur.pages.map(([f, t]) => `<a href="${f}" class="${f === here ? "on" : ""}">${t}</a>`).join("")}</nav></div></div>` : "");
  document.body.prepend(h);
  if (cur) {
    const i = cur.pages.findIndex(([f]) => f === here);
    const prev = i > 0 ? cur.pages[i - 1] : ["index.html", "과정 홈"];
    const nextS = SESSIONS[SESSIONS.indexOf(cur) + 1];
    const next = cur.pages[i + 1] || (nextS ? [nextS.pages[0][0], nextS.title] : ["index.html", "과정 홈"]);
    const p = document.createElement("div");
    p.className = "pager";
    p.innerHTML = `<a class="btn ghost" href="${prev[0]}">← ${prev[1]}</a><a class="btn" href="${next[0]}">${next[1]} →</a>`;
    document.querySelector("main").append(p);
  }
  const box = $("slideBox");
  if (box) {
    const { url: u, open } = SLIDES[box.dataset.s];
    const when = new Date(open);
    if (Date.now() < when) box.innerHTML = `<p style="margin:8px">슬라이드는 ${when.toLocaleString("ko-KR", { timeZone: "Asia/Seoul", month: "long", day: "numeric", weekday: "short", hour: "numeric", minute: "2-digit" })}에 공개됩니다.</p>`;
    else {
      const b = u.replace(/\/pub.*$/, ""), q = "start=false&loop=false&delayms=3000";
      box.innerHTML = `<div style="position:relative;padding-top:56.25%;border-radius:10px;overflow:hidden;background:#000"><iframe src="${b}/embed?${q}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allowfullscreen title="강의 슬라이드"></iframe></div><div class="btns"><a class="btn ghost" href="${b}/pub?${q}" target="_blank" rel="noopener">새 창에서 슬라이드 보기 ↗</a></div>`;
    }
  }
  const f = document.createElement("footer");
  f.innerHTML = "동의대학교 한의과대학 학생 특강 · 에세이 대표 윤명희 · <a href='https://www.esay.co.kr' target='_blank' rel='noopener'>www.esay.co.kr</a>";
  document.body.append(f);
  const t = document.createElement("div");
  t.className = "toast"; t.id = "toast"; t.setAttribute("role", "status");
  document.body.append(t);
})();
function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1600); }
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) { const a = document.createElement("textarea"); a.value = text; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
  toast("복사했습니다. 입력창에 붙여 넣으세요");
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy]");
  if (b) { const el = $(b.dataset.copy); if (el) copyText(el.innerText); return; }
  const c = e.target.closest(".chips[data-for] .chip");
  if (c) {
    const el = $(c.parentElement.dataset.for);
    el.value = c.parentElement.dataset.add && el.value.trim() ? el.value.trim().replace(/[.,]$/, "") + ", " + c.textContent : c.textContent;
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }
});
// 입력칸(ids)을 저장하고, 바뀔 때마다 render 실행
function form(ids, render) {
  const run = () => { const v = {}; ids.forEach((i) => { v[i] = $(i).value.trim(); store.set(i, $(i).value); }); render(v); };
  ids.forEach((i) => { const s = store.get(i, null); if (s !== null) $(i).value = s; $(i).addEventListener("input", run); });
  run(); return run;
}
// 체크 목록
document.querySelectorAll("[data-checks]").forEach((box) => {
  const k = "chk-" + box.dataset.checks, st = store.get(k, {});
  box.querySelectorAll("input[type=checkbox]").forEach((c, i) => { c.checked = !!st[i]; c.addEventListener("change", () => { st[i] = c.checked; store.set(k, st); }); });
});
