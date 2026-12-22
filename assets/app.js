// 공통: 메뉴, 복사, 토스트, 저장
const SESSIONS = [
  { key: "1", title: "1회차 · Gemini", home: "s1.html", pages: [
    ["s1.html", "1회차 홈"],
    ["parts.html", "실습 1 · 프롬프트"],
    ["verify.html", "검증 체크"],
    ["canvas.html", "실습 2 · Deep Research"],
    ["skill.html", "실습 3 · 스킬"],
  ]},
  { key: "2", title: "2회차 · Notebook · ChatGPT", home: "s2.html", pages: [
    ["s2.html", "2회차 홈"],
    ["nb1.html", "실습 1 · 노트북"],
    ["studio.html", "실습 2 · 스튜디오"],
    ["share.html", "실습 3 · 공유 · 스킬"],
    ["gpt.html", "실습 4 · ChatGPT"],
  ]},
  { key: "3", title: "3회차 · 에이전트 · 수업 적용", home: "s3.html", pages: [
    ["s3.html", "3회차 홈"],
  ]},
];
(function buildHeader() {
  const here = location.pathname.split("/").pop() || "index.html";
  const cur = SESSIONS.find((s) => s.pages.some(([f]) => f === here));
  const h = document.createElement("header");
  h.className = "top";
  const tabs = [`<a href="index.html" class="${here === "index.html" ? "on" : ""}">과정 홈</a>`]
    .concat(SESSIONS.map((s) => `<a href="${s.home}" class="${cur === s ? "on" : ""}">${s.title}</a>`)).join("");
  const sub = cur ? `<div class="sub"><div class="inner"><nav class="menu">${cur.pages.map(([f, t]) => `<a href="${f}" class="${f === here ? "on" : ""}">${t}</a>`).join("")}</nav></div></div>` : "";
  h.innerHTML = `<div class="inner"><a class="brand" href="index.html">동의대 한의대 <span>AI 연수</span></a><nav class="menu sess">${tabs}</nav></div>${sub}`;
  document.body.prepend(h);
  const f = document.createElement("footer");
  f.innerHTML = "동의대학교 한의과대학 교수 연수 · 에세이 대표 윤명희 · <a href='https://www.esay.co.kr' target='_blank'>www.esay.co.kr</a>";
  document.body.append(f);
  const t = document.createElement("div");
  t.className = "toast"; t.id = "toast";
  document.body.append(t);
})();
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1600);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) {
    const ta = document.createElement("textarea"); ta.value = text; document.body.append(ta);
    ta.select(); document.execCommand("copy"); ta.remove();
  }
  toast("복사했습니다. 입력창에 붙여 넣으세요");
}
const store = {
  get(k, d) { try { const v = localStorage.getItem("deu-kmed-ai:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("deu-kmed-ai:" + k, JSON.stringify(v)); } catch (e) {} },
};
// 복사 버튼: 한 번만 위임 처리(다시 그린 버튼도 동작)
function bindCopyButtons() {}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy]");
  if (!b) return;
  const el = document.getElementById(b.dataset.copy);
  if (!el) return;
  copyText(el.value !== undefined && el.tagName !== "DIV" ? el.value : el.innerText);
});
