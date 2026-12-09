// 공통: 메뉴, 복사, 토스트, 저장
const PAGES = [
  ["index.html", "홈"],
  ["parts.html", "실습 1 · 프롬프트"],
  ["verify.html", "검증 체크"],
  ["canvas.html", "실습 2 · Deep Research"],
  ["skill.html", "실습 3 · 스킬"],
];
(function buildHeader() {
  const here = location.pathname.split("/").pop() || "index.html";
  const h = document.createElement("header");
  h.className = "top";
  h.innerHTML = `<div class="inner"><a class="brand" href="index.html">동의대 한의대 <span>AI 연수</span></a><nav class="menu">${PAGES.map(([f, t]) => `<a href="${f}" class="${f === here ? "on" : ""}">${t}</a>`).join("")}</nav></div>`;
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
  toast("복사했습니다. Gemini 입력창에 붙여 넣으세요");
}
const store = {
  get(k, d) { try { const v = localStorage.getItem("deu-kmed-ai:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("deu-kmed-ai:" + k, JSON.stringify(v)); } catch (e) {} },
};
function bindCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((b) => {
    b.addEventListener("click", () => {
      const el = document.getElementById(b.dataset.copy);
      copyText(el.value !== undefined && el.tagName !== "DIV" ? el.value : el.innerText);
    });
  });
}
document.addEventListener("DOMContentLoaded", bindCopyButtons);
